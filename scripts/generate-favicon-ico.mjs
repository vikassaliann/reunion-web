#!/usr/bin/env node
/**
 * Build favicon.ico + favicon-48/96.png from reunion-src-logo.jpeg (same asset as layout rel=icon).
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import toIco from "to-ico";

const root = join(import.meta.dirname, "..");
const source = join(root, "public", "reunion-src-logo.jpeg");
const outIco = join(root, "public", "favicon.ico");
const out48 = join(root, "public", "favicon-48.png");
const out96 = join(root, "public", "favicon-96.png");
const bg = { r: 6, g: 6, b: 6, alpha: 1 };

const icoSizes = [16, 32, 48];
const icoBufs = [];
for (const size of icoSizes) {
  icoBufs.push(
    await sharp(source).resize(size, size, { fit: "contain", background: bg }).png().toBuffer(),
  );
}

const ico = await toIco(icoBufs);
writeFileSync(outIco, ico);
console.log(`Wrote ${outIco} (${ico.length} bytes, ${icoSizes.join("/")})`);

for (const [size, out] of [
  [48, out48],
  [96, out96],
]) {
  const buf = await sharp(source)
    .resize(size, size, { fit: "contain", background: bg })
    .png()
    .toBuffer();
  writeFileSync(out, buf);
  console.log(`Wrote ${out} (${buf.length} bytes, ${size}x${size})`);
}