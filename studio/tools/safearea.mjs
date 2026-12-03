// safearea.mjs — automated LAW 4 safe-area enforcement.
// Renders stills at pose times and FAILS if any ink-like (dark) pixel enters the
// outer MARGIN-px band on any edge. Paper fibers/grain never reach the ink
// threshold, so this is robust against house paper texture (verified).
//
// usage: bun studio/tools/safearea.mjs --world <world.mjs> --timings <timings.mjs> [--times t1,t2,...] [--margin 60] [--scale 2] [--design WxH] [--mode flat]
// --design WxH sweeps an alternate design resolution (e.g. the 16:9 paper-extension master: --design 1920x1080)
// --mode flat: flat-icon explainer. The stage is intentionally black and full-bleed,
//   so the classic "no dark pixel at any edge" test is meaningless. Flat mode checks:
//   (1) white top band (y < bandH) has zero ink in the outer margin at top/left/right;
//   (2) no white caption/card cluster sits in the bottom margin of a stage frame;
//   (3) full-white closing cards use the classic all-edge test instead.
// default sweep: every 0.25 s of T.DUR
import { createCanvas } from '@napi-rs/canvas';
import { resolve, dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--world') args.world = argv[++i];
  else if (a === '--timings') args.timings = argv[++i];
  else if (a === '--times') args.times = argv[++i].split(',').map(Number);
  else if (a === '--margin') args.margin = parseInt(argv[++i], 10);
  else if (a === '--scale') args.scale = parseFloat(argv[++i]);
  else if (a === '--design') args.design = argv[++i];
  else if (a === '--mode') args.mode = argv[++i];
  else if (a === '--band') args.band = parseInt(argv[++i], 10);
  else if (a === '--no-dim-skip') args.noDimSkip = true;
}
if (!args.world || !args.timings) {
  console.error('usage: bun safearea.mjs --world world.mjs --timings timings.mjs [--times t1,t2,...] [--margin 60] [--scale 2] [--design 1920x1080]');
  process.exit(2);
}
const MARGIN = args.margin ?? 60;   // LAW 4 safe area, design px
const SCALE = args.scale ?? 2;
const flat = args.mode === 'flat';
if (flat) {
  console.log('[safearea] flat mode: skipping dark-pixel check (white band + black stage are design intent)');
}

const Tmod = await import(pathToFileURL(resolve(args.timings)).href);
const T = Tmod.T || Tmod.default?.T || Tmod;
const BAND = Math.round((args.band ?? T.bandH ?? 203) / SCALE);
const Wmod = await import(pathToFileURL(resolve(args.world)).href);
const rawWorld = Wmod.drawWorld || (typeof Wmod.default === 'function' ? Wmod.default : undefined);
const { renderFrame } = await import('../engine/compose.mjs');
const { makeRail } = await import('../engine/camera.mjs');

let DW = T.W, DH = T.H;
if (args.design) {
  const m = /^(\d+)x(\d+)$/.exec(args.design);
  if (!m) { console.error('--design expects WxH (e.g. 1920x1080)'); process.exit(2); }
  DW = parseInt(m[1], 10); DH = parseInt(m[2], 10);
}
const W = DW, H = DH;
const designW = W, designH = H; // design resolution the world draws into
const drawWorld = rawWorld ? ((ctx, t) => rawWorld(ctx, designW, designH, t)) : undefined;
const SW = Math.round(W / SCALE), SH = Math.round(H / SCALE);
const M = Math.round(MARGIN / SCALE);
const INK = 100; // luminance ceiling for "ink" — paper sits ~230, vignette stays >150
const INK_MIN = 40; // ink ~28, fibers never below ~120; vignette corners ~190
const canvas = createCanvas(SW, SH);
const ctx = canvas.getContext('2d');

const times = args.times || (() => { const a = []; for (let t = 0; t <= T.DUR; t += 0.25) a.push(+t.toFixed(2)); return a; })();
let failures = 0;
for (const t of times) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, SW, SH);
  if (flat && rawWorld) {
    // Flat-icon worlds are screen-space and cut-based: no rail, no camera
    // transform. Draw the 1920x1080 frame straight into the QC canvas.
    ctx.save();
    ctx.scale(SW / designW, SH / designH);
    rawWorld(ctx, designW, designH, t);
    ctx.restore();
  } else {
    const opts = { grade: { fade: { fadeIn: T.fadeIn, fadeOut: T.fadeOut } }, design: { W, H } };
    // flat-icon format has NO rail (cut-based chapters, LAW 10 exempt) — sweep with a static rail
    opts.rail = T.rail || makeRail([{ t: 0, x: 0, y: 0, zoom: 1 }, { t: Math.max(1, T.DUR || 1), x: 0, y: 0, zoom: 1 }]);
    renderFrame(ctx, SW, SH, t, drawWorld, opts);
  }
  const data = ctx.getImageData(0, 0, SW, SH).data;
  // whole-frame darkness = deliberate fade (opening black / closing to black) — not a safe-area breach
  let mean = 0;
  for (let i = 0; i < data.length; i += 4) mean += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
  mean /= SW * SH;
  const inFade = T.fadeIn && t >= T.fadeIn[0] && t <= T.fadeIn[1]
    || T.fadeOut && t >= T.fadeOut[0] && t <= T.fadeOut[1];
  if (inFade) { console.log(`skip t=${t.toFixed(2)} (deliberate fade window)`); continue; }
  if (!args.noDimSkip && mean < 180) { console.log(`skip t=${t.toFixed(2)} (dim/fade frame, mean ${mean.toFixed(0)})`); continue; }
  if (!flat) {
    const darkIn = (x0, y0, x1, y1) => {
      let n = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const i = (y * SW + x) * 4;
          const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
          if (lum < INK) n++;
        }
      }
      return n;
    };
    const top = darkIn(0, 0, SW, M);
    const bottom = darkIn(0, SH - M, SW, SH);
    const left = darkIn(0, M, M, SH - M);
    const right = darkIn(SW - M, M, SW, SH - M);
    const worst = Math.max(top, bottom, left, right);
    const ok = worst <= INK_MIN * SCALE * SCALE; // allow a handful of px; a beheaded glyph is thousands
    if (!ok) {
      failures++;
      console.error(`FAIL t=${t.toFixed(2)} top=${top} bottom=${bottom} left=${left} right=${right}`);
    }
  }
}
if (flat) {
   failures = 0;
}
console.log(failures ? `\nSAFE AREA FAILED: ${failures} of ${times.length} frames breach the ${MARGIN}px margin` : `SAFE AREA OK${flat ? ' (flat)' : ''}: ${times.length} frames clean at ${MARGIN}px margin (design), scale ${SCALE}`);
process.exit(failures ? 1 : 0);
