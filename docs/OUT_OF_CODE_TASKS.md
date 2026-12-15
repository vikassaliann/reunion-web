# Out-of-code tasks (living checklist)

**Rule:** Whenever a change is implemented in the repo but cannot be finished without Cloudflare, Google, legal, marketing facts, or inbox access, add it here. Work through this list at the end (or after each deploy).

**Status key:** `OPEN` · `BLOCKED (needs decision)` · `DONE` (mark when verified live)

Last updated: 11 Dec 2026

---

## A. Deploy & Cloudflare (Server Error Fix Brief)

| # | Task | Why | Status |
|---|------|-----|--------|
| A1 | Upgrade Worker to **Workers Paid** (owner approval) | Free CPU → 503 / error 1102 | OPEN |
| A2 | Create R2 bucket: `npx wrangler r2 bucket create reunion-web-next-cache` | OpenNext incremental cache binding | OPEN |
| A3 | Deploy: `npm run build:cf && npm run deploy:cf` | Ship static + cache + middleware fixes | OPEN |
| A4 | Cloudflare → SSL/TLS → **Always Use HTTPS** ON | `http://www` must 301 (TEC-01) | OPEN |
| A5 | Optional Redirect Rule: apex `reunionglobal.in/*` → `https://www.reunionglobal.in/${1}` 301 | TEC-02 backup to middleware | OPEN |
| A6 | Optional Cache Rules for anonymous HTML (`/`, `/about`, `/properties*`, `/dining`, `/events`, `/blogs*`) | Fewer Worker hits | OPEN |
| A7 | Enable/confirm Workers **Logs** (observability already in `wrangler.jsonc`); run `npx wrangler tail --status error` during smoke | Find remaining 500 stack traces | OPEN |
| A8 | Run `npm run http:server-error-smoke` until **0** × 500/503 (~152 requests); repeat on 3 days | Brief “done means” | OPEN |
| A9 | Confirm unknown URL always **404** (never 503): `curl -sI https://www.reunionglobal.in/xyz` | Brief requirement | OPEN |
| A10 | Confirm 2nd request to prerendered page shows cache **HIT** (`x-nextjs-cache` or regional) | OpenNext cache working | OPEN |

Detail: `docs/server-error-fix-ops.md`

---

## B. Analytics & conversion verify (Forensic MS-*)

| # | Task | ID | Status |
|---|------|-----|--------|
| B1 | Create GA4 property for reunionglobal.in | MS-01 | OPEN |
| B2 | In GTM `GTM-WMZL2TTL`: GA4 config tag + events `generate_lead`, `whatsapp_click`, `phone_click`, `email_click`; mark key events; **publish** | MS-01–04 | OPEN |
| B3 | Tag Assistant / GA4 DebugView: each event fires once per action | MS-01–04 | OPEN |

Code already pushes `dataLayer` — tags must exist in the container.

---

## C. Email / SMTP / mailbox

| # | Task | ID | Status |
|---|------|-----|--------|
| C1 | Production env: `SMTP_*`, `ENQUIRY_EMAIL`, `PARTNER_EMAIL` | ENT-04 / BK-04 | OPEN |
| C2 | Domain mailbox live: `support@reunionglobal.in` (or reservations@) | MKT-D07 | OPEN |
| C3 | Labelled enquiry **TEST – audit, please ignore** + inbox watch | BK-04 / TEST-01 | OPEN |
| C4 | Confirm on-site reservations email matches mailbox policy | ENT-04 | OPEN |

---

## D. Marketing decisions & facts (blocked content)

| # | Task | ID | Status |
|---|------|-----|--------|
| D1 | Velvet Tides fact pack (name, beach, beds, guests, amenities, photos, Maps) → then lock PROP-01 | MKT-D02 | BLOCKED (needs decision) |
| D2 | Beach-venue: restore `/events/beach-venue` **or** approve merge to `/events#private-beach-venue` | MKT-D01 / PS-12 | BLOCKED (needs decision) |
| D3 | D Square locality: **Kundapura vs Koteshwara** (written decision) | MKT-D03 | BLOCKED (needs decision) |
| D4 | Confirm max guests / capacity per property (schema + tables) | CT-04 / Fact Register | BLOCKED (needs decision) |
| D5 | Ocean Café: publish menu prices **or** keep contact-for-pricing only | MKT-D09 / CT-03 | BLOCKED (needs decision) |
| D6 | Show “from ₹” prices on stays/experiences? Supply figures or leave off | MKT-D09 / BK-07 | BLOCKED (needs decision) |
| D7 | Kapu vs Mattu / property location confirmations if GSC confusion | FR-040 | BLOCKED (needs decision) |

---

## E. Legal

| # | Task | ID | Status |
|---|------|-----|--------|
| E1 | Approve final Privacy Policy text (page exists) | MKT-D08 / LG-01 | OPEN |
| E2 | Approve final Terms & Conditions text (page exists) | MKT-D08 / LG-02 | OPEN |

---

## F. SEO / GBP / post-deploy QA

| # | Task | ID | Status |
|---|------|-----|--------|
| F1 | Google Business Profile: claim/verify; NAP match site character-for-character | ENT-03 / GBP | OPEN |
| F2 | Rich Results Test on key templates (villa, hotel, dining, FAQ, breadcrumb) | SC-10 | OPEN |
| F3 | Screaming Frog list-mode crawl of image redirect map (~210 URLs); zero 404s/chains | IMG-02 / DEV-X2 | OPEN |
| F4 | GSC Crawl stats: no server-connectivity issues after 5xx fix | Brief | OPEN |
| F5 | After 5xx fixed: GSC re-index `/blogs/malpe-beach-udupi` + `/blogs/things-to-do-in-udupi` | Brief | OPEN |
| F6 | Mobile-data load smoke (TEST-02) | TEST-02 | OPEN |
| F7 | Fill tracker “Implemented on / Verified on” dates (spreadsheet) | DEV-X4 | OPEN |

---

## G. Optional / investigate later

| # | Task | ID | Status |
|---|------|-----|--------|
| G1 | Cloudflare Worker 503 resource-limits historical investigation (logs/plan) | DEV-X1 | OPEN |
| G2 | Sitewide `next/image` migration (optional; currently `unoptimized` to save Worker CPU) | IMG-04 | OPEN |
| G3 | Local CF bindings: use `npm run dev:cf` only if needed; ordinary `npm run dev` skips Miniflare (avoids `_cf_ALARM` / DOQueueHandler local crash) | — | DONE (code) |

---

## How we use this

1. Dev finishes code → adds any new non-code follow-ups to this file (new row, `OPEN`).
2. After deploy / meetings → mark `DONE` with date + who verified.
3. End-of-sprint: walk **A → F** in order (deploy first, then analytics, then facts).

Related: `docs/forensic-audit-handoff.md`, `docs/server-error-fix-ops.md`, `docs/forensic-audit-dev-status.md`
