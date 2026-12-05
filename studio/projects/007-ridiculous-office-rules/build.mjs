// build.mjs â€” 007 build: LAW 14 preview gate â†’ chunk render â†’ concat â†’ mux â†’ publish.
//   bun build.mjs --preview   scene sampler (T.preview windows) â†’ out/preview-30s.mp4
//   bun build.mjs --yes       full render ONLY after the user confirmed the sheet + preview
//   bun build.mjs --no-video  re-publish from the existing out/video-only.mp4
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { createCanvas } from '@napi-rs/canvas';
import { renderChunks, concatParts, muxAndPublish, detectGpuEncode } from '../../engine/buildlib.mjs';
import { ffmpegChunkArgs } from '../../engine/compose.mjs';
import { T } from './timings.mjs';
import { drawFrame } from './world.mjs';
import { buildAudio } from './audio.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SLUG = '007-ridiculous-office-rules';

function ffprobeDuration(path) {
  return new Promise((res, rej) => {
    const p = spawn('ffprobe', ['-v', 'error', '-show_entries', 'format=duration',
      '-of', 'default=noprint_wrappers=1:nokey=1', path]);
    let so = '', se = '';
    p.stdout.on('data', (d) => (so += d));
    p.stderr.on('data', (d) => (se += d));
    p.on('error', rej);
    p.on('close', (c) => (c === 0 ? res(Number(so.trim())) : rej(new Error(se.slice(-400)))));
  });
}

async function sheet() {
  // LAW 14 step 1 â€” dense contact sheet for QC review.
  const OUT = join(HERE, '..', '..', '..', 'public', 'film', SLUG, 'stills');
  mkdirSync(OUT, { recursive: true });
  // LAW 14: overview must cover the WHOLE video startâ†’end, including final scene.
  // Sample every visual midpoint + chapter starts, so no scene is missing.
  const picks = new Map();
  const add = (t, label, kind) => {
    const k = Math.round(Math.min(t, T.DUR - 0.05) * 10) / 10;
    const key = k.toFixed(1);
    if (!picks.has(key)) picks.set(key, { t: k, label, kind });
  };
  for (const c of T.chapters) {
    add(c.start + 0.12, `${c.label} (start)`, c.kind || 'chapter');
    for (const v of c.visuals) {
      const mid = v.start + (v.end - v.start) * 0.5;
      const label = v.kind === 'end' ? 'End card'
        : v.kind === 'series' ? 'Series card'
        : v.kind === 'cta' ? 'Subscribe CTA'
        : v.kind === 'roster' ? `${c.label} roster`
        : (v.note || c.label);
      add(mid, label, v.kind || 'still');
    }
    add(c.end - 0.12, `${c.label} (end)`, c.kind || 'chapter');
  }
  // ensure absolute first and last frames
  add(0.1, 'Opening', 'opening');
  add(T.DUR - 0.1, 'Final frame', 'final');
  const cells = [...picks.values()].sort((a, b) => a.t - b.t);

  const CELL_W = 480, CELL_H = 270, PAD = 12, LAB = 52, COLS = 4;
  const rows = Math.ceil(cells.length / COLS);
  const c = createCanvas(COLS * (CELL_W + PAD) + PAD, rows * (CELL_H + PAD + LAB) + PAD);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);
  const tmp = createCanvas(T.W, T.H);
  const tctx = tmp.getContext('2d');
  cells.forEach((cell, i) => {
    drawFrame(tctx, T.W, T.H, Math.min(cell.t, T.DUR - 0.05));
    const x = PAD + (i % COLS) * (CELL_W + PAD);
    const y = PAD + Math.floor(i / COLS) * (CELL_H + PAD + LAB);
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, CELL_W, CELL_H); ctx.clip();
    ctx.drawImage(tmp, 0, 0, T.W, T.H, x, y, CELL_W, CELL_H);
    ctx.restore();
    ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, CELL_W, CELL_H);
    ctx.fillStyle = '#000';
    ctx.font = 'bold 20px sans-serif';
    const lbl = cell.label.length > 28 ? cell.label.slice(0,27) + 'â€¦' : cell.label;
    ctx.fillText(lbl, x, y + CELL_H + 22);
    ctx.font = '16px sans-serif';
    ctx.fillStyle = '#555';
    ctx.fillText(cell.t.toFixed(1) + 's  ' + cell.kind, x, y + CELL_H + 44);
  });
  const file = join(OUT, 'overview-v3.png');
  writeFileSync(file, c.toBuffer('image/png'));
  console.log(`[sheet] wrote ${file} (${c.width}x${c.height}, ${cells.length} cells)`);
}

