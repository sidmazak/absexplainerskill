// thumbnail.mjs — the episode thumbnail IS the roster grid.
// Reference grammar (user directive, Dec 2026): pure-white 2×5 grid of the
// collection's item icons — circular photo medallions with thick black rims,
// marker-font labels underneath, NO title, NO logo, NO arrows, NO credits.
// Three variants only: A bare grid · B bordered card · C bold double-rim.
//   bun thumbnail.mjs A|B|C
import { createCanvas } from '@napi-rs/canvas';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FONT } from '../../engine/style.mjs';
import { drawEmblem, ICON_IMAGES } from './art.mjs';
import { ITEMS } from './timings.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'assets', 'thumbnails');
mkdirSync(OUT, { recursive: true });

const W = 1280, H = 720;
const WHITE = '#ffffff';
const BLACK = '#000000';

// ── labels ────────────────────────────────────────────────────────────────
// One or two lines, marker font, shrunk to fit the disc width; never spills.
function drawLabel(ctx, text, cx, topY, maxW, size, lineH = 1.14) {
  ctx.save();
  ctx.fillStyle = BLACK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let fs = size;
  const fits = () => {
    ctx.font = `${fs}px "${FONT.marker}"`;
    return ctx.measureText(text).width <= maxW;
  };
  while (!fits() && fs > 20) fs -= 1;

  let lines = [text];
  if (!fits()) {
    const words = text.split(' ');
    if (words.length > 1) {
      let best = null;
      for (let i = 1; i < words.length; i++) {
        const a = words.slice(0, i).join(' ');
        const b = words.slice(i).join(' ');
        const w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
        if (!best || w < best.w) best = { a, b, w };
      }
      if (best) lines = [best.a, best.b];
    }
  }
  lines.forEach((line, i) => {
    let s = fs;
    ctx.font = `${s}px "${FONT.marker}"`;
    while (ctx.measureText(line).width > maxW && s > 18) {
      s -= 1;
      ctx.font = `${s}px "${FONT.marker}"`;
    }
    ctx.fillText(line, cx, topY + i * fs * lineH);
  });
  ctx.restore();
}

// ── one roster grid on white ──────────────────────────────────────────────
function drawGrid(ctx, {
  D = 198, gap = 42, labelSize = 30, labelGap = 14,
  x0 = (W - (5 * 198 + 4 * 42)) / 2, y0 = null,
  doubleRim = false,
} = {}) {
  const cols = 5, rows = 2;
  const gridW = cols * D + (cols - 1) * gap;
  const labelBlock = labelSize * 2.28; // room for two lines
  const rowH = D + labelGap + labelBlock;
  const rowGap = 30;
  const totalH = rows * rowH + rowGap;
  const gx = x0 ?? (W - gridW) / 2;
  const gy = y0 ?? (H - totalH) / 2;

  for (let i = 0; i < ITEMS.length; i++) {
    const it = ITEMS[i];
    const col = i % cols, row = Math.floor(i / cols);
    const cx = gx + col * (D + gap) + D / 2;
    const cy = gy + row * (rowH + rowGap) + D / 2;

    if (doubleRim) {
      ctx.save();
      ctx.strokeStyle = BLACK;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, D / 2 + 8, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    drawEmblem(ctx, it.key, {
      cx, cy, D,
      fill: it.color,
      ring: BLACK,
    });

    drawLabel(ctx, it.label, cx, cy + D / 2 + labelGap + labelSize * 0.62, D + 12, labelSize);
  }
}

function blank() {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  return { canvas, ctx };
}

// A — bare grid on pure white (the reference's bottom grid, 1:1)
function renderA() {
  const { canvas, ctx } = blank();
  ctx.fillStyle = WHITE; ctx.fillRect(0, 0, W, H);
  drawGrid(ctx, { D: 198, gap: 42, labelSize: 30 });
  writeFileSync(join(OUT, 'thumb_A.png'), canvas.toBuffer('image/png'));
  console.log('thumb_A.png — bare white roster grid');
}

// B — the same grid inside a white card with a black keyline on off-white
function renderB() {
  const { canvas, ctx } = blank();
  ctx.fillStyle = '#F1F1EE'; ctx.fillRect(0, 0, W, H);

  const px = 26, py = 26, pw = W - 52, ph = H - 52;
  ctx.save();
  ctx.fillStyle = WHITE;
  ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 18); ctx.fill();
  ctx.strokeStyle = BLACK;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(px + 2, py + 2, pw - 4, ph - 4, 16); ctx.stroke();
  ctx.restore();

  drawGrid(ctx, { D: 186, gap: 40, labelSize: 28, x0: (W - (5 * 186 + 4 * 40)) / 2 });
  writeFileSync(join(OUT, 'thumb_B.png'), canvas.toBuffer('image/png'));
  console.log('thumb_B.png — bordered roster card');
}

// C — bold: larger medallions, double rim, heavier labels
function renderC() {
  const { canvas, ctx } = blank();
  ctx.fillStyle = WHITE; ctx.fillRect(0, 0, W, H);
  drawGrid(ctx, { D: 204, gap: 38, labelSize: 32, labelGap: 16, doubleRim: true });
  writeFileSync(join(OUT, 'thumb_C.png'), canvas.toBuffer('image/png'));
  console.log('thumb_C.png — bold double-rim roster');
}

const variant = process.argv[2]?.toUpperCase();
const fns = { A: renderA, B: renderB, C: renderC };
if (!fns[variant]) {
  console.error('usage: bun thumbnail.mjs A|B|C');
  process.exit(2);
}
console.log(`icons loaded: ${ICON_IMAGES.size}`);
fns[variant]();
