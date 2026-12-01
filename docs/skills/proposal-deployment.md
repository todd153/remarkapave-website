# Proposal Deployment Skill: Online Quote Hosting & Client Acceptance

Repo copy of the Google Doc "Proposal Deployment Skill - RemarkaPave"
(last updated 2026-11-29), checked against the code on 2026-12-01. Where the
Google Doc and this file disagree, this file matches what the code actually does.

## Overview

Deploy interactive HTML proposals at `remarkapave.com/proposals/...`. The client
picks line items, signs with "Finalize & lock in contract", and Todd gets an
email. The client saves a PDF with the browser's print dialog.

## When to use

- Creating a shareable proposal / quote link for a client
- Setting up contract acceptance for a proposal
- Interactive quotes whose totals update as the client picks options
- Letting the client download the signed proposal as a PDF

## ⚠️ CRITICAL: Page number at the bottom of every sheet

**Every printed sheet of every proposal must show "Page N of M" at the bottom.**

Use CSS page-margin boxes inside the print styles:

```css
@media print{
  /* margin-bottom must NOT be 0: the number prints inside that margin */
  @page{size:letter; margin:0 0 0.3in 0;
    @bottom-center{content:"Page " counter(page) " of " counter(pages);
      font:8pt -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif; color:#555555;}
  }
}
```

Why this way:

- It counts **physical sheets**. A `.page` section can run onto two sheets
  (the line-items page does this as soon as there are enough rows), and the
  optional photo page adds a sheet. Hard-coded "Page 2 of 3" labels, or JS that
  numbers `.page` sections, go wrong in both cases.
- `@page{margin:0}` (the old setting) leaves no room for the number, so nothing
  prints. Keep a bottom margin of about 0.3in.
- Do not use `@page::after` (not valid CSS, prints nothing) or JS that guesses
  the page count from `scrollHeight` (unreliable).
- Do not hard-code "Page X of Y" in headers. Use a section label instead
  (e.g. "Terms 1–7").

Browser support: Chrome and Edge (v131+) print the number, which covers the
"Save as PDF" button for most clients. Firefox and Safari ignore margin boxes
and print without numbers. When sending a PDF yourself, make it from Chrome
or Edge.

**Check before sending:** print to PDF and confirm every sheet has its number
and the last one reads "Page M of M".

Both `_TEMPLATE-proposal.html` files already include this.

## Process

### 1. Build the proposal HTML

Start from `public/proposals/_TEMPLATE-proposal.html` (it has the photo page;
`proposals/_TEMPLATE-proposal.html` is the older copy). Name the copy after the
proposal number, e.g. `public/proposals/rp-pro-26-040-clientname.html`.

The file must be self-contained:

- Logo embedded (inline SVG or base64 data URI), CSS and JS inline
- Line items with Include checkboxes and a live total
- Signature fields: name, company, email, date
- "Finalize & lock in contract" button that POSTs to `/api/accept`
- Optional photo page (`#photoPage`, hidden until photos are added)
- The page-number CSS above

Other print CSS to keep:

```css
.accept{ break-inside:avoid; page-break-inside:avoid; }   /* don't split the sign-off box */
.photo { break-inside:avoid; page-break-inside:avoid; }
section.page:last-of-type{ page-break-after:auto; break-after:auto; }
```

Use `section.page:last-of-type`, not `.page:last-child`: the `<script>` after
the last page stops `:last-child` from matching, which prints a blank last
sheet (fixed this way in the Castlewood proposal).

### 2. Accept payload — field names must match the worker

`worker/index.js` `handleAccept` **requires** `proposal_id`, `client_name` and
`client_email`. If any is missing it returns 400 and the page falls back to
opening an email for the client to send. The templates send these (plus
`proposal`, `name`, `email`, `org`, `title`, `date`, `options`, `total`,
`page`). Check any hand-built proposal sends them too, and make email a
required field so the POST succeeds.

The worker emails Todd through FormSubmit (`formsubmit.co/ajax/...`) with the
proposal, client, selected items and total. That endpoint already exists in
`worker/index.js`. It does not need to be added for each proposal.

### 3. Put it in the public folder

Only files under `public/proposals/` are served. A file in `proposals/` alone
is not live. Live URL: `https://remarkapave.com/proposals/<file>.html`.

### 4. Commit, push, PR, merge

```bash
git add public/proposals/<file>.html
git commit -m "Add <PROPOSAL-ID> proposal"
git push -u origin <branch>
```

Open a PR against `main` and merge it. Committed is not pushed, pushed is not
merged, and only a merge to `main` deploys. Check all three.

The merge runs `.github/workflows/deploy.yml`: `npm install`, `npm run build`,
then `wrangler` deploys the Worker and static assets to Cloudflare. (Locally,
`npm run build` has to run on Windows. See CLAUDE.md.)

### 5. Verify it is live

- The "Deploy to Cloudflare" Actions run is green
- The proposal URL loads in a browser
- Print to PDF: page numbers on every sheet, no blank last sheet
- Finalize with a test name and email: the message says "RemarkaPave has been
  notified" (not "an email has opened"), and the email arrives

## Client workflow

1. Open the link `https://remarkapave.com/proposals/<file>.html`
2. Review the scope and pricing, check the items they want
3. Enter name, company, email
4. Click "Finalize & lock in contract"; the page locks and Todd is emailed
5. Click "Download signed contract (PDF)" and choose Save as PDF

## Troubleshooting

| Problem | Fix |
|---|---|
| Proposal 404s | File must be in `public/proposals/`, and the PR merged to `main` |
| Finalize opens an email instead of "notified" | Payload is missing `proposal_id` / `client_name` / `client_email`, or email was blank |
| `/api/accept` returns 405 | Worker route missing; check `worker/index.js` |
| No page numbers in the PDF | `@page` bottom margin is 0, or printed from Firefox/Safari |
| Blank last sheet | Use `section.page:last-of-type`, not `.page:last-child` |
| Photos break the layout | `break-inside:avoid` on photos; keep them on the photo page |
| Not live after merge | Check the Actions run, wait 1–2 min, hard-refresh |

## Files

- `public/proposals/<file>.html`: the proposal (new each time)
- `public/proposals/_TEMPLATE-proposal.html`: template to copy
- `worker/index.js`: `/api/accept` (already in place)
- `.github/workflows/deploy.yml`: deploys on merge to `main`

The Google Doc's notes mention a `setup_proposals.py`. No such file is in this
repo.

## Live examples

- `rp-pro-26-033-castlewood.html`: Castlewood HOA (paged layout, signatures)
- `rp-pro-26-026-fairfield.html`: Fairfield Inn proposal builder
- `fairfield-seal-coat-comparison.html`: bid comparison sheet

(IR-2026-01 and GCTC-2026-02 were taken off the site in commit `55cd0d2`.)
