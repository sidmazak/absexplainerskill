#!/usr/bin/env bun
// reaction-prep.mjs - trim, frame-extract and audio-normalize reaction clips.
//
//   bun studio/tools/reaction-prep.mjs --project studio/projects/<slug>
//   bun studio/tools/reaction-prep.mjs --project . --only rx-id --force
//
// Reads reactions.mjs (CLIPS + REACTIONS). For every clip used by the plan:
//   assets/reactions/<id>/source.mp4 -> frames/f_00001.jpg ... + audio.wav
// and writes meta.json (source duration, frame count, hasAudio, trim window).
//
// The extract is 30 fps, max width 960 (full-frame) / 640 (overlay), never
// upscaled. Audio is mono 44.1 kHz, trimmed to the same window, faded and
// normalized to about -16 LUFS for the VO bus.

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { REACTION, planItems } from '../engine/reactions.mjs';

const args = process.argv.slice(2);
const projectArg = args[args.indexOf('--project') + 1];
const project = resolve(args.includes('--project') ? projectArg : '.');
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const force = args.includes('--force');
const label = project.split(/[\\/]/).pop();

const planPath = join(project, 'reactions.mjs');
if (!existsSync(planPath)) {
  console.error(`[reaction-prep] missing ${planPath}`);
  process.exit(1);
}
const Rmod = await import(`${pathToFileURL(planPath).href}?t=${Date.now()}`);
const plan = Rmod.REACTIONS;
const clips = Rmod.CLIPS || {};
const items = planItems(plan);

function run(cmd, argv) {
  const r = spawnSync(cmd, argv, { encoding: 'utf8' });
  if (r.status !== 0) {
    throw new Error(`${cmd} exited ${r.status}\n${(r.stderr || '').split('\n').slice(-8).join('\n')}`);
  }
  return r;
}

function probe(file) {
  const r = run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', file]);
  const j = JSON.parse(r.stdout);
  const v = j.streams?.find((s) => s.codec_type === 'video');
  const a = j.streams?.find((s) => s.codec_type === 'audio');
  return {
    dur: Number(j.format?.duration || v?.duration || 0),
    width: Number(v?.width || 0),
    height: Number(v?.height || 0),
    hasVideo: !!v,
    hasAudio: !!a,
  };
}

