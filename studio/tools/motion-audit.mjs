// studio/tools/motion-audit.mjs — LAW 22 numeric gate for image motion.
//
//   bun studio/tools/motion-audit.mjs --project studio/projects/<slug>
//
// Verifies, without rendering:
//   • every still has a planned preset and a feel line
//   • scale never exceeds 1.0 (contain-fit = the complete image is visible)
//   • drift/slide never leaves the letterbox slack (never crops the subject)
//   • every image is fully revealed (clip open, focus sharp) within 0.9 s
//   • the image still holds at the cut (no premature fade)
//   • adjacent stills overlap in the narration gap (no black dip)
//   • signature density and anti-repeat rules hold
//
// Prints MOTION AUDIT OK / FAIL. Exit 1 on any violation.

import { pathToFileURL } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildStillTimeline, shotState, PRESETS } from '../engine/motion.mjs';

const args = process.argv.slice(2);
const pi = args.indexOf('--project');
if (pi < 0 || !args[pi + 1]) {
  console.error('usage: bun studio/tools/motion-audit.mjs --project studio/projects/<slug>');
  process.exit(2);
}
const dir = resolve(args[pi + 1]);
const fail = [];
const warn = [];
const ok = (cond, msg) => { if (!cond) fail.push(msg); };

const timingsPath = join(dir, 'timings.mjs');
if (!existsSync(timingsPath)) {
  console.error(`no timings.mjs in ${dir}`);
  process.exit(2);
}
const { T } = await import(pathToFileURL(timingsPath).href);
const W = T.W || 1920;
const H = T.H || 1080;
const BAND = T.bandH ?? 203;
const STAGE_W = W;
const STAGE_H = H - BAND;
const MAX_W = Math.round(0.92 * STAGE_W);

// manifest may be absent in a template; fall back to 16:9 geometry.
let manifest = [];
const mf = join(dir, 'assets', 'stills', 'manifest.json');
if (existsSync(mf)) {
  const data = JSON.parse(readFileSync(mf, 'utf8'));
  manifest = data.manifest || data || [];
}
function aspectFor(rec) {
  const hit = manifest.find((m) => m.chapter === rec.v.dir && Number(m.index) === rec.v.still + 1);
  if (hit && hit.width && hit.height) return hit.width / hit.height;
  return 16 / 9;
}

const recs = buildStillTimeline(T.chapters);
ok(recs.length > 0, 'no stills found in the clock');
const counts = {};
for (const r of recs) counts[r.plan.preset] = (counts[r.plan.preset] || 0) + 1;

