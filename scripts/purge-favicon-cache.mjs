#!/usr/bin/env node
/**
 * Purge Cloudflare edge cache for favicon assets (after deploy).
 * Requires: CF_ZONE_ID, CF_API_TOKEN (Cache Purge permission).
 * Optional: PURGE_BASE_URL (default https://www.reunionglobal.in)
 */
const zoneId = process.env.CF_ZONE_ID;
const token = process.env.CF_API_TOKEN;
const base = (process.env.PURGE_BASE_URL ?? "https://www.reunionglobal.in").replace(/\/$/, "");

const paths = [
  "/favicon.ico",
  "/reunion-src-logo.jpeg",
  "/favicon-48.png",
  "/favicon-96.png",
  "/site.webmanifest",
];

async function main() {
  if (!zoneId || !token) {
    console.error(
      "Set CF_ZONE_ID and CF_API_TOKEN (Zone → Cache Purge). Skipping purge.",
    );
    process.exit(1);
  }

  const files = paths.map((p) => `${base}${p}`);
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/zones/${zoneId}/purge_cache`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ files }),
    },
  );
  const json = await res.json();
  if (!res.ok || !json.success) {
    console.error("Purge failed:", JSON.stringify(json, null, 2));
    process.exit(1);
  }
  console.log("Purged:", files.join("\n  "));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});