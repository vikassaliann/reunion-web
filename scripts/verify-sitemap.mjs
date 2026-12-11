#!/usr/bin/env node
/**
 * Sitemap integrity check against source data (run locally or CI).
 * Optional: SITEMAP_URL=http://127.0.0.1:3000/sitemap.xml
 */
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const BASE = "https://www.reunionglobal.in";
const SITEMAP_URL =
  process.env.SITEMAP_URL ?? "http://127.0.0.1:3000/sitemap.xml";

function loadJson(rel) {
  return JSON.parse(readFileSync(resolve(root, rel), "utf8"));
}

function loadCategories() {
  const src = readFileSync(resolve(root, "src/utils/categories.ts"), "utf8");
  return [...src.matchAll(/id:\s*"([^"]+)"/g)]
    .map((m) => m[1])
    .filter((id) => id !== "all");
}

function loadBlogSlugs() {
  const src = readFileSync(resolve(root, "src/data/blogs.ts"), "utf8");
  return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
}

function expectedUrls() {
  const props = loadJson("src/data/properties.json")
    .filter((p) => p.id !== "ocean-cafe")
    .map((p) => `${BASE}/properties/${p.id}`);
  const cats = loadCategories().map((id) => `${BASE}/properties/category/${id}`);
  const blogs = loadBlogSlugs().map((s) => `${BASE}/blogs/${s}`);
  const staticPages = [
    BASE,
    `${BASE}/properties`,
    `${BASE}/dining`,
    `${BASE}/experiences`,
    `${BASE}/experiences/candlelight-dinner`,
    `${BASE}/experiences/beach-birthday`,
    `${BASE}/wellness`,
    `${BASE}/events`,
    `${BASE}/civil-construction`,
    `${BASE}/partner-with-us`,
    `${BASE}/blogs`,
    `${BASE}/about`,
    `${BASE}/contact`,
    `${BASE}/privacy-policy`,
    `${BASE}/terms-and-conditions`,
  ];
  return new Set([...staticPages, ...cats, ...blogs, ...props]);
}

async function main() {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    console.error(`FAIL: sitemap fetch ${res.status} (${SITEMAP_URL})`);
    process.exit(1);
  }
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].trim().replace(/\/$/, "")
  );
  const actual = new Set(locs.map((u) => u.replace(/\/$/, "")));
  const expected = expectedUrls();

  const missing = [...expected].filter((u) => !actual.has(u));
  const extra = [...actual].filter((u) => !expected.has(u));
  const cafeLeak = [...actual].filter((u) => u.includes("/properties/ocean-cafe"));
  const noLastmod = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].filter(
    (m) => !/<lastmod>/.test(m[1])
  ).length;

  let failed = false;
  const report = (ok, msg) => {
    console.log(`${ok ? "PASS" : "FAIL"}: ${msg}`);
    if (!ok) failed = true;
  };

  report(locs.length > 0, `${locs.length} URLs in sitemap`);
  report(missing.length === 0, `all expected URLs present${missing.length ? ` — missing: ${missing.join(", ")}` : ""}`);
  report(extra.length === 0, `no unexpected URLs${extra.length ? ` — extra: ${extra.join(", ")}` : ""}`);
  report(cafeLeak.length === 0, "ocean-cafe not listed under /properties");
  report(noLastmod === 0, "every <url> has <lastmod>");
  report(actual.has(`${BASE}/properties/category/beach-stays`), "beach-stays category included");
  report(actual.has(`${BASE}/properties/reunion-velvet-tides`), "velvet-tides property included");
  report(actual.has(`${BASE}/civil-construction`), "civil-construction included");

  if (failed) process.exit(1);
  console.log("Sitemap integrity OK");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