let signatures = 0;
for (let i = 0; i < recs.length; i++) {
  const r = recs[i];
  const { v, plan } = r;
  ok(!!PRESETS[plan.preset], `${v.dir}/${v.still + 1}: unknown preset ${plan.preset}`);
  ok(!!plan.feel, `${v.dir}/${v.still + 1}: missing feel line`);
  if (plan.signature) signatures++;

  const aspect = aspectFor(r);
  let bh = STAGE_H;
  let bw = STAGE_H * aspect;
  if (bw > MAX_W) { bw = MAX_W; bh = MAX_W / aspect; }
  const slackX = Math.max(0, (STAGE_W - bw) / 2);
  const slackY = Math.max(0, (STAGE_H - bh) / 2);
  const win = {
    start: v.start, end: v.end, drawStart: r.drawStart, drawEnd: r.drawEnd,
    slackX, slackY, alphaIn: r.alphaIn, outDur: r.outDur, holdOut: r.holdOut,
  };

  // sample the whole live window at 30 Hz
  const t0 = Math.max(r.drawStart, v.start);
  const t1 = Math.min(r.drawEnd, v.end + 0.001);
  let maxScale = 0;
  let maxDx = 0, maxDy = 0;
  for (let t = t0; t <= t1 + 1e-6; t += 1 / 30) {
    const s = shotState(plan, t, win);
    maxScale = Math.max(maxScale, s.scale);
    maxDx = Math.max(maxDx, Math.abs(s.dx));
    maxDy = Math.max(maxDy, Math.abs(s.dy));
    ok(s.alpha >= -1e-6 && s.alpha <= 1 + 1e-6, `${v.dir}/${v.still + 1}: alpha out of range at ${t.toFixed(2)}`);
  }
  ok(maxScale <= 1.0001, `${v.dir}/${v.still + 1}: scale ${maxScale.toFixed(3)} > 1.0 (crops the plate)`);
  ok(maxDx <= slackX + 0.01, `${v.dir}/${v.still + 1}: dx ${maxDx.toFixed(1)} > slack ${slackX.toFixed(1)}`);
  ok(maxDy <= slackY + 0.01, `${v.dir}/${v.still + 1}: dy ${maxDy.toFixed(1)} > slack ${slackY.toFixed(1)}`);

  // first frame after the cut must be opaque (no black frame anywhere)
  const first = shotState(plan, t0, win);
  ok(first.alpha >= 0.98, `${v.dir}/${v.still + 1}: first frame alpha ${first.alpha.toFixed(2)} (black frame)`);

  // full reveal + held image at the cut
  const checkT = Math.min(v.start + 0.9, (v.start + v.end) / 2);
  const full = shotState(plan, checkT, win);
  ok(full.alpha >= 0.98, `${v.dir}/${v.still + 1}: not fully opaque 0.9 s in (${full.alpha.toFixed(2)})`);
  ok(full.clip.type === 'none' || full.clip.p >= 0.999, `${v.dir}/${v.still + 1}: reveal not open 0.9 s in`);
  ok(full.sharp >= 0.99, `${v.dir}/${v.still + 1}: focus not resolved 0.9 s in`);
  const atCut = shotState(plan, (() => {
    const nx = recs[recs.indexOf(r) + 1];
    const tight = nx && nx.chapter === r.chapter && nx.v.start - v.end <= 0.5;
    return tight ? nx.v.start - 0.17 : v.end - 0.05;
  })(), win);
  ok(atCut.alpha >= 0.9, `${v.dir}/${v.still + 1}: faded out before the cut (${atCut.alpha.toFixed(2)})`);
}

// no-black coverage + anti-repeat
// Hard-cut grammar: the outgoing plate holds at full opacity to the exact cut
// and the incoming plate starts on that same frame. Coverage must be
// contiguous (no uncovered interval), and the outgoing must not dim first.
let transitions = 0;
for (let i = 1; i < recs.length; i++) {
  const a = recs[i - 1], b = recs[i];
  if (a.chapter !== b.chapter) continue;
  const gap = b.v.start - a.v.end;
  if (gap <= 0.5) {
    ok(b.drawStart <= a.drawEnd + 1e-6, `${a.v.dir}/${a.v.still + 1} → ${b.v.dir}/${b.v.still + 1}: uncovered interval (black dip)`);
    const lastFrame = shotState(a.plan, b.v.start - 1 / 30, {
      start: a.v.start, end: a.v.end, drawStart: a.drawStart, drawEnd: a.drawEnd,
      alphaIn: a.alphaIn, outDur: a.outDur, holdOut: a.holdOut,
    });
    ok(lastFrame.alpha >= 0.98, `${a.v.dir}/${a.v.still + 1}: dims to ${lastFrame.alpha.toFixed(2)} before the cut`);
    transitions++;
  }
  ok(a.plan.preset !== b.plan.preset, `adjacent shots share the preset ${a.plan.preset}`);
}
ok(transitions >= 1, 'no intra-chapter transitions found (unexpected)');

const density = signatures / recs.length;
ok(density <= 0.35, `signature density ${(density * 100).toFixed(0)}% > 35% (too many hero reveals)`);
ok(density >= 0.08, `signature density ${(density * 100).toFixed(0)}% < 8% (no designed reveals)`);

if (fail.length) {
  console.error(`MOTION AUDIT FAIL (${fail.length})`);
  for (const f of fail) console.error('  ✗ ' + f);
  process.exit(1);
}

console.log('MOTION AUDIT OK');
console.log(`  stills ${recs.length} · planned ${recs.length} · transitions ${transitions}`);
console.log(`  presets ${Object.entries(counts).map(([k, n]) => `${k}:${n}`).join(' · ')}`);
console.log(`  signatures ${signatures}/${recs.length} (${(density * 100).toFixed(0)}%)`);
if (warn.length) for (const w of warn) console.log('  ! ' + w);
