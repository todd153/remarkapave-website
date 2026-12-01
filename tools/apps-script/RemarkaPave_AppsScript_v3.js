// ============================================================
// REMARKAPAVE — Google Apps Script Backend v3 (hardened)
// Deploy: Deploy → New deployment → Web app
//         Execute as: Me | Access: Anyone
//
// What changed from v2:
//  1. Every request must carry the secret key (Script Property API_KEY).
//  2. All reads and writes run one at a time (LockService), so two saves
//     at once can no longer edit or delete the wrong row.
//  3. Text starting with = + - @ is stored as plain text, not a formula.
//  4. updateCustomer only changes an allowed list of fields (never id).
//  5. New IDs start with a letter (c_, j_, r_) so Sheets keeps them as text.
//     Old IDs still work: lookups compare as text.
//  6. Signatures are saved as PNG files in a private Drive folder.
//  7. Numbers, ratings and emails are checked before saving.
//  8. Errors return a plain message; details go to Executions log.
//  9. Rows are written by header name, so a tab whose columns are in a
//     different order still gets data in the right columns.
// 10. deleteCustomer marks the row deleted instead of removing it.
//
// ONE-TIME SETUP: open this script, pick setupApiKey in the function
// dropdown, press Run, then copy the key from the Execution log.
// ============================================================

const SHEET_CUSTOMERS = 'Customers';
const SHEET_JOBS = 'Jobs';
const SHEET_CHECKLISTS = 'Checklists';
const SHEET_SIGNATURES = 'Signatures';
const SHEET_RATINGS = 'Ratings';
const SHEET_REFERRALS = 'Referrals';
const SHEET_TIMER = 'TimerLog';
const SHEET_MATERIALS = 'Materials';

const H_CUSTOMERS = ['id','name','company','phone','email','address','type','invoiceNumber','amount','deposit','date','status','services','notes','po','createdAt','updatedAt','deletedAt'];
const H_JOBS = ['id','customerId','customerName','description','startedAt','completedAt','status','totalMinutes','notes'];
const H_CHECKLISTS = ['jobId','customerId','checklistData','savedAt'];
const H_TIMER = ['jobId','startTime','elapsedSeconds','running','savedAt'];
const H_RATINGS = ['jobId','customerId','customerName','overall','quality','timeliness','comments','wouldRefer','savedAt'];
const H_SIGNATURES = ['jobId','customerId','customerName','printedName','signatureData','invoiceAmount','signedAt','signatureFile'];
const H_REFERRALS = ['id','referredBy','referredByCompany','jobId','name','company','phone','notes','savedAt'];
const H_MATERIALS = ['jobId','materialsData','savedAt'];

// Fields updateCustomer may change. id, createdAt and deletedAt are never editable.
const CUSTOMER_EDITABLE = ['name','company','phone','email','address','type','invoiceNumber','amount','deposit','date','status','services','notes','po'];

const MAX_TEXT = 2000;          // ordinary text fields
const MAX_LONG_TEXT = 5000;     // notes, comments, descriptions
const MAX_JSON = 45000;         // a Sheets cell holds 50,000 characters
const MAX_SIGNATURE_BYTES = 2 * 1024 * 1024;

// ---------- one-time setup (run from the editor, not the web) ----------

function setupApiKey() {
  const key = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('API_KEY', key);
  Logger.log('Your new API key (put this in the app): ' + key);
}

// ---------- entry points ----------

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return output({ success: false, error: 'Bad request' });
  }

  const expected = PropertiesService.getScriptProperties().getProperty('API_KEY');
  if (!expected || expected.length < 24) {
    return output({ success: false, error: 'Server not configured: run setupApiKey' });
  }
  if (typeof data.key !== 'string' || data.key !== expected) {
    return output({ success: false, error: 'Unauthorized' });
  }

  const action = data.action;
  const payload = (data.payload && typeof data.payload === 'object') ? data.payload : {};

  try {
    // Signatures: save the image to Drive before taking the lock (it is slow).
    if (action === 'saveSignature') payload._signatureFile = storeSignatureImage(payload);
    return output(withLock(function () { return route(action, payload); }));
  } catch (err) {
    if (err && err.userMessage) return output({ success: false, error: err.userMessage });
    console.error('RemarkaPave API error in ' + action + ': ' + (err && err.stack ? err.stack : err));
    return output({ success: false, error: 'Something went wrong. Check the Apps Script Executions log.' });
  }
}

function doGet(e) {
  return output({ success: true, message: 'RemarkaPave API running' });
}

function route(action, payload) {
  switch (action) {
    case 'ping': return { success: true, message: 'RemarkaPave connected ✓' };
    case 'saveCustomer': return saveCustomer(payload);
    case 'getCustomers': return getCustomers();
    case 'updateCustomer': return updateCustomer(payload);
    case 'deleteCustomer': return deleteCustomer(payload);
    case 'saveJob': return saveJob(payload);
    case 'getJobs': return getJobs(payload);
    case 'saveChecklist': return saveChecklist(payload);
    case 'getChecklist': return getChecklist(payload);
    case 'saveTimer': return saveTimer(payload);
    case 'getTimer': return getTimer(payload);
    case 'saveRating': return saveRating(payload);
    case 'saveSignature': return saveSignature(payload);
    case 'saveReferral': return saveReferral(payload);
    case 'saveMaterials': return saveMaterials(payload);
    case 'getMaterials': return getMaterials(payload);
    default: return { success: false, error: 'Unknown action' };
  }
}

// ---------- helpers ----------

function output(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function userError(msg) {
  const e = new Error(msg);
  e.userMessage = msg;
  return e;
}

function withLock(fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) throw userError('Server busy, please try again');
  try { return fn(); } finally { lock.releaseLock(); }
}

function generateId(prefix) {
  return prefix + Utilities.getUuid().replace(/-/g, '').substring(0, 12);
}

function now() { return new Date().toISOString(); }

// Text that would become a formula is stored with a leading apostrophe.
function clean(v, max) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  let s = String(v).slice(0, max || MAX_TEXT);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function num(v, field, opts) {
  opts = opts || {};
  if (v === undefined || v === null || v === '') return opts.def !== undefined ? opts.def : 0;
  const n = typeof v === 'number' ? v : Number(String(v).replace(/[$,\s]/g, ''));
  if (!isFinite(n)) throw userError(field + ' must be a number');
  if (n < (opts.min !== undefined ? opts.min : 0)) throw userError(field + ' is too low');
  if (opts.max !== undefined && n > opts.max) throw userError(field + ' is too high');
  if (opts.integer && Math.floor(n) !== n) throw userError(field + ' must be a whole number');
  return n;
}

