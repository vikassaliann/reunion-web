# Forensic audit — Developer worksheet status

Re-verified 11 Dec 2026 after gap pass. **Verified** = live check by Sumith/marketing (not claimed here).

## P0 / conversion / legal scaffolding

| ID | Status | Notes |
|----|--------|--------|
| **MS-01** | BLOCKED | GA4 + GTM tags — container UI only |
| **MS-02** | PARTIAL | `whatsapp_click` dataLayer in repo; GTM tag missing |
| **MS-03** | PARTIAL | `phone_click` dataLayer; GTM tag missing |
| **MS-04** | PARTIAL | `email_click` dataLayer; GTM tag missing |
| **BK-01** | IMPLEMENTED | Sticky WA sitewide; template exact: `…for <dates>, <guests> guests.` |
| **BK-04** | PARTIAL | API supports audit subject; needs live SMTP test |
| **BK-05** | IMPLEMENTED | Enquiry types + `generate_lead` after `/api/enquiry` OK |
| **LG-01** | PARTIAL | `/privacy-policy` + footer/form links; legal text approval **MKT-D08** |
| **LG-02** | PARTIAL | `/terms-and-conditions` + footer; legal text approval **MKT-D08** |
| **PROP-01** | PARTIAL | Velvet Tides route/sitemap/stub; facts **MKT-D02** |
| **TEC-01** | BLOCKED | HTTP→HTTPS/HSTS — Cloudflare |
| **TEC-02** | IMPLEMENTED | apex → www middleware |

## Schema / on-page

| ID | Status | Notes |
|----|--------|--------|
| **SC-02** | PARTIAL | Lodging name = property only; occupancy facts still gated |
| **SC-03** | IMPLEMENTED | Hotel for de-homes / d-square |
| **SC-04** | IMPLEMENTED | Dining menu+geo; café intro factual (no acclaimed/premier) |
| **SC-08** | IMPLEMENTED | EventVenue capacity removed from schema |
| **SC-10** | MARKETING | Rich Results Test screenshots |
| **CT-01** | IMPLEMENTED | Beach comparison 7 columns |
| **CT-04** | PARTIAL | Schema capacity removed; venue copy needs confirmed capacity |
| **SW-09** | IMPLEMENTED | Counts plain text; villa names H3; beach list H2 descriptive |
| **PS-01/03/05–07 H1/TITLE** | IMPLEMENTED | via keywordGuide + onPageOverrides |
| **PS-36 Kundapura** | BLOCKED | Still Koteshwara pending **MKT-D03** |
| **PS-12 beach-venue** | BLOCKED | Redirect merge pending **MKT-D01** |

## Tech / assets / entity

| ID | Status | Notes |
|----|--------|--------|
| **ENT-04** | IMPLEMENTED | `support@reunionglobal.in` UI + API defaults |
| **ENT-05** | IMPLEMENTED | Facebook URL in factCheck → Footer/Contact |
| **IMG-02** | IMPLEMENTED | Ocean Café redirects → existing assets |
| **IMG-04** | PARTIAL | Sitewide next/image not required for all heroes; incremental |
| **IMG-05** | PARTIAL | width/height on category + /properties listing heroes |
| **TEC-08** | IMPLEMENTED | sitemapLastMod staggered |
| **TEC-09** | IMPLEMENTED | Velvet in sitemap |
| **TEC-12** | PARTIAL | Events OG uses property hero; partner may still use logo |
| **DEV-X1** | BLOCKED | Cloudflare Worker 503 investigation |
| **DEV-X2** | PARTIAL | Redirect map fixed; 210-URL crawl pending |
| **DEV-X4** | MARKETING | Tracker date columns (spreadsheet) |

## Marketing-only (not code)

TEST-01/02, MKT-D01/02/03/07/08/09, GBP NAP match (ENT-03 verify), FR Kapu/Mattu confirmation, Screaming Frog, GA4 DebugView.

**P0 open in code:** none without external systems.
