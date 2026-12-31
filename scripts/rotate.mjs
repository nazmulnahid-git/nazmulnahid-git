#!/usr/bin/env node
// Puts a different README on the profile each day. The nightly GitHub Action runs this.
// Design 0 is the original (scripts/build.mjs, kept as README.0.md); the rest are scripts/variants/designs/<n>.mjs.
// They take turns in number order, then start again. Delete a design's .mjs file to drop it, add one to include it.
// Run: node scripts/rotate.mjs [number]   e.g. `… 16` shows design 16 now, until the next nightly run.
import { execFileSync } from 'node:child_process';
import { copyFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '..');
const designs = [0, ...readdirSync(join(HERE, 'variants', 'designs')).filter((f) => /^\d+\.mjs$/.test(f)).map((f) => parseInt(f, 10)).sort((a, b) => a - b)];

// Days are counted in Dhaka time (UTC+6), so the design changes with the date there.
const day = Math.floor((Date.now() + 6 * 3600e3) / 864e5);
const asked = process.argv[2];
const n = asked === undefined ? designs[day % designs.length] : Number(asked);
if (!designs.includes(n)) throw new Error(`No design ${asked}. Choose one of: ${designs.join(', ')}`);

// Redraw only the chosen design, so its numbers are fresh, then show it.
const run = (...args) => execFileSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
if (n === 0) {
  run('scripts/build.mjs'); // writes README.md itself
  copyFileSync(join(ROOT, 'README.md'), join(ROOT, 'README.0.md'));
} else {
  run('scripts/variants/build.mjs', String(n));
  copyFileSync(join(ROOT, `README.${n}.md`), join(ROOT, 'README.md'));
}
console.log(`README.md now shows design ${n}`);