function email(v) {
  const s = v ? String(v).trim() : '';
  if (s && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw userError('Email address looks wrong');
  return clean(s);
}

function requireId(v, field) {
  const s = v === undefined || v === null ? '' : String(v).trim();
  if (!s) throw userError(field + ' is required');
  if (s.length > 64) throw userError(field + ' is too long');
  return s;
}

function jsonCell(v) {
  const s = JSON.stringify(v === undefined ? {} : v);
  if (s.length > MAX_JSON) throw userError('Data too large to save');
  return clean(s, MAX_JSON);
}

function parseJsonCell(v) {
  let s = String(v || '');
  if (s.charAt(0) === "'") s = s.slice(1);
  try { return JSON.parse(s); } catch (e) { return {}; }
}

function getSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Returns the header row, adding any missing columns at the end.
function ensureHeaders(sheet, wanted) {
  const lastCol = sheet.getLastColumn();
  const headers = lastCol > 0 ? sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
  const missing = wanted.filter(function (h) { return headers.indexOf(h) < 0; });
  if (missing.length) {
    sheet.getRange(1, headers.length + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
    missing.forEach(function (h) { headers.push(h); });
  }
  return headers;
}

// Appends one row, placing each value under its header name.
function appendObj(sheet, wanted, obj) {
  const headers = ensureHeaders(sheet, wanted);
  const row = headers.map(function (h) { return Object.prototype.hasOwnProperty.call(obj, h) ? obj[h] : ''; });
  sheet.appendRow(row);
}

function readAll(sheet) {
  const data = sheet.getDataRange().getValues();
  const headers = data.length ? data[0].map(String) : [];
  return { headers: headers, rows: data.slice(1) };
}

function rowToObj(headers, row) {
  const o = {};
  headers.forEach(function (h, i) { if (h) o[h] = row[i]; });
  return o;
}

// 1-based sheet row number of the first row whose column matches, or -1.
// Compares as text so IDs that Sheets turned into numbers still match.
function findRow(table, colName, value) {
  const c = table.headers.indexOf(colName);
  if (c < 0) return -1;
  const target = String(value).trim();
  for (let i = 0; i < table.rows.length; i++) {
    if (String(table.rows[i][c]).trim() === target) return i + 2;
  }
  return -1;
}

function setFields(sheet, headers, rowNum, obj) {
  Object.keys(obj).forEach(function (k) {
    const c = headers.indexOf(k);
    if (c >= 0) sheet.getRange(rowNum, c + 1).setValue(obj[k]);
  });
}

// ---------- customers ----------

function customerFields(p, partial) {
  const out = {};
  function has(k) { return !partial || Object.prototype.hasOwnProperty.call(p, k); }
  if (has('name')) out.name = clean(p.name);
  if (has('company')) out.company = clean(p.company);
  if (has('phone')) out.phone = clean(p.phone, 40);
  if (has('email')) out.email = email(p.email);
  if (has('address')) out.address = clean(p.address);
  if (has('type')) out.type = clean(p.type, 100);
  if (has('invoiceNumber') || has('inv')) out.invoiceNumber = clean(p.invoiceNumber !== undefined ? p.invoiceNumber : p.inv, 100);
  if (has('amount')) out.amount = num(p.amount, 'Amount');
  if (has('deposit')) out.deposit = num(p.deposit, 'Deposit');
  if (has('date')) out.date = clean(p.date, 40);
  if (has('status')) out.status = clean(p.status || 'active', 40);
  if (has('services')) out.services = clean(Array.isArray(p.services) ? p.services.join(', ') : p.services);
  if (has('notes')) out.notes = clean(p.notes, MAX_LONG_TEXT);
  if (has('po')) out.po = clean(p.po, 100);
  return out;
}

function saveCustomer(p) {
  const sheet = getSheet(SHEET_CUSTOMERS, H_CUSTOMERS);
  const id = generateId('c_');
  const row = customerFields(p, false);
  row.id = id;
  row.createdAt = now();
  appendObj(sheet, H_CUSTOMERS, row);
  return { success: true, id: id };
}

function getCustomers() {
  const sheet = getSheet(SHEET_CUSTOMERS, H_CUSTOMERS);
  const t = readAll(sheet);
  const customers = t.rows
    .map(function (r) { return rowToObj(t.headers, r); })
    .filter(function (c) { return String(c.status) !== 'deleted'; });
  return { success: true, customers: customers };
}

function updateCustomer(p) {
  const id = requireId(p.id, 'id');
  const sheet = getSheet(SHEET_CUSTOMERS, H_CUSTOMERS);
  const allowed = {};
  CUSTOMER_EDITABLE.concat(['inv']).forEach(function (k) {
    if (Object.prototype.hasOwnProperty.call(p, k)) allowed[k] = p[k];
  });
  const fields = customerFields(allowed, true);
  if (fields.status === 'deleted') throw userError('Use deleteCustomer to delete');
  fields.updatedAt = now();
  const headers = ensureHeaders(sheet, Object.keys(fields));
  const rowNum = findRow({ headers: headers, rows: readAll(sheet).rows }, 'id', id);
  if (rowNum < 0) return { success: false, error: 'Not found' };
  setFields(sheet, headers, rowNum, fields);
  return { success: true };
}

function deleteCustomer(p) {
  const id = requireId(p.id, 'id');
  const sheet = getSheet(SHEET_CUSTOMERS, H_CUSTOMERS);
  const headers = ensureHeaders(sheet, ['status', 'deletedAt']);
  const rowNum = findRow({ headers: headers, rows: readAll(sheet).rows }, 'id', id);
  if (rowNum < 0) return { success: false, error: 'Not found' };
  setFields(sheet, headers, rowNum, { status: 'deleted', deletedAt: now() });
  return { success: true };
}

// ---------- jobs ----------

function saveJob(p) {
  const sheet = getSheet(SHEET_JOBS, H_JOBS);
  const id = generateId('j_');
  appendObj(sheet, H_JOBS, {
    id: id,
    customerId: clean(p.customerId, 64),
    customerName: clean(p.customerName),
    description: clean(p.description, MAX_LONG_TEXT),
    startedAt: clean(p.startedAt, 40),
    completedAt: clean(p.completedAt, 40),
    status: clean(p.status || 'active', 40),
    totalMinutes: num(p.totalMinutes, 'Total minutes'),
    notes: clean(p.notes, MAX_LONG_TEXT)
  });
  return { success: true, id: id };
}

function getJobs(p) {
  const sheet = getSheet(SHEET_JOBS, H_JOBS);
  const t = readAll(sheet);
  let jobs = t.rows.map(function (r) { return rowToObj(t.headers, r); });
  if (p && p.customerId) {
    const cid = String(p.customerId).trim();
    jobs = jobs.filter(function (j) { return String(j.customerId).trim() === cid; });
  }
  return { success: true, jobs: jobs };
}

// ---------- per-job records (one row per job) ----------

function upsertByJob(sheetName, headers, jobId, fields) {
  const sheet = getSheet(sheetName, headers);
  const hdrs = ensureHeaders(sheet, headers);
  const rowNum = findRow({ headers: hdrs, rows: readAll(sheet).rows }, 'jobId', jobId);
  if (rowNum > 0) {
    setFields(sheet, hdrs, rowNum, fields);
  } else {
    const row = Object.assign({ jobId: jobId }, fields);
    appendObj(sheet, headers, row);
  }
}

function getByJob(sheetName, headers, jobId) {
  const sheet = getSheet(sheetName, headers);
  const t = readAll(sheet);
  const rowNum = findRow(t, 'jobId', jobId);
  return rowNum > 0 ? rowToObj(t.headers, t.rows[rowNum - 2]) : null;
}

function saveChecklist(p) {
  const jobId = requireId(p.jobId, 'jobId');
  const fields = { checklistData: jsonCell(p.checklist), savedAt: now() };
  if (p.customerId) fields.customerId = clean(p.customerId, 64);
  upsertByJob(SHEET_CHECKLISTS, H_CHECKLISTS, jobId, fields);
  return { success: true };
}

function getChecklist(p) {
  const row = getByJob(SHEET_CHECKLISTS, H_CHECKLISTS, requireId(p.jobId, 'jobId'));
  return { success: true, checklist: row ? parseJsonCell(row.checklistData) : {} };
}

function saveTimer(p) {
  const jobId = requireId(p.jobId, 'jobId');
  upsertByJob(SHEET_TIMER, H_TIMER, jobId, {
    startTime: clean(p.startTime, 40),
    elapsedSeconds: num(p.elapsedSeconds, 'Elapsed seconds', { integer: false }),
    running: p.running ? 'true' : 'false',
    savedAt: now()
  });
  return { success: true };
}

function getTimer(p) {
  const jobId = requireId(p.jobId, 'jobId');
  const row = getByJob(SHEET_TIMER, H_TIMER, jobId);
  if (!row) return { success: true, timer: null };
  return { success: true, timer: {
    jobId: String(row.jobId),
    startTime: row.startTime,
    elapsedSeconds: parseInt(row.elapsedSeconds, 10) || 0,
    running: String(row.running) === 'true'
  } };
}

function saveMaterials(p) {
  const jobId = requireId(p.jobId, 'jobId');
  upsertByJob(SHEET_MATERIALS, H_MATERIALS, jobId, { materialsData: jsonCell(p.materials), savedAt: now() });
  return { success: true };
}

function getMaterials(p) {
  const row = getByJob(SHEET_MATERIALS, H_MATERIALS, requireId(p.jobId, 'jobId'));
  return { success: true, materials: row ? parseJsonCell(row.materialsData) : {} };
}

// ---------- ratings, signatures, referrals ----------

function saveRating(p) {
  const sheet = getSheet(SHEET_RATINGS, H_RATINGS);
  const stars = { min: 0, max: 5, integer: true };
  appendObj(sheet, H_RATINGS, {
    jobId: clean(p.jobId, 64),
    customerId: clean(p.customerId, 64),
    customerName: clean(p.customerName),
    overall: num(p.overall, 'Overall rating', stars),
    quality: num(p.quality, 'Quality rating', stars),
    timeliness: num(p.timeliness, 'Timeliness rating', stars),
    comments: clean(p.comments, MAX_LONG_TEXT),
    wouldRefer: p.wouldRefer ? 'Yes' : 'No',
    savedAt: now()
  });
  return { success: true };
}

function getSignatureFolder() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('SIGNATURE_FOLDER_ID');
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (e) { /* folder gone, make a new one */ }
  }
  const folder = DriveApp.createFolder('RemarkaPave Signatures');
  props.setProperty('SIGNATURE_FOLDER_ID', folder.getId());
  return folder;
}