async function preview() {
  const wins = T.preview;
  if (!wins?.length) throw new Error('T.preview missing â€” LAW 14 needs sampler windows in timings.mjs');
  const totalS = wins.reduce((s, [a, b]) => s + (b - a), 0);
  const gpu = await detectGpuEncode();
  const qual = gpu ? 'qcGpu' : 'qc';
  const mixWav = join(HERE, 'out', 'mix.wav');
  if (!existsSync(mixWav)) {
    console.log('[preview] out/mix.wav missing â€” building audio first');
    await buildAudio();
  }
  const videoOnly = join(HERE, 'out', 'preview-video.mp4');
  const audioOnly = join(HERE, 'out', 'preview-audio.m4a');
  const pub = join(HERE, 'out', 'preview-30s.mp4');

  console.log(`[preview] ${wins.length} windows â€¢ ${totalS.toFixed(2)}s â€¢ lane=${gpu ? 'GPU/NVENC' : 'CPU/x264'} (${qual})`);
  const canvas = createCanvas(T.W, T.H);
  const ctx = canvas.getContext('2d');
  const ff = spawn('ffmpeg', ffmpegChunkArgs(T.W, T.H, videoOnly, qual), { stdio: ['pipe', 'inherit', 'inherit'] });
  await new Promise((res, rej) => {
    ff.on('error', rej);
    ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`preview video ffmpeg exited ${c}`))));
    (async () => {
      try {
        for (const [a, b] of wins) {
          const f0 = Math.round(a * T.FPS), f1 = Math.round(b * T.FPS);
          for (let f = f0; f < f1; f++) {
            drawFrame(ctx, T.W, T.H, f / T.FPS);
            if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r));
          }
        }
        ff.stdin.end();
      } catch (e) { ff.kill('SIGKILL'); rej(e); }
    })();
  });

  const segs = wins.map(([a, b], i) => `[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS[a${i}]`).join(';');
  const cat = wins.map((_, i) => `[a${i}]`).join('') + `concat=n=${wins.length}:v=0:a=1[aout]`;
  await new Promise((res, rej) => {
    const p = spawn('ffmpeg', ['-y', '-i', mixWav, '-filter_complex', `${segs};${cat}`, '-map', '[aout]', '-c:a', 'aac', '-b:a', '192k', audioOnly], { stdio: ['ignore', 'inherit', 'inherit'] });
    p.on('error', rej);
    p.on('close', (c) => (c === 0 ? res() : rej(new Error(`preview audio ffmpeg exited ${c}`))));
  });
  await new Promise((res, rej) => {
    const p = spawn('ffmpeg', ['-y', '-i', videoOnly, '-i', audioOnly, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', pub], { stdio: ['ignore', 'inherit', 'inherit'] });
    p.on('error', rej);
    p.on('close', (c) => (c === 0 ? res() : rej(new Error(`preview mux ffmpeg exited ${c}`))));
  });
  console.log(`[preview] written â†’ ${pub} (${(await ffprobeDuration(pub)).toFixed(2)}s)`);
}

async function introPreview() {
  // LAW 14 review aid: a continuous 30 s open (hook + first item) for sign-off.
  const seconds = 30;
  const gpu = await detectGpuEncode();
  const qual = gpu ? 'qcGpu' : 'qc';
  const mixWav = join(HERE, 'out', 'mix.wav');
  if (!existsSync(mixWav)) {
    console.log('[intro] out/mix.wav missing — building audio first');
    await buildAudio();
  }
  const videoOnly = join(HERE, 'out', 'intro-video.mp4');
  const audioOnly = join(HERE, 'out', 'intro-audio.m4a');
  const pub = join(HERE, 'out', 'preview-intro-30s.mp4');
  console.log(`[intro] 0–${seconds}s • lane=${gpu ? 'GPU/NVENC' : 'CPU/x264'} (${qual})`);
  const canvas = createCanvas(T.W, T.H);
  const ctx = canvas.getContext('2d');
  const ff = spawn('ffmpeg', ffmpegChunkArgs(T.W, T.H, videoOnly, qual), { stdio: ['pipe', 'inherit', 'inherit'] });
  await new Promise((res, rej) => {
    ff.on('error', rej);
    ff.on('close', (c) => (c === 0 ? res() : rej(new Error(`intro video ffmpeg exited ${c}`))));
    (async () => {
      try {
        const f1 = Math.min(Math.round(seconds * T.FPS), T.FRAMES);
        for (let f = 0; f < f1; f++) {
          drawFrame(ctx, T.W, T.H, f / T.FPS);
          if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r));
        }
        ff.stdin.end();
      } catch (e) { ff.kill('SIGKILL'); rej(e); }
    })();
  });
  await new Promise((res, rej) => {
    const p = spawn('ffmpeg', ['-y', '-i', mixWav, '-t', String(seconds), '-c:a', 'aac', '-b:a', '192k', audioOnly], { stdio: ['ignore', 'inherit', 'inherit'] });
    p.on('error', rej);
    p.on('close', (c) => (c === 0 ? res() : rej(new Error(`intro audio ffmpeg exited ${c}`))));
  });
  await new Promise((res, rej) => {
    const p = spawn('ffmpeg', ['-y', '-i', videoOnly, '-i', audioOnly, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', pub], { stdio: ['ignore', 'inherit', 'inherit'] });
    p.on('error', rej);
    p.on('close', (c) => (c === 0 ? res() : rej(new Error(`intro mux ffmpeg exited ${c}`))));
  });
  console.log(`[intro] written → ${pub} (${(await ffprobeDuration(pub)).toFixed(2)}s)`);
}

async function main() {
  if (process.argv.includes('--sheet')) { await sheet(); return; }
  if (process.argv.includes('--preview')) { await preview(); return; }
  if (process.argv.includes('--intro')) { await introPreview(); return; }

  const noVideo = process.argv.includes('--no-video');
  if (!noVideo) {
    // LAW 14 preview gate
    if (!process.argv.includes('--yes') && process.env.FILM_CONFIRM !== '1') {
      console.error('LAW 14 preview gate: show the scene sheet + 30 s preview (`bun build.mjs --preview`),\n' +
        'get explicit user confirmation, then re-run as `bun build.mjs --yes`.');
      process.exit(2);
    }
    await renderChunks(drawFrame, T, { slug: SLUG });
    await concatParts(SLUG);
  } else {
    const vo = join(HERE, 'out', 'video-only.mp4');
    if (!existsSync(vo)) throw new Error(`--no-video: ${vo} missing â€” run a full build first`);
    console.log('reusing existing out/video-only.mp4');
  }
  const { out: mixWav } = await buildAudio();
  const pub = await muxAndPublish(SLUG, { mixWav, frames: T.FRAMES, dur: T.DUR, fps: T.FPS });
  console.log(`published â†’ ${pub}`);
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });

