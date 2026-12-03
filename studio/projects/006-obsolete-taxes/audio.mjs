// audio.mjs — episode 006 sound mix: VO + SFX + classical music bed.
//   bun audio.mjs → out/mix.wav  (LAW 2: duration = VO; MUSIC LAW bed present from second 0)
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { existsSync, copyFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { mixVoWithBus } from '../../engine/sfx.mjs';
import { sfxEvents, musicBed } from './sfx-plan.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));

// USER DIRECTIVE (redo pass): narration playback speed between 1.50 and 1.60
// (prefer ~1.51; hard max 1.70). A tempo-preserve resampler (atempo) is applied
// so pitch stays natural. Beds/busses are re-derived from the sped-up VO (LAW 2).
const SPEED = 1.51;

export async function buildAudio() {
  const voPath = join(HERE, 'assets', 'vo.m4a');
  if (!existsSync(voPath)) throw new Error('assets/vo.m4a missing — drop the narration in first (LAW 2: duration = VO)');
  const spedPath = join(HERE, 'out', 'vo_speed.m4a');
  execFileSync('ffmpeg', ['-hide_banner', '-nostats', '-y', '-i', voPath, '-af', `atempo=${SPEED}`, '-c:a', 'aac', spedPath]);
  const music = musicBed(); // trimTo = T.DUR (full-film bed length) — bus must cover the film or -shortest trims the master
  const out = join(HERE, 'out', 'mix.wav');
  const res = await mixVoWithBus(spedPath, sfxEvents(), { music, out, tail: 0.05, masterTrim: -1.0 });
  // LOYALTY/DoD loudness: normalize the final master bus to ≈ -14.5 LUFS integrated / -1.0 dBTP true peak.
  // The VO bus limiter preserves the VO's own loudness; the canon mix target is -14.5 LUFS (DoD anchor).
  // Two-pass loudnorm: a single pass can undershoot by ~1 LU on a long essay.
  // Measure the real bus, then apply a linear correction to the target.
  const normPath = join(HERE, 'out', 'mix-norm.wav');
  const probe = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', out,
    '-af', 'loudnorm=I=-14.5:TP=-1.0:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' });
  const m = (probe.stderr || '').match(/\{[^{}]*"input_i"[^{}]*\}/g);
  let filter = 'loudnorm=I=-14.5:TP=-1.0';
  if (m?.length) {
    const j = JSON.parse(m[m.length - 1]);
    filter = `loudnorm=I=-14.5:TP=-1.0:LRA=11:measured_I=${j.input_i}:measured_LRA=${j.input_lra}:measured_TP=${j.input_tp}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
    console.log(`[mix] measured ${j.input_i} LUFS / ${j.input_tp} dBTP → linear normalize`);
  } else {
    console.warn('[mix] loudnorm probe failed — falling back to single pass');
  }
  execFileSync('ffmpeg', ['-hide_banner', '-nostats', '-y', '-i', out,
    '-af', filter, '-c:a', 'pcm_f32le', normPath]);
  copyFileSync(normPath, out);
  console.log(`[mix] loudnorm → I≈-14.5 LUFS / TP=-1.0 dBTP applied to ${out}`);
  return res;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildAudio();
}