// Saves a data:image/png;base64,... signature to Drive. Returns the file URL or ''.
function storeSignatureImage(p) {
  const d = p.signatureData;
  if (!d) return '';
  const m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+\/=\s]+)$/.exec(String(d));
  if (!m) throw userError('Signature image format not recognized');
  const bytes = Utilities.base64Decode(m[2].replace(/\s/g, ''));
  if (bytes.length > MAX_SIGNATURE_BYTES) throw userError('Signature image too large');
  const safeJob = String(p.jobId || 'nojob').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
  const name = 'signature_' + safeJob + '_' + now().replace(/[:.]/g, '-') + '.' + (m[1] === 'png' ? 'png' : 'jpg');
  const blob = Utilities.newBlob(bytes, 'image/' + m[1], name);
  return getSignatureFolder().createFile(blob).getUrl();
}

function saveSignature(p) {
  const sheet = getSheet(SHEET_SIGNATURES, H_SIGNATURES);
  appendObj(sheet, H_SIGNATURES, {
    jobId: clean(p.jobId, 64),
    customerId: clean(p.customerId, 64),
    customerName: clean(p.customerName),
    printedName: clean(p.printedName),
    signatureData: p._signatureFile ? '[captured]' : '',
    invoiceAmount: num(p.invoiceAmount, 'Invoice amount'),
    signedAt: now(),
    signatureFile: p._signatureFile || ''
  });
  return { success: true, signatureFile: p._signatureFile || '' };
}

function saveReferral(p) {
  const sheet = getSheet(SHEET_REFERRALS, H_REFERRALS);
  appendObj(sheet, H_REFERRALS, {
    id: generateId('r_'),
    referredBy: clean(p.referredBy),
    referredByCompany: clean(p.referredByCompany),
    jobId: clean(p.jobId, 64),
    name: clean(p.name),
    company: clean(p.company),
    phone: clean(p.phone, 40),
    notes: clean(p.notes, MAX_LONG_TEXT),
    savedAt: now()
  });
  return { success: true };
}
