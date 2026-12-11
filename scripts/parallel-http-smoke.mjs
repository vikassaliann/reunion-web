#!/usr/bin/env node
/**
 * P0.1 verification: N parallel homepage requests must return 200 (no 5xx).
 * Usage: node scripts/parallel-http-smoke.mjs [count]
 */
const BASE = (process.env.CRAWL_BASE_URL ?? "https://www.reunionglobal.in").replace(/\/$/, "");
const COUNT = Number(process.argv[2] || 20);

async function one(i) {
  const res = await fetch(`${BASE}/?_p=${Date.now()}-${i}`, {
    headers: { "User-Agent": "ReunionParallelSmoke/1.0" },
    redirect: "follow",
  });
  return res.status;
}

const statuses = await Promise.all(Array.from({ length: COUNT }, (_, i) => one(i)));
const counts = statuses.reduce((acc, s) => {
  acc[s] = (acc[s] || 0) + 1;
  return acc;
}, {});
console.log(`Parallel smoke — ${BASE} × ${COUNT}`);
console.log(counts);
const bad = statuses.filter((s) => s >= 500);
if (bad.length) {
  console.error(`FAIL: ${bad.length} responses ≥500`);
  process.exit(1);
}
console.log("OK: no 5xx");