// Vlipsy previews are padded to a 16:9 canvas; a 4:3 or 2.39:1 source arrives
// with pure-black bars baked in. Inside a rounded card those bars read as a
// frame, which LAW 23 bans. Bars cannot be cropped away (the source mark lives
// in them), so the plan must use native 16:9 clips only. reaction-audit's bar
// scan + project QC stills are the gate for that rule.
for (const id of new Set(items.map((r) => r.clip))) {
  if (only && id !== only) continue;
  const entry = items.find((r) => r.clip === id);
  const clip = clips[id];
  if (!clip) { console.error(`[reaction-prep] ${entry.id}: unknown clip "${id}"`); process.exitCode = 1; continue; }
  const dir = join(project, 'assets', 'reactions', id);
  const source = join(project, clip.source || `assets/reactions/${id}/source.mp4`);
  if (!existsSync(source)) {
    console.error(`[reaction-prep] ${id}: missing ${source} (download it first)`);
    process.exitCode = 1;
    continue;
  }

  const dur = Number(entry.dur ?? clip.dur);
  if (!(dur >= REACTION.minDur && dur <= REACTION.maxDur)) {
    console.error(`[reaction-prep] ${id}: dur ${dur}s outside ${REACTION.minDur}-${REACTION.maxDur}s`);
    process.exitCode = 1;
    continue;
  }
  const inPt = Number(clip.in ?? 0);
  const meta = probe(source);
  if (!meta.hasVideo) { console.error(`[reaction-prep] ${id}: source has no video stream`); process.exitCode = 1; continue; }
  if (inPt + dur > meta.dur + 0.05) {
    console.error(`[reaction-prep] ${id}: in ${inPt}s + dur ${dur}s exceeds source ${meta.dur.toFixed(2)}s`);
    process.exitCode = 1;
    continue;
  }

  const cropBottom = Number(clip.cropBottom ?? 0.12);
  const cropTop = Number(clip.cropTop ?? 0);
  const cropLeft = Number(clip.cropLeft ?? 0);
  const cropRight = Number(clip.cropRight ?? 0);
  const metaPath = join(dir, 'meta.json');
  if (!force && existsSync(metaPath)) {
    try {
      const old = JSON.parse(readFileSync(metaPath, 'utf8'));
      const sameCrop = Math.abs(Number(old.cropBottom ?? 0) - cropBottom) < 1e-6
        && Math.abs(Number(old.cropTop ?? 0) - cropTop) < 1e-6
        && Math.abs(Number(old.cropLeft ?? 0) - cropLeft) < 1e-6
        && Math.abs(Number(old.cropRight ?? 0) - cropRight) < 1e-6;
      if (sameCrop && Math.abs(old.in - inPt) < 1e-6 && Math.abs(old.dur - dur) < 1e-6 && old.sourceDur === meta.dur) {
        console.log(`[reaction-prep] ${id}: up to date (${old.frames} frames, ${old.width}x${old.height})`);
        continue;
      }
    } catch { /* rebuild */ }
  }

  const frameDir = join(dir, 'frames');
  rmSync(frameDir, { recursive: true, force: true });
  mkdirSync(frameDir, { recursive: true });

  const mode = entry.mode;
  const maxW = mode === 'full' ? 960 : 640;
  // Crop out baked-in source marks (Vlipsy watermark sits bottom-left). Default
  // removes bottom 12% which clears the mark while keeping framing usable.
  const cropW = Math.max(0.1, 1 - cropLeft - cropRight);
  const cropH = Math.max(0.1, 1 - cropTop - cropBottom);
  const cropX = cropLeft;
  const cropY = cropTop;
  const cropFilter = (cropBottom || cropTop || cropLeft || cropRight)
    ? `crop=iw*${cropW}:ih*${cropH}:iw*${cropX}:ih*${cropY},`
    : '';
  const vf = `${cropFilter}fps=30,scale='min(${maxW},iw)':-2:flags=lanczos`;
  console.log(`[reaction-prep] ${id}: ${meta.width}x${meta.height} -> frames (max ${maxW}w, ${dur}s @ 30fps, crop b=${cropBottom})`);
  run('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-i', source, '-ss', String(inPt), '-t', String(dur),
    '-vf', vf, '-q:v', '3',
    join(frameDir, 'f_%05d.jpg'),
  ]);

  // Middle-frame QC still, for the human/agent watermark + context check.
  run('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-i', source, '-ss', String(inPt + dur / 2), '-frames:v', '1',
    '-vf', `${cropFilter}scale='min(${maxW},iw)':-2:flags=lanczos`,
    join(dir, 'qc.png'),
  ]);

  // Overlay reactions are muted by construction: strip the source audio at
  // prep time so it can never leak into the mix. Only a full-frame entry
  // (dialogue is the point, inside a real VO gap) keeps a dialogue track.
  const usedFull = items.some((r) => r.clip === id && r.mode === 'full');
  let hasAudio = false;
  const audioPath = join(dir, 'audio.wav');
  if (meta.hasAudio && usedFull) {
    run('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y',
      '-i', source, '-ss', String(inPt), '-t', String(dur),
      '-vn', '-ac', '1', '-ar', '44100',
      '-af', `atrim=0:${dur},asetpts=PTS-STARTPTS,` +
        `afade=t=in:st=0:d=0.04,afade=t=out:st=${Math.max(0, dur - 0.06)}:d=0.06,` +
        'loudnorm=I=-16:TP=-1.5:LRA=9',
      audioPath,
    ]);
    hasAudio = true;
  } else {
    rmSync(audioPath, { force: true });
  }

  const frames = readdirSync(frameDir).filter((f) => /^f_\d+\.jpg$/i.test(f)).length;
  const first = readFileSync(join(frameDir, 'f_00001.jpg'));
  // Read the decoded size cheaply via ffprobe on the first frame.
  const fmeta = probe(join(frameDir, 'f_00001.jpg'));
  const out = {
    id,
    source: clip.source || `assets/reactions/${id}/source.mp4`,
    page: clip.page || '',
    title: clip.title || '',
    performer: clip.performer || '',
    lane: clip.lane || 'commentary',
    license: clip.license || '',
    in: inPt,
    dur,
    fps: 30,
    frames,
    width: fmeta.width,
    height: fmeta.height,
    sourceDur: Number(meta.dur.toFixed(3)),
    sourceHasAudio: meta.hasAudio,
    hasAudio,
    muted: !hasAudio,
    cropTop,
    cropRight,
    cropBottom,
    cropLeft,
    firstFrameBytes: first.length,
    preparedAt: new Date().toISOString(),
  };
  writeFileSync(metaPath, JSON.stringify(out, null, 2) + '\n');
  console.log(`[reaction-prep] ${id}: ${frames} frames ${fmeta.width}x${fmeta.height}, audio=${hasAudio}`);
}

console.log(`[reaction-prep] done: ${label}`);
