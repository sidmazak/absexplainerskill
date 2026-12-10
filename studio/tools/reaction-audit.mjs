#!/usr/bin/env bun
// reaction-audit.mjs - LAW 23 numeric gate.
//
//   bun studio/tools/reaction-audit.mjs --project studio/projects/<slug>
//   bun studio/tools/reaction-audit.mjs --project . --json
//
// Prints REACTION AUDIT OK or fails with the full list. Run before --sheet,
// --preview and every full render.

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  REACTION,
  validateReactions,
} from '../engine/reactions.mjs';

const args = process.argv.slice(2);
const projectArg = args[args.indexOf('--project') + 1];
const asJson = args.includes('--json');
const project = resolve(args.includes('--project') ? projectArg : '.');
const label = project.split(/[\\/]/).pop();

function fail(msg) {
  console.error(`[reaction-audit] ${msg}`);
  process.exit(1);
}

const timingsPath = join(project, 'timings.mjs');
const planPath = join(project, 'reactions.mjs');
if (!existsSync(timingsPath)) fail(`missing ${timingsPath}`);
if (!existsSync(planPath)) fail(`missing ${planPath} - a project with reactions ships reactions.mjs (studio/REACTIONS.md)`);

const Tmod = await import(`${pathToFileURL(timingsPath).href}?t=${Date.now()}`);
const Rmod = await import(`${pathToFileURL(planPath).href}?t=${Date.now()}`);
const T = Tmod.T || Tmod.default?.T || Tmod;
const plan = Rmod.REACTIONS;
const clips = Rmod.CLIPS || {};
const reactions = T.reactions || [];

const errors = [];
const warnings = [];

if (!reactions.length) {
  // Zero reactions is valid (documented skip), but only if the plan says so.
  const skipped = plan?.skip === true || plan?.plan?.length === 0;
  if (!skipped) errors.push('timings.mjs has no T.reactions - regenerate _gen_timings.mjs');
}

// Clock consistency: durations, gaps, resolved windows.
for (const r of reactions) {
  const span = Number((r.end - r.start).toFixed(3));
  if (Math.abs(span - Number(r.dur)) > 0.02) {
    errors.push(`${r.id}: resolved span ${span}s != planned dur ${r.dur}s`);
  }
  if (r.mode === 'full') {
    const g = (T.reactionGaps || []).find((x) => x.id === r.id);
    if (!g) errors.push(`${r.id}: full-frame has no T.reactionGaps entry`);
    else {
      if (Math.abs(g.start - r.start) > 0.02 || Math.abs(g.end - r.end) > 0.02) {
        errors.push(`${r.id}: gap window ${g.start}-${g.end} != reaction ${r.start}-${r.end}`);
      }
      if (!(g.insert >= 0)) errors.push(`${r.id}: negative VO insert`);
    }
  } else if ((r.anchor?.edge || 'end') === 'start' && (r.offset ?? 0) < 0) {
    errors.push(`${r.id}: negative offset`);
  }
}

const v = validateReactions({ reactions, clips, segments: T.segments || [], gaps: T.reactionGaps || [], T });
errors.push(...v.errors);
warnings.push(...v.warnings);

// Files: frames, meta, source, full-frame audio.
for (const r of reactions) {
  const dir = join(project, 'assets', 'reactions', r.clip);
  const framesDir = join(dir, 'frames');
  if (!existsSync(dir)) { errors.push(`${r.id}: missing ${dir}`); continue; }
  if (!existsSync(join(dir, 'source.mp4'))) errors.push(`${r.id}: missing source.mp4`);
  if (!existsSync(join(dir, 'meta.json'))) errors.push(`${r.id}: missing meta.json (run reaction-prep)`);
  if (!existsSync(framesDir)) errors.push(`${r.id}: missing frames/ (run reaction-prep)`);
  else {
    const n = readdirSync(framesDir).filter((f) => /^f_\d+\.(jpg|png)$/i.test(f)).length;
    if (!n) errors.push(`${r.id}: frames/ is empty`);
    const need = Math.ceil(Number(r.dur) * (Number(clips[r.clip]?.fps) || 30)) - 1;
    if (n < need) errors.push(`${r.id}: ${n} frames, need >=${need} for ${r.dur}s @ ${clips[r.clip]?.fps || 30}fps`);
  }
  if (r.mode === 'full' && !existsSync(join(dir, 'audio.wav'))) {
    errors.push(`${r.id}: full-frame clip has no audio.wav`);
  }
  const metaPath = join(dir, 'meta.json');
  if (existsSync(metaPath)) {
    try {
      const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
      const srcDur = Number(meta.sourceDur);
      const inPt = Number(clips[r.clip]?.in ?? meta.in ?? 0);
      if (Number.isFinite(srcDur) && Number.isFinite(inPt) && inPt + Number(r.dur) > srcDur + 0.05) {
        errors.push(`${r.id}: in ${inPt}s + dur ${r.dur}s exceeds source ${srcDur}s`);
      }
      if (r.mode === 'full' && meta.hasAudio === false) errors.push(`${r.id}: meta says source has no audio`);
    } catch (e) {
      errors.push(`${r.id}: meta.json unreadable (${e.message})`);
    }
  }
}

