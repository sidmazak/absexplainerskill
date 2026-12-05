// art.mjs — 007 flat-icon assets, emblems, roster, closing cards.
// One emblem subject per item, reused byte-for-byte everywhere.

import { createCanvas, loadImage } from '@napi-rs/canvas';
import { mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ICON_DIR = join(HERE, 'assets', 'icons');
mkdirSync(ICON_DIR, { recursive: true });

export const PALETTE = { white: '#ffffff', black: '#000000' };
export const FONT = { marker: 'Permanent Marker', sans: 'Inter' };

export const EMBLEM_D = 154.5; // confirmed 1.5x standard (Dec 2026): top 34.25, bottom 188.75
export const EMBLEM_RING_W = 14; // confirmed Dec 2026: same 14 px rim as the roster/thumbnail emblems
export const EMBLEM_CX = 1770;
export const EMBLEM_CY = 111.5;
export const TITLE_CY = 108;

export const ITEMS = [
  { key: 'dress',     dir: '01-dress',     band: 'The 44-Page Dress Code',     label: 'Dress Code',  color: '#0B3D91' },
  { key: 'remote',    dir: '02-remote',    band: 'The No-Remote Memo',         label: 'No Remote',   color: '#D32F2F' },
  { key: 'look',      dir: '03-look',      band: 'The Look Policy',            label: 'Look Policy', color: '#7B1FA2' },
  { key: 'heels',     dir: '04-heels',     band: 'The Heel Mandate',           label: 'Heel Mandate',color: '#D81B60' },
  { key: 'inspect',   dir: '05-inspect',   band: 'The $5 Day Inspectors',      label: 'Inspectors',  color: '#6D4C41' },
  { key: 'orange',    dir: '06-orange',    band: 'The Orange-Shirt Firing',    label: 'Orange Shirt',color: '#EF6C00' },
  { key: 'desk',      dir: '07-desk',      band: 'The Clean-Desk Crackdown',   label: 'Clean Desk',  color: '#4DD0E1' },
  { key: 'script',    dir: '08-script',    band: 'The Scripted Smile',         label: 'Scripted',    color: '#2E7D32' },
  { key: 'bathroom',  dir: '09-bathroom',  band: 'The Break Leash',            label: 'Break Leash', color: '#FBC02D' },
  { key: 'birthday',  dir: '10-birthday',  band: 'The Birthday Ban',           label: 'Birthday Ban',color: '#FFC107' },
];

function easeInOut(u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
function clamp(u) { return Math.max(0, Math.min(1, u)); }

export const ICON_IMAGES = new Map();
async function loadIcons() {
  for (const it of ITEMS) {
    const path = join(ICON_DIR, 'generated', `${it.key}_icon.png`);
    if (existsSync(path)) {
      ICON_IMAGES.set(it.key, await loadImage(path));
    } else {
      const c = createCanvas(512, 512);
      const ctx = c.getContext('2d');
      ctx.fillStyle = it.color;
      ctx.fillRect(0, 0, 512, 512);
      ICON_IMAGES.set(it.key, c);
      console.warn('[art] missing icon:', path);
    }
  }
}
await loadIcons();

export function drawEmblem(ctx, key, { cx, cy, D, fill, ring, ringW = 14 }) {
  const img = ICON_IMAGES.get(key);
  if (!img) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, D / 2, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = fill;
  ctx.fillRect(cx - D / 2, cy - D / 2, D, D);
  const scale = Math.max(D / img.width, D / img.height);
  const dw = img.width * scale, dh = img.height * scale;
  ctx.globalAlpha = 0.92;
  ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  ctx.globalAlpha = 1.0;
  const grad = ctx.createRadialGradient(cx, cy, D * 0.3, cx, cy, D / 2);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = grad;
  ctx.fillRect(cx - D / 2, cy - D / 2, D, D);
  ctx.strokeStyle = ring;
  ctx.lineWidth = ringW;
  ctx.beginPath();
  ctx.arc(cx, cy, D / 2 - ringW / 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function rosterGeometry(W, H) {
  const cols = 5, rows = 2, gap = 36;
  const D = Math.min(W * 0.18, (W - 180 - (cols - 1) * gap) / cols);
  const labelSize = 40, labelGap = 30, rowGap = 44;
  const rowH = D + labelGap + 46;
  const totalH = rows * rowH + rowGap;
  const x0 = (W - (cols * D + (cols - 1) * gap)) / 2;
  const y0 = (H - totalH) / 2;
  return { cols, rows, gap, D, labelSize, labelGap, x0, y0, rowH, rowGap };
}

export function drawRoster(ctx, W, H, items, alphaOf) {
  const g = rosterGeometry(W, H);
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const col = i % g.cols, row = Math.floor(i / g.cols);
    const cx = g.x0 + col * (g.D + g.gap) + g.D / 2;
    const cy = g.y0 + row * (g.rowH + g.rowGap) + g.D / 2;
    ctx.globalAlpha = alphaOf(i);
    drawEmblem(ctx, it.key, { cx, cy, D: g.D, fill: it.color, ring: '#000000' });
    ctx.fillStyle = '#000000';
    ctx.font = `${g.labelSize}px "${FONT.marker}"`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let size = g.labelSize;
    while (ctx.measureText(it.label).width > g.D - 8 && size > 24) {
      size -= 2; ctx.font = `${size}px "${FONT.marker}"`;
    }
    ctx.fillText(it.label, cx, cy + g.D / 2 + g.labelGap + 23);
  }
  ctx.restore();
}

export const END_QUESTION = ['WHEN DOES A RULE', 'STOP ORGANIZING', 'AND START CONTROLLING?'];
export const END_LINE = "Control, dressed up in a blazer.";

export function drawEndCard(ctx, W, H, t, t0) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  const a = easeInOut(clamp((t - t0) / 0.55));
  ctx.globalAlpha = a;
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lineH = 108;
  const y0 = (H - 3 * lineH) / 2;
  ctx.font = `96px "${FONT.marker}"`;
  END_QUESTION.forEach((line, i) => ctx.fillText(line, W / 2, y0 + i * lineH));
  if (a > 0.95) {
    ctx.font = `36px "${FONT.sans}"`;
    ctx.fillStyle = '#444444';
    ctx.fillText(END_LINE, W / 2, y0 + 3 * lineH + 60);
  }
  ctx.restore();
}

export function drawSeriesCard(ctx, W, H, t, t0, items) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  drawRoster(ctx, W, H, items, () => 1);
  const a = easeInOut(clamp((t - t0) / 0.45));
  ctx.globalAlpha = a;
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `40px "${FONT.marker}"`;
  // Top ink must clear the 60 px safe band (measured glyph top is ~18 px
  // above the 40 px marker baseline); 74 keeps the title fully inside it.
  ctx.fillText('MORE FILMS FROM THIS SERIES', W / 2, 74);
  ctx.restore();
}

function roundRectPath(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ctaLike(ctx) {
  ctx.beginPath();
  ctx.roundRect(-52, -10, 28, 72, 6);
  ctx.moveTo(-24, -10); ctx.lineTo(-24, 58); ctx.lineTo(38, 58);
  ctx.quadraticCurveTo(56, 58, 60, 42); ctx.lineTo(70, 8);
  ctx.quadraticCurveTo(74, -6, 58, -10); ctx.lineTo(18, -10);
  ctx.lineTo(24, -44); ctx.quadraticCurveTo(28, -62, 12, -66);
  ctx.quadraticCurveTo(-2, -68, -8, -54); ctx.lineTo(-24, -10);
  ctx.closePath(); ctx.stroke();
}
function ctaSubscribeBell(ctx) {
  ctx.beginPath();
  ctx.moveTo(-44, 36); ctx.quadraticCurveTo(-44, -10, -20, -34);
  ctx.quadraticCurveTo(0, -54, 20, -34); ctx.quadraticCurveTo(44, -10, 44, 36);
  ctx.lineTo(54, 50); ctx.lineTo(-54, 50); ctx.closePath();
  ctx.moveTo(-12, 54); ctx.quadraticCurveTo(0, 72, 12, 54);
  ctx.moveTo(0, -54); ctx.lineTo(0, -66);
  ctx.stroke();
}
function ctaShareArrow(ctx) {
  ctx.beginPath();
  ctx.moveTo(20, -50); ctx.lineTo(58, -50); ctx.lineTo(58, -12);
  ctx.moveTo(58, -50); ctx.lineTo(4, 4);
  ctx.moveTo(-10, -34); ctx.lineTo(-40, -34);
  ctx.quadraticCurveTo(-56, -34, -56, -18); ctx.lineTo(-56, 44);
  ctx.quadraticCurveTo(-56, 60, -40, 60); ctx.lineTo(22, 60);
  ctx.quadraticCurveTo(38, 60, 38, 44); ctx.lineTo(38, 20);
  ctx.stroke();
}

export function drawCtaCard(ctx, W, H, t, t0) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  const a = easeInOut(clamp((t - t0) / 0.45));
  ctx.globalAlpha = a;
  const cx = W / 2;
  const red = '#E53935';
  ctx.fillStyle = red;
  roundRectPath(ctx, cx - 300, 300, 600, 120, 60);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 72px "${FONT.sans}"`;
  ctx.fillText('SUBSCRIBE', cx, 362);
  const u1 = clamp((t - t0 - 0.25) / 0.3);
  if (u1 > 0) {
    ctx.globalAlpha = a * u1;
    ctx.font = `700 34px "${FONT.sans}"`;
    ctx.fillStyle = '#111111';
    ctx.fillText('LIKE  •  SHARE  •  FOLLOW', cx, 500);
  }
  const u2 = clamp((t - t0 - 0.35) / 0.3);
  if (u2 > 0) {
    ctx.globalAlpha = a * u2;
    const glyphY = 660;
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(cx - 180, glyphY); ctx.scale(0.82, 0.82); ctaLike(ctx); ctx.restore();
    ctx.save(); ctx.translate(cx, glyphY); ctx.scale(0.82, 0.82); ctx.strokeStyle = red; ctaSubscribeBell(ctx); ctx.restore();
    ctx.save(); ctx.translate(cx + 180, glyphY); ctx.scale(0.82, 0.82); ctx.strokeStyle = '#111111'; ctaShareArrow(ctx); ctx.restore();
  }
  ctx.restore();
}
