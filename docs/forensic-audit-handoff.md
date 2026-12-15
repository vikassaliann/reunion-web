# Forensic audit — Marketing / ops handoff

**Master list (keep updated):** [`OUT_OF_CODE_TASKS.md`](./OUT_OF_CODE_TASKS.md)

Items below need **marketing, legal, Google, Cloudflare, or inbox access**. Dev cannot complete without your input or credentials.

| ID / topic | Owner | Action |
|------------|-------|--------|
| **Google Business Profile (GBP)** | Marketing | Claim/verify listings; align NAP with site; add photos, hours, café vs stays. |
| **GA4 + GTM (`GTM-WMZL2TTL`)** | Marketing + Dev verify | Create GA4 property for reunionglobal.in; add config tag + **generate_lead**, **whatsapp_click**, **phone_click**, **email_click**; mark key events; publish container; test in DebugView / Tag Assistant. |
| **SMTP / enquiry delivery** | Marketing + IT | Confirm `SMTP_*` / `ENQUIRY_EMAIL` / `PARTNER_EMAIL` in production; run labelled **TEST – audit** enquiry with inbox watch (BK-04). |
| **Velvet Tides facts (MKT-D02)** | Marketing | Official name, beach/area, bedrooms, max guests, pool/kitchen, check-in/out, photos, Maps link → developer for PROP-01 content lock. |
| **Legal approve (MKT-D08)** | Legal / Management | Final Privacy Policy & Terms text sign-off (pages exist; copy may need updates). |
| **MKT-D01 — `/events/beach-venue`** | Marketing | Decide if a dedicated beach-venue page is needed vs current `#private-beach-venue` anchor. |
| **Kundapura vs Koteshwara (D Square)** | Marketing | Confirm correct locality for D Square; update copy/schema if Koteshwara is wrong. |
| **Capacity / guest counts** | Marketing | Verify max guests per property for FAQs, schema, and category tables. |
| **Menu prices (Ocean Café)** | Marketing | Published pricing or keep “contact for pricing” only — no invented rates on site. |
| **HSTS + Cloudflare “Always Use HTTPS”** | Ops / Cloudflare | Force HTTPS on `http://www` and `http://` apex; enable HSTS (TEC-01). |
| **Rich Results Test** | Marketing / SEO | Re-test key URLs after deploy (LodgingBusiness, Restaurant, FAQ, Breadcrumb). |
| **Screaming Frog crawl** | SEO | List-mode crawl full **image redirect map** (~210 URLs) post-deploy; confirm zero 404s/chains (IMG-02). |
| **MKT-D07 domain mailbox** | IT | `support@reunionglobal.in` (or reservations@) mailbox live for enquiries if replacing Gmail. |
| **ENT-04 sitewide** | Marketing | Site UI/schema use `support@reunionglobal.in`; confirm displayed reservations email matches mailbox policy. |

**After deploy:** share crawl export + GA4 screenshot + test-enquiry confirmation so dev can mark BK-04 / IMG-02 / MS-* as Verified.

**Dev re-check (11 Dec):** All code-doable forensic worksheet items are implemented or explicitly blocked. Remaining work is marketing/ops only — see table above and `forensic-audit-dev-status.md`.