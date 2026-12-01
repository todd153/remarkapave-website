# RemarkaPave Apps Script backend (v3)

A Google Apps Script web app that turns a Google Sheet into a small job API
(customers, jobs, checklists, timers, materials, ratings, signatures,
referrals). It is **not used by the website** and, as of December 2026, not
used by the Field Kit either, which keeps its own data. Kept here for reference.

v3 hardens the earlier v2: every request needs a secret key, writes run one at a
time, formula text is stored as plain text, IDs are text, signatures save to
Drive, inputs are checked, and deletes are soft.

## Install

1. Paste `RemarkaPave_AppsScript_v3.js` into the Sheet's Apps Script editor.
2. Run `setupApiKey` once and copy the key from the Execution log.
   The key lives in Script Properties, never in this repo.
3. Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
4. Clients send `{ action, payload, key }` as the POST body.
5. Archive any older deployment so its URL stops working.
