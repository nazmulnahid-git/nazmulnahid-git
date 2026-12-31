#!/usr/bin/env node
// Decides which README the profile shows. The "Redraw README" GitHub Action runs this.
// Design 0 is the original (scripts/build.mjs, kept as README.0.md); the rest are scripts/variants/designs/<n>.mjs.
// They take turns in number order, then start again. Delete a design's .mjs file to drop it, add one to include it.
//
//   node scripts/rotate.mjs              redraw the current design, or move on if its time is up
//   node scripts/rotate.mjs 16           show design 16 today
//   node scripts/rotate.mjs 16 5         show design 16 for 5 days, counting today
//   node scripts/rotate.mjs 16 0         show design 16 until told otherwise
//   node scripts/rotate.mjs next         move on now ("same" keeps the design; both take days too)
//   node scripts/rotate.mjs --nightly    as the first, but does nothing if today is already done
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '..');
const STATE = join(ROOT, 'assets', 'rotation.json'); // { design, drawn: last day drawn, changeOn: day to move on, or null for never }
const designs = [0, ...readdirSync(join(HERE, 'variants', 'designs')).filter((f) => /^\d+\.mjs$/.test(f)).map((f) => parseInt(f, 10)).sort((a, b) => a - b)];

// Days are dates in Dhaka (UTC+6), as YYYY-MM-DD, so they also compare correctly as text.
const dayFromNow = (n) => new Date(Date.now() + 6 * 3600e3 + n * 864e5).toISOString().slice(0, 10);
const today = dayFromNow(0);
const old = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { design: designs.at(-1), drawn: '', changeOn: today };
const next = designs.find((n) => n > old.design) ?? designs[0];

const [ask = '', askDays = ''] = process.argv.slice(2).map((a) => a.trim());
if (ask === '--nightly' && old.drawn === today) {
  console.log(`Already done today: design ${old.design}`);
  process.exit();
}

let design, changeOn;
if (ask === '' || ask === '--nightly') {
  const due = (old.changeOn !== null && today >= old.changeOn) || !designs.includes(old.design);
  design = due ? next : old.design;
  changeOn = due ? dayFromNow(1) : old.changeOn;
} else {
  // The Action's menu sends labels such as "16 Arcade" or "Next design".
  const word = ask.split(' ')[0].toLowerCase();
  design = word === 'next' ? next : word === 'same' ? old.design : /^\d+$/.test(word) ? Number(word) : NaN;
  if (!designs.includes(design)) throw new Error(`No design "${ask}". Choose next, same or one of: ${designs.join(', ')}`);
  if (!/^\d{0,3}$/.test(askDays)) throw new Error(`Days must be a whole number from 0 to 999, not "${askDays}"`);
  const days = askDays === '' ? 1 : Number(askDays);
  changeOn = days === 0 ? null : dayFromNow(days);
}

// Redraw only the chosen design, so its numbers are fresh, then show it.
const run = (...args) => execFileSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
if (design === 0) {
  run('scripts/build.mjs'); // writes README.md itself
  copyFileSync(join(ROOT, 'README.md'), join(ROOT, 'README.0.md'));
} else {
  run('scripts/variants/build.mjs', String(design));
  copyFileSync(join(ROOT, `README.${design}.md`), join(ROOT, 'README.md'));
}
writeFileSync(STATE, `${JSON.stringify({ design, drawn: today, changeOn }, null, 2)}\n`);
console.log(`README.md now shows design ${design}, ${changeOn ? `until it changes on ${changeOn}` : 'until you change it'}`);