// Credits: one row per distinct clip source.
const creditsPath = join(project, 'assets', 'assets-credits.csv');
if (!existsSync(creditsPath)) {
  errors.push('missing assets/assets-credits.csv');
} else {
  const csv = readFileSync(creditsPath, 'utf8');
  for (const id of new Set(reactions.map((r) => r.clip))) {
    if (!csv.includes(`assets/reactions/${id}/source.mp4`)) {
      errors.push(`clip ${id}: no credits-CSV row for assets/reactions/${id}/source.mp4`);
    }
  }
}

// Visual containment: reactions live on stills or the opener roster.
// Never on recap, end card or CTA (film furniture / closure).
function visualAt(t) {
  for (const c of T.chapters || []) {
    if (t < c.start - 1e-6 || t >= c.end - 1e-6) continue;
    let hit = c.visuals?.[0];
    for (const x of c.visuals || []) if (x.start <= t + 1e-6) hit = x;
    return { chapter: c, visual: hit };
  }
  return null;
}
for (const r of reactions) {
  const a = visualAt(r.start);
  const b = visualAt(r.end - 1e-3);
  for (const [when, hit] of [['start', a], ['end', b]]) {
    if (!hit) errors.push(`${r.id}: ${when} ${when === 'start' ? r.start : r.end}s is outside the film`);
    else {
      const k = hit.visual?.kind;
      const ok = k === 'still' || (k === 'roster' && hit.chapter?.kind === 'intro' && r.start < 10);
      if (!ok) errors.push(`${r.id}: ${when} sits on a "${k}" visual (allowed: still, or intro roster for opener hook)`);
    }
  }
}

// No duplicate clip use, no duplicate ids.
const ids = reactions.map((r) => r.id);
for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) errors.push(`duplicate reaction id ${id}`);
const used = reactions.map((r) => r.clip);
for (const id of new Set(used)) if (used.filter((x) => x === id).length > 1) errors.push(`clip ${id} used twice`);

// Report.
const rows = reactions.slice().sort((a, b) => a.start - b.start).map((r) => ({
  id: r.id,
  mode: r.mode,
  clip: r.clip,
  start: Number(r.start.toFixed(2)),
  end: Number(r.end.toFixed(2)),
  dur: Number((r.end - r.start).toFixed(2)),
  side: r.mode === 'overlay' ? (r.side || 'right') + '/' + (r.lane || 'high') : '-',
  why: r.why || '',
}));

if (asJson) {
  console.log(JSON.stringify({ project: label, ok: errors.length === 0, reactions: rows, warnings, errors }, null, 2));
} else {
  console.log(`\n[reaction-audit] ${label}`);
  console.log(`  film ${Number(T.DUR).toFixed(2)}s | ${reactions.length} reactions | ` +
    `${reactions.filter((r) => r.mode === 'full').length} full-frame | ` +
    `${reactions.filter((r) => r.mode === 'overlay').length} overlay | ` +
    `max ${REACTION.maxDur.toFixed(1)}s\n`);
  for (const r of rows) {
    console.log(`  ${r.start.toFixed(2).padStart(7)}-${r.end.toFixed(2).padEnd(7)} ${r.dur.toFixed(2)}s  ${r.mode.padEnd(7)} ${r.side.padEnd(11)} ${r.clip}`);
    if (r.why) console.log(`         ${r.why}`);
  }
  console.log('');
  for (const w of warnings) console.log(`  WARN  ${w}`);
  for (const e of errors) console.error(`  FAIL  ${e}`);
}

if (errors.length) {
  console.error(`\nREACTION AUDIT FAILED (${errors.length} error${errors.length === 1 ? '' : 's'})`);
  process.exit(1);
}
console.log(`REACTION AUDIT OK${warnings.length ? ` (${warnings.length} warning${warnings.length === 1 ? '' : 's'})` : ''}`);
