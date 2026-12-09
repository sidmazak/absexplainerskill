#!/usr/bin/env bun
// clip-scan.mjs - timestamped contact sheets for a long source video.
//
//   bun studio/tools/clip-scan.mjs <video> [--every 6] [--cols 10] [--rows 10]
//        [--from 0] [--to 600] [--out dir] [--width 1920]
//
// Sourcing aid for LAW 23: a feature-length PD film is 60 minutes of footage
// for a 3-second reaction. One sheet = cols*rows frames at `every` seconds,
// each labelled with its timestamp, so the agent can point at a moment and
// trim it exactly. Nothing here renders into a film; the trimmed clip goes
// through reaction-prep.mjs.
//
// Output: <out>/scan-<from>-<n>.png (default out = <video dir>/scan)

import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const argv = process.argv.slice(2);
const src = argv[0];
if (!src || !existsSync(src)) {
  console.error('usage: bun studio/tools/clip-scan.mjs <video> [--every 6] [--cols 10] [--rows 10] [--from 0] [--to 600] [--out dir] [--width 1920]');
  process.exit(2);
}
const arg = (name, def) => {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 && argv[i + 1] != null ? argv[i + 1] : def;
};
const every = Number(arg('every', 6));
const cols = Number(arg('cols', 10));
const rows = Number(arg('rows', 10));
const from = Number(arg('from', 0));
const to = Number(arg('to', 0)); // 0 = whole file
const width = Number(arg('width', 1920));
const outDir = resolve(arg('out', join(dirname(resolve(src)), 'scan')));
mkdirSync(outDir, { recursive: true });

const cellW = Math.floor(width / cols);
const cellH = Math.round(cellW * 9 / 16);
const perSheet = cols * rows;
const sheetDur = perSheet * every;

// font for the timestamp label (house font, present in the repo)
const fontCandidates = [
  join(import.meta.dir, '..', 'assets', 'fonts', 'Mukta-ExtraBold.ttf'),
  join(import.meta.dir, '..', 'assets', 'fonts', 'Archivo-Regular.ttf'),
];
const font = fontCandidates.find((f) => existsSync(f));

const label = `drawtext=fontfile='${(font || '').replace(/\\/g, '/').replace(/:/g, '\\:')}':` +
  `text='%{pts\\:hms}':x=6:y=h-24:fontsize=${Math.max(14, Math.round(cellW / 9))}:` +
  `fontcolor=white:box=1:boxcolor=black@0.65:boxborderw=4`;

let sheet = 0;
for (let start = from; ; start += sheetDur) {
  if (to && start >= to) break;
  const len = to ? Math.min(sheetDur, to - start) : sheetDur;
  const out = join(outDir, `scan-${String(Math.round(start)).padStart(5, '0')}.png`);
  const vf = `setpts=PTS+${start}/TB,fps=1/${every},scale=${cellW}:${cellH}:force_original_aspect_ratio=decrease,` +
    `pad=${cellW}:${cellH}:(ow-iw)/2:(oh-ih)/2:black,${label},tile=${cols}x${rows}:padding=2:margin=2`;
  const r = spawnSync('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-ss', String(start), '-t', String(Math.max(every, len)),
    '-i', src, '-vf', vf, '-frames:v', '1', out,
  ], { encoding: 'utf8' });
  if (r.status !== 0) {
    console.error(`[clip-scan] ffmpeg failed at ${start}s: ${(r.stderr || '').trim().split('\n').slice(-2).join(' ')}`);
    process.exit(1);
  }
  console.log(`${out}  (${start}s .. ${(start + len).toFixed(0)}s, ${every}s steps)`);
  sheet++;
  if (!to && sheet > 400) break;
  // stop when the next window starts after the end of the file
  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], { encoding: 'utf8' });
  const dur = Number((probe.stdout || '').trim());
  if (!to && Number.isFinite(dur) && start + sheetDur >= dur) break;
  if (to && start + sheetDur >= to) break;
}
console.log(`[clip-scan] ${sheet} sheet(s) in ${outDir}`);
