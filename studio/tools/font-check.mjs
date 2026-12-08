#!/usr/bin/env bun
// font-check.mjs — LANGUAGE FONT LAW gate.
//
// Verifies that a film's on-frame language resolves to a REAL registered font
// family (not the canvas fallback), renders a sample string to ink, and writes
// a proof PNG for visual QC. Run before any render / package / thumbnail build:
//
//   bun studio/tools/font-check.mjs --lang hi
//   bun studio/tools/font-check.mjs --lang hi --text "हर दौर का अपना पागलपन"
//   bun studio/tools/font-check.mjs --lang en --text "EVERY ERA"
//
// Exit 1 on: unknown language map, fallback-only map, zero-ink render, or a
// font family that is not in the registered list.
import { createCanvas } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FONT_BY_LANG, fontForLang, fontSpec, fontsRegistered, hasRealFaces,
} from '../engine/style.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, '..', 'out');
mkdirSync(OUT, { recursive: true });

const argv = process.argv.slice(2);
const arg = (name, dflt) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : dflt;
};

const lang = arg('--lang', 'hi');
const sampleByLang = { hi: 'हर दौर का अपना पागलपन', en: 'EVERY ERA HAS ITS OWN MADNESS' };
const text = arg('--text', sampleByLang[String(lang).split(/[-_]/)[0]] || 'Aa 123');
const outFile = arg('--out', join(OUT, `font-check-${String(lang).split(/[-_]/)[0]}.png`));

console.log(`[font-check] lang=${lang}`);
console.log(`[font-check] registered: ${fontsRegistered.map((f) => f.family).join(' · ') || '(none)'}`);
console.log(`[font-check] maps: ${Object.keys(FONT_BY_LANG).join(', ')}`);

let map;
try {
  map = fontForLang(lang);
} catch (e) {
  console.error(`[font-check] FAIL — ${e.message}`);
  process.exit(1);
}

const fams = new Set(fontsRegistered.map((f) => f.family));
const faces = Object.entries(map);
if (!hasRealFaces(map)) {
  console.error(`[font-check] FAIL — "${lang}" resolves only to fallback families (${JSON.stringify(map)}). ` +
    'Add the script font files in studio/assets/fonts and register them in engine/style.mjs.');
  process.exit(1);
}
for (const [role, family] of faces) {
  if (family && family !== 'sans-serif' && family !== 'serif' && !fams.has(family)) {
    console.error(`[font-check] FAIL — role "${role}" uses "${family}" which did not register.`);
    process.exit(1);
  }
  console.log(`[font-check] ${role.padEnd(7)} → ${family}`);
}

// Render the sample at display size and require real ink coverage.
const W = 1600, H = 320, PAD = 28;
const canvas = createCanvas(W, H);
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#ffffff';
ctx.fillRect(0, 0, W, H);
ctx.fillStyle = '#000000';
ctx.textBaseline = 'middle';
let size = 96;
ctx.font = fontSpec(size, map.display, { weight: '700' });
while (ctx.measureText(text).width > W - PAD * 2 && size > 32) {
  size -= 4;
  ctx.font = fontSpec(size, map.display, { weight: '700' });
}
const tw = ctx.measureText(text).width;
ctx.fillText(text, PAD, H / 2);

const px = ctx.getImageData(0, 0, W, H).data;
let ink = 0;
for (let i = 0; i < px.length; i += 4) {
  const lum = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
  if (px[i + 3] > 8 && lum < 220) ink++;
}
writeFileSync(outFile, canvas.toBuffer('image/png'));
const coverage = ink / (W * H);
console.log(`[font-check] text width ${tw.toFixed(1)}px @ ${size}px, ink coverage ${(coverage * 100).toFixed(3)}%`);
console.log(`[font-check] proof → ${outFile}`);

if (ink < 500 || coverage < 0.0005) {
  console.error('[font-check] FAIL — sample rendered (almost) no ink; the family cannot shape this script.');
  process.exit(1);
}
console.log('[font-check] OK — language map is real and renders ink.');
