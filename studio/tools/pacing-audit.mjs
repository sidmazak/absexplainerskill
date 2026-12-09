// studio/tools/pacing-audit.mjs — retention gate: visual refresh & mood map.
//
//   bun studio/tools/pacing-audit.mjs --project studio/projects/<slug>
//        [--max-gap 4.5] [--min-hold 1.6] [--max-hold 10]
//
// Verifies, without rendering:
//   • the clock covers every second of the film (no dead-air window)
//   • every chapter declares a known mood (image-led formats) — the colour map
//   • every still hold is readable (>= min-hold) and never leaves the frame
//     visually identical for longer than --max-gap seconds
//   • refresh beats exist inside long holds (engine/motion.mjs beatTimes)
//
// The refresh metric counts: still starts + declared motion beats. Animated
// cards (roster / recap / end / CTA) are motion by nature and reset the run.
//
// Prints PACING AUDIT OK / FAIL. Exit 1 on any violation.

import { pathToFileURL } from 'node:url';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildStillTimeline, beatTimes } from '../engine/motion.mjs';
import { MOODS } from '../engine/presets.mjs';

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] != null ? Number(args[i + 1]) : dflt;
};
const pi = args.indexOf('--project');
if (pi < 0 || !args[pi + 1]) {
  console.error('usage: bun studio/tools/pacing-audit.mjs --project studio/projects/<slug> [--max-gap 4.5]');
  process.exit(2);
}
const MAX_GAP = opt('--max-gap', 4.2);
const MIN_HOLD = opt('--min-hold', 1.6);
const MAX_HOLD = opt('--max-hold', 10);
const dir = resolve(args[pi + 1]);
const timingsPath = join(dir, 'timings.mjs');
if (!existsSync(timingsPath)) {
  console.error(`no timings.mjs in ${dir}`);
  process.exit(2);
}

const { T } = await import(pathToFileURL(timingsPath).href);
const chapters = T.chapters || [];
const fail = [];
const warn = [];
const ok = (cond, msg) => { if (!cond) fail.push(msg); };
const fmt = (n) => n.toFixed(2);

// ── clock coverage (no dead air) ──────────────────────────────────────────
let cursor = 0;
for (const c of chapters) {
  ok(Math.abs(c.start - cursor) <= 0.02, `${c.id}: chapter starts at ${fmt(c.start)} but the clock is at ${fmt(cursor)} (gap/overlap)`);
  let vc = c.start;
  for (const v of c.visuals) {
    ok(v.start >= vc - 0.02, `${c.id}/${v.kind}: visual starts at ${fmt(v.start)} before clock ${fmt(vc)} (overlap)`);
    // Narration gaps up to 0.5 s are intentional: the outgoing plate is held to
    // the exact cut (buildStillTimeline), so the stage never goes blank.
    ok(v.start - vc <= 0.55, `${c.id}/${v.kind}: ${fmt(v.start - vc)} s uncovered (dead air)`);
    ok(v.end > v.start, `${c.id}/${v.kind}: zero-length visual`);
    vc = v.end;
  }
  ok(c.end - vc <= 0.05, `${c.id}: ${fmt(c.end - vc)} s uncovered at chapter end (dead air)`);
  cursor = c.end;
}
ok(Math.abs(cursor - T.DUR) <= 0.05, `clock ends at ${fmt(cursor)} s, film is ${fmt(T.DUR)} s`);

// ── mood map (emotional colour) ───────────────────────────────────────────
const imageLed = T.format === 'flat-icon-explainer' || T.format === 'image-led';
const declaredMoods = [...new Set(chapters.map((c) => c.mood).filter(Boolean))];
for (const c of chapters) {
  if (!c.mood) {
    const msg = `${c.id}: no mood declared${imageLed ? ' (required for image-led formats)' : ''}`;
    if (imageLed) fail.push(msg); else warn.push(msg);
    continue;
  }
  if (!MOODS[c.mood]) fail.push(`${c.id}: unknown mood "${c.mood}" (have: ${Object.keys(MOODS).join(', ')})`);
}

