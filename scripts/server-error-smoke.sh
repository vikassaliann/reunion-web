#!/usr/bin/env bash
# Server Error Fix Brief — pre/post deploy smoke (152 requests).
# Expect: 0 lines matching ^5 after fix.
set -euo pipefail
SITE="${SITE:-https://www.reunionglobal.in}"
OUT="${1:-codes.txt}"
: > "$OUT"
echo "Fetching sitemap from $SITE ..."
URLS=$(curl -s "$SITE/sitemap.xml" | grep -o '<loc>[^<]*' | sed 's/<loc>//' || true)
if [[ -z "${URLS}" ]]; then
  echo "No sitemap URLs found" >&2
  exit 1
fi
for r in 1 2 3; do
  for u in $URLS; do
    curl -s -o /dev/null -w "%{http_code} $u\n" --max-time 25 "$u" >> "$OUT" || echo "000 $u" >> "$OUT"
  done
done
for i in $(seq 20); do
  curl -s -o /dev/null -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" \
    -w "%{http_code} googlebot\n" --max-time 25 "$SITE/properties/ocean-bliss" >> "$OUT" || echo "000 googlebot" >> "$OUT"
done
echo "Total: $(wc -l < "$OUT")"
cut -d' ' -f1 "$OUT" | sort | uniq -c
echo "--- 5xx ---"
grep -E '^5' "$OUT" | sort | uniq -c | sort -rn | head || echo "(none)"
