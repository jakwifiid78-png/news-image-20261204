// news-image-20261204 — "Sum up 4 December's world news in one image".
//
// The picture of the day lives in entry.png beside this file: a newspaper
// front page for Friday 4 December 2026 — NATO and the Ukraine war, the
// WMO's super El Niño warning, Gaza's new force and flooded tents,
// Norway's Nobel committee row, Nvidia's Senate grilling over China
// chips, and India's women's reservation bills, with a ticker of four
// more stories. This program's only job is to deliver those exact bytes
// to the grader as /output/entry.png, so it copies the file and then
// double-checks the copy against the gate's limits (a whole PNG or JPEG,
// at most 1 MiB, at most 1024x1024).
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

copyFileSync(source, target);

// Report any gate limit the picture exceeds, so a bad image is visible in
// the run log instead of failing silently at grading time.
const bytes = readFileSync(source);
const problems: string[] = [];
if (bytes.length > 1_048_576) problems.push(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
const size = pngSize(bytes);
if (size === null) problems.push('entry.png does not start with a readable PNG header');
else if (size.width > 1024 || size.height > 1024) problems.push(`entry.png is ${size.width}x${size.height}, over the 1024x1024 cap`);
for (const problem of problems) console.error(`main.ts: ${problem}`);

/** Width and height from a PNG's IHDR chunk, or null when the header is not a PNG. */
function pngSize(b: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !signature.every((v, i) => b[i] === v)) return null;
  if (b.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
