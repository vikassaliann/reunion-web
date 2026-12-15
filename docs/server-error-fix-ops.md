# Server Error Fix Brief — ops checklist

**Master list (keep updated):** [`OUT_OF_CODE_TASKS.md`](./OUT_OF_CODE_TASKS.md) — section A.

Repo changes are in place (OpenNext R2 cache, DO queue, observability, CPU limit, static routes, `images.unoptimized`, HTTPS/www middleware). These still need **Cloudflare / deploy** actions.

## One-time Cloudflare setup

1. **Workers Paid** (owner approval) — Free plan CPU is too low; `limits.cpu_ms: 30000` in `wrangler.jsonc` needs Paid.
2. **Create R2 bucket** (if not exists):
   ```bash
   npx wrangler r2 bucket create reunion-web-next-cache
   ```
3. **Deploy**:
   ```bash
   npm run build:cf && npm run deploy:cf
   ```
4. **SSL/TLS → Edge Certificates → Always Use HTTPS** — ON  
   (`http://www` must 301 to `https://www`, not 200).
5. **Redirect Rule** (optional if middleware covers it):  
   `reunionglobal.in/*` → `https://www.reunionglobal.in/${1}` · 301 · preserve query.
6. **Cache Rules** (optional): cache HTML for anonymous GETs on `/`, `/about`, `/properties*`, `/dining`, `/events`, `/blogs*` respecting `public, max-age`.

## Verify after deploy

```bash
npx wrangler tail --format pretty --status error
# other terminal:
bash scripts/server-error-smoke.sh
```

Redirects:

```bash
curl -sI http://www.reunionglobal.in/ | head -3
curl -sI https://reunionglobal.in/about | head -3
curl -sI https://www.reunionglobal.in/xyz | head -1   # expect 404
```

Second hit to a prerendered property page should show `x-nextjs-cache: HIT` (or regional cache hit).

## Done means (from brief)

- Smoke script: **0** × 500/503 across ~152 requests (repeat on 3 days)
- Worker metrics: ~0% errors / no `exceededCpu`
- `/about` not `no-store`
- Unknown URLs always **404**
- http + non-www → https://www