// ── refresh runs ──────────────────────────────────────────────────────────
// One run = consecutive stills with no animated card between them. Inside a
// run, every refresh event (still start + beat) must be <= MAX_GAP apart.
const recs = buildStillTimeline(chapters);
ok(recs.length > 0, 'no stills found in the clock');
const recByVisual = new Map(recs.map((r) => [r.v, r]));

let run = [];
const runs = [];
const pushRun = () => { if (run.length) runs.push(run); run = []; };

for (const c of chapters) {
  for (const v of c.visuals) {
    if (v.kind === 'still') {
      const hold = v.end - v.start;
      ok(hold >= MIN_HOLD - 1e-6, `${c.id}/${v.dir}/${v.still + 1}: hold ${fmt(hold)} s < ${MIN_HOLD} s (unreadable)`);
      if (hold > MAX_HOLD + 1e-6) warn.push(`${c.id}/${v.dir}/${v.still + 1}: hold ${fmt(hold)} s > ${MAX_HOLD} s (relying on beats)`);
      const beats = recByVisual.get(v)?.beats || beatTimes(v.start, v.end);
      run.push({ t: v.start, kind: 'still', ref: `${v.dir}/${v.still + 1}`, ch: c.id, hold });
      for (const b of beats) run.push({ t: b, kind: 'beat', ref: `${v.dir}/${v.still + 1}`, ch: c.id });
    } else {
      // roster / recap / end / CTA: animated by design, so they reset the run.
      pushRun();
    }
  }
  pushRun();
}
pushRun();

let maxGap = 0, maxGapRef = '';
let totalEvents = 0, totalBeats = 0;
const perChapter = new Map();
for (const c of chapters) perChapter.set(c.id, { stills: 0, holds: [], gaps: [] });

for (const r of runs) {
  for (let i = 0; i < r.length; i++) {
    totalEvents++;
    if (r[i].kind === 'beat') totalBeats++;
    if (i === 0) continue;
    const gap = r[i].t - r[i - 1].t;
    if (gap > maxGap) { maxGap = gap; maxGapRef = `${r[i - 1].ref} → ${r[i].ref} @ ${fmt(r[i].t)} s`; }
    ok(gap <= MAX_GAP + 1e-6,
      `refresh gap ${fmt(gap)} s > ${MAX_GAP} s (${r[i - 1].ref} → ${r[i].ref} @ ${fmt(r[i].t)} s)`);
  }
}

// per-chapter report (join runs back to the chapter they start in)
for (const c of chapters) {
  for (const v of c.visuals) {
    if (v.kind !== 'still') continue;
    const pc = perChapter.get(c.id);
    pc.stills++;
    pc.holds.push(v.end - v.start);
  }
}
for (const r of runs) {
  for (let i = 1; i < r.length; i++) {
    const gap = r[i].t - r[i - 1].t;
    const ch = r[i].ch && perChapter.get(r[i].ch);
    if (ch) ch.gaps.push(gap);
  }
}

const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

if (fail.length) {
  console.error(`PACING AUDIT FAIL (${fail.length})`);
  for (const f of fail) console.error('  ✗ ' + f);
  process.exit(1);
}

console.log('PACING AUDIT OK');
console.log(`  film ${fmt(T.DUR)} s · chapters ${chapters.length} · stills ${recs.length} · refresh events ${totalEvents} (${totalBeats} beats)`);
console.log(`  max refresh gap ${fmt(maxGap)} s (limit ${MAX_GAP}) · ${maxGapRef}`);
console.log(`  moods ${declaredMoods.join(' · ') || 'none declared'}`);
for (const c of chapters) {
  const pc = perChapter.get(c.id);
  if (!pc.stills) continue;
  console.log(`  ${c.id} ${String(pc.stills).padStart(2)} stills · avg ${fmt(avg(pc.holds))} s · max ${fmt(Math.max(...pc.holds))} s · gap ${fmt(Math.max(0, ...pc.gaps))} s · ${c.mood || '—'}`);
}
if (warn.length) for (const w of warn) console.log('  ! ' + w);
