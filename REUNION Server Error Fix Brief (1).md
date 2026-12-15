Developer brief · Priority P0 · reunionglobal.in

# Fix intermittent 500 and 503 errors

Prepared 1 Dec 2026 from live tests against https://www.reunionglobal.in. No changes were made to the site. Owner: website developer. Reviewer: Sumith (re-tests with the script below).

## The problem

**Between 20% and 38% of page requests fail.** Visitors and Googlebot sometimes get a bare error instead of the page. The failures are random: the same URL works on the next request.

| Test (1 Dec 2026, \~10:20–10:31 UTC) | Requests | Failed | Rate |
| --- | --- | --- | --- |
| All 44 sitemap URLs × 3, one at a time | 132 | 26 (13 × 500, 13 × 503) | 19.7% |
| `/about` × 20 | 20 | 4 | 20% |
| `/about` × 40 (later run) | 40 | 15 (14 × 500, 1 × 503) | 37.5% |
| `/properties/ocean-bliss`, Googlebot user agent | 10 | 4 (500) | 40% |

Every sitemap section failed at least once, including the homepage, `/events`, `/dining`, `/contact`, the property pages and the blogs. Unknown URLs (for example `/properties/velvet-tides`) sometimes return 503 instead of 404.

## What the failing responses show

| Status | Body | Key headers | Meaning |
| --- | --- | --- | --- |
| **503** | `error code: 1102` | `server: cloudflare`, no `x-opennext` | Cloudflare stopped the Worker: **it exceeded its resource limits** (CPU time or memory) |
| **500** | `Internal Server Error` (text/plain, 21 bytes) | `x-opennext: 1`, `cache-control: private, no-cache, no-store` | The OpenNext/Next.js handler threw an exception while rendering |
| 200 on `/about` | Page | `cache-control: private, no-cache, no-store` | The page is **rendered on every request**, not served from cache |
| 200 on `/properties/ocean-givaah` | Page | `public, max-age=86400`, `x-nextjs-prerender: 1`, `x-nextjs-cache: MISS` | Prerendered, but the incremental cache missed |

Sample Ray IDs to look up in the Cloudflare dashboard: 500 → `a6316be93b53689c-BOM`; 503 → `a6316c122c2b3a1e-BOM`.

## Most likely causes, in order to check

1. **Worker CPU limit.** Error 1102 points here. On the Workers Free plan each request gets a very small CPU allowance, which Next.js server rendering easily exceeds. Check which Workers plan the account is on and what `limits.cpu_ms` is set to in `wrangler.toml`/`wrangler.jsonc`.
2. **Pages are rendered dynamically when they could be static.** `/about` returns `no-store`, so every hit runs full SSR in the Worker. Usual reasons: reading `cookies()`, `headers()` or `searchParams` in a shared layout, `export const dynamic = "force-dynamic"`, or `fetch(..., {cache: "no-store"})` in a layout or component used on every page.
3. **OpenNext incremental cache not configured or not bound.** `x-nextjs-cache: MISS` on a prerendered page suggests the ISR cache (R2/KV) isn't serving hits. Check `open-next.config.ts` (incrementalCache, tagCache, queue) and that the bindings exist in Wrangler.
4. **An uncaught exception in rendering** (the 500s). Find it in Workers Logs or `wrangler tail`. Common ones on Workers are a Node API that isn't supported, a failing data fetch, or memory pressure from large images or JSON.
5. **Image optimisation inside the Worker.** If `next/image` optimisation runs in the Worker rather than through Cloudflare Images, it adds heavy CPU work. Check `/_next/image` requests in the logs.

## What to do

1. ### Turn on logs and find the real errors

   Enable Workers observability and tail live traffic while running the test script.

   ```
   # wrangler.jsonc (or the toml equivalent)
   "observability": { "enabled": true }

   # then, from the project folder
   npx wrangler tail --format pretty --status error
   ```

   In the dashboard: Workers & Pages → this Worker → Logs and Metrics. Look up the two Ray IDs above. Record the outcome (`exceededCpu`, `exceededMemory`, `exception`) and the stack trace for the 500s.
2. ### Remove the CPU-limit failures (503 / 1102)
   - If the account is on the Workers Free plan, move it to Workers Paid and set an explicit CPU limit (for example `"limits": { "cpu_ms": 30000 }`). Check Cloudflare's current pricing first; this needs the owner's approval because it's billed.
   - Even on Paid, reduce the CPU work per request. Steps 3–4 do this.
3. ### Make content pages static again
   - Find what forces dynamic rendering on `/about` and the other `no-store` pages: `next build` output marks each route as ○ static, ● SSG or ƒ dynamic.
   - Content pages (home, about, properties, categories, dining, events, experiences, blogs) should be ○ or ● with `revalidate`. Only APIs and the enquiry submit should be dynamic.
   - Move any cookie or header reads out of the root layout into the client component that needs them.
4. ### Configure the OpenNext cache properly
   - In `open-next.config.ts`, set an R2- or KV-backed `incrementalCache` and a tag cache, and add the matching bindings in Wrangler.
   - Optionally put Cloudflare Cache Rules in front of HTML for anonymous visitors, respecting the `public, max-age` already sent on prerendered pages.
   - Check that `x-nextjs-cache` shows `HIT` on the second request to a prerendered page.
5. ### Fix the 500 exceptions from step 1

   Fix each distinct stack trace. Make the 404 page static so unknown URLs always return 404, never 503.
6. ### While you're in Cloudflare (15 minutes)
   - SSL/TLS → Edge Certificates → turn on **Always Use HTTPS**. `http://www.reunionglobal.in/` currently returns 200.
   - Add a redirect rule: `reunionglobal.in/*` → `https://www.reunionglobal.in/${1}`, 301, keep the query string. It currently returns 200.

## How to test (run before and after)

Bash / macOS / Linux / Git Bash. This fetches every sitemap URL 3 times, plus 20 Googlebot-UA requests, and prints the error count.

```
SITE=https://www.reunionglobal.in
URLS=$(curl -s $SITE/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//')
: > codes.txt
for r in 1 2 3; do for u in $URLS; do
  curl -s -o /dev/null -w "%{http_code} $u\n" --max-time 25 "$u" >> codes.txt
done; done
for i in $(seq 20); do
  curl -s -o /dev/null -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" \
    -w "%{http_code} googlebot\n" $SITE/properties/ocean-bliss >> codes.txt
done
echo "Total: $(wc -l < codes.txt)"; cut -d' ' -f1 codes.txt | sort | uniq -c
grep -E '^5' codes.txt | sort | uniq -c | sort -rn | head
```

Redirect checks:

```
curl -sI http://www.reunionglobal.in/      | head -3   # expect 301/308 → https://www.reunionglobal.in/
curl -sI https://reunionglobal.in/about    | head -3   # expect 301/308 → https://www.reunionglobal.in/about
curl -sI https://www.reunionglobal.in/xyz  | head -1   # expect 404, every time
```

## Done means

- Test script: **0** responses of 500/503 across 152 requests, run on 3 different days
- Cloudflare Worker metrics: error rate \~0% over 7 days, no `exceededCpu` outcomes
- `next build`: all content pages static or ISR; `/about` no longer sends `no-store`
- Second request to a prerendered page shows `x-nextjs-cache: HIT`
- Unknown URLs return 404 every time
- http and non-www redirect permanently to https://www
- Search Console → Settings → Crawl stats → Host status: no server-connectivity problems in the days after the fix

After it passes, Sumith requests re-indexing in Search Console for `/blogs/malpe-beach-udupi` and `/blogs/things-to-do-in-udupi`, and the developer fills "Implemented on" in the Forensic Audit tracker (rows TEC-01, TEC-02).

Why it matters: Google slows crawling and can drop pages that repeatedly return 5xx, and a guest who gets "Internal Server Error" on a villa page leaves. This blocks every other SEO task in the 90-day plan.