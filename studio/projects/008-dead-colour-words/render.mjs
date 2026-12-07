// render.mjs â€” 007 CLI (flat format, no camera rail).
//   bun render.mjs still <t>           â†’ frames/still_<t>.png
//   bun render.mjs stills t1,t2,...    â†’ one PNG per time
//   bun render.mjs chunk <start> <end> â†’ out/part_<start>.mp4
//   [--scale S] renders at 1/S linear size (QC only; master is always 1).
import { createCanvas } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ffmpegChunkArgs } from '../../engine/compose.mjs';
import { T } from './timings.mjs';
import { drawFrame } from './world.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));

function stillAt(t, scale = 1) {
  const W = Math.round(T.W / scale), H = Math.round(T.H / scale);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  drawFrame(ctx, W, H, t);
  const p = join(HERE, 'frames', `still_${t.toFixed(3).replace('.', '_')}.png`);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, canvas.toBuffer('image/png'));
  console.log(`wrote ${p}`);
}

async function chunk(start, end, scale = 1) {
  const W = Math.round(T.W / scale), H = Math.round(T.H / scale);
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  const outPath = join(HERE, 'out', `part_${String(start).padStart(4, '0')}.mp4`);
  mkdirSync(dirname(outPath), { recursive: true });
  const ff = spawn('ffmpeg', ffmpegChunkArgs(W, H, outPath, 'master'), { stdio: ['pipe', 'inherit', 'inherit'] });
  await new Promise((res, rej) => {
    ff.on('error', rej);
    ff.on('close', (code) => (code === 0 ? res() : rej(new Error(`chunk exited ${code}`))));
    (async () => {
      try {
        for (let f = start; f < end; f++) {
          drawFrame(ctx, W, H, f / T.FPS);
          if (!ff.stdin.write(canvas.data())) await new Promise((r) => ff.stdin.once('drain', r));
        }
        ff.stdin.end();
      } catch (e) { ff.kill('SIGKILL'); rej(e); }
    })();
  });
  console.log(`chunk [${start}, ${end}) â†’ ${outPath}`);
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  // --scale N anywhere after the command
  let scale = 1;
  const si = rest.indexOf('--scale');
  if (si >= 0 && rest[si + 1]) { scale = Number(rest[si + 1]) || 1; }

  if (cmd === 'still' && rest[0] !== undefined) {
    stillAt(parseFloat(rest[0]), scale);
  } else if (cmd === 'stills' && rest[0]) {
    // rest[0] may be like "2,300.5,550"
    for (const t of rest[0].split(',').map(Number)) stillAt(t, scale);
  } else if (cmd === 'chunk' && rest.length >= 2) {
    const [s, e] = rest.map(Number);
    await chunk(s, e, scale);
  } else {
    console.error('usage: bun render.mjs still <t> | stills t1,t2 | chunk <start> <end> [--scale S]');
    process.exit(2);
  }
}

main().catch((e) => { console.error(e.message || e); process.exit(1); });

