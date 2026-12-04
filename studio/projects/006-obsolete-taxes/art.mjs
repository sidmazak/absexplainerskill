// art.mjs — flat-icon assets, emblems, roster, closing cards.
// All generated locally; one emblem subject per item, reused byte-for-byte
// everywhere - intro roster, chapter recap, band emblem, thumbnails.

import { createCanvas, loadImage } from '@napi-rs/canvas';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ICON_DIR = join(HERE, 'assets', 'icons');
mkdirSync(ICON_DIR, { recursive: true });

export const PALETTE = {
  white: '#ffffff',
  black: '#000000',
};

export const FONT = {
  marker: 'Permanent Marker',
  sans: 'Inter',
};

export const EMBLEM_D = 103; // standard: 40px bottom padding to band seam, LAW 4 safe
export const EMBLEM_CX = 1770;
export const EMBLEM_CY = 111.5; // top 60 (safe), bottom 163 (40px padding to 203 band seam)
export const TITLE_CY = 108;  // title vertical center unchanged

// One generated subject image per item, iconified in code and reused by the
// roster, the chapter band and the thumbnails.
export const ITEMS = [
  { key: 'beard',     dir: '01-beard',       band: 'The Beard Tax',       label: 'Beard Tax',   color: '#0B3D91' },
  { key: 'hat',       dir: '02-hat',         band: 'The Hat Tax',         label: 'Hat Tax',     color: '#D32F2F' },
  { key: 'powder',    dir: '03-hair-powder', band: 'The Hair-Powder Tax', label: 'Hair Powder', color: '#FBC02D' },
  { key: 'window',    dir: '04-window',      band: 'The Window Tax',      label: 'Window Tax',  color: '#4DD0E1' },
  { key: 'hearth',    dir: '05-hearth',      band: 'The Hearth Tax',      label: 'Hearth Tax',  color: '#EF6C00' },
  { key: 'brick',     dir: '06-brick',       band: 'The Brick Tax',       label: 'Brick Tax',   color: '#6D4C41' },
  { key: 'wallpaper', dir: '07-wallpaper',   band: 'The Wallpaper Tax',   label: 'Wallpaper',   color: '#D81B60' },
  { key: 'cards',     dir: '08-cards',       band: 'The Playing-Card Tax', label: 'Card Tax',   color: '#2E7D32' },
  { key: 'soap',      dir: '09-soap',        band: 'The Soap Tax',        label: 'Soap Tax',    color: '#7B1FA2' },
  { key: 'salt',      dir: '10-salt',        band: 'The Salt Tax',        label: 'Salt Tax',    color: '#FFC107' },
];

function easeInOut(u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
function clamp(u) { return Math.max(0, Math.min(1, u)); }

// Load/generate emblem subject images (SDXS-512, house exception).
export const ICON_IMAGES = new Map();
async function loadIcons() {
  for (const it of ITEMS) {
    const path = join(ICON_DIR, 'generated', `${it.key}_icon.png`);
    if (existsSync(path)) {
      ICON_IMAGES.set(it.key, await loadImage(path));
    } else {
      // fallback: plain color circle, NEVER initials (LAW/skill: real icon required)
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

export function drawEmblem(ctx, key, { cx, cy, D, fill, glyph, ring }) {
  const img = ICON_IMAGES.get(key);
  if (!img) return;
  ctx.save();
  // circular clip
  ctx.beginPath();
  ctx.arc(cx, cy, D / 2, 0, Math.PI * 2);
  ctx.clip();
  // fill
  ctx.fillStyle = fill;
  ctx.fillRect(cx - D / 2, cy - D / 2, D, D);
  // subject image: cover crop into circle
  const scale = Math.max(D / img.width, D / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  const dx = cx - dw / 2;
  const dy = cy - dh / 2;
  ctx.globalAlpha = 0.92;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.globalAlpha = 1.0;
  // inner shadow (subtle depth)
  const grad = ctx.createRadialGradient(cx, cy, D * 0.3, cx, cy, D / 2);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = grad;
  ctx.fillRect(cx - D / 2, cy - D / 2, D, D);
  // ring
  ctx.strokeStyle = ring;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, D / 2 - 7, 0, Math.PI * 2);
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
    drawEmblem(ctx, it.key, { cx, cy, D: g.D, fill: it.color, ring: '#000000', glyph: '#000000' });
    // marker label, centred under the disc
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

// ── end card: the film's actual closing question + one synthesis line ─────
export const END_QUESTION = ['WHICH SHAPE', 'ARE YOU', 'PAYING FOR?'];
export const END_LINE = "It doesn\u2019t forbid. It prices.";

export function drawEndCard(ctx, W, H, t, t0) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  const a = easeInOut(clamp((t - t0) / 0.55));
  ctx.globalAlpha = a;
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lineH = 118;
  const y0 = (H - 3 * lineH) / 2;
  ctx.font = `118px "${FONT.marker}"`;
  END_QUESTION.forEach((line, i) => ctx.fillText(line, W / 2, y0 + i * lineH));
  if (a > 0.95) {
    ctx.font = `36px "${FONT.sans}"`;
    ctx.fillStyle = '#444444';
    ctx.fillText(END_LINE, W / 2, y0 + 3 * lineH + 60);
  }
  ctx.restore();
}

// ── closing cards: series roster, CTA, point ──────────────────────────────
const easeOutBack = (u) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
};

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
  ctx.fillText('MORE FILMS FROM THIS SERIES', W / 2, 56);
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
  // thumbs up
  ctx.beginPath();
  ctx.roundRect(-52, -10, 28, 72, 6); // cuff
  ctx.moveTo(-24, -10);
  ctx.lineTo(-24, 58);
  ctx.lineTo(38, 58);
  ctx.quadraticCurveTo(56, 58, 60, 42);
  ctx.lineTo(70, 8);
  ctx.quadraticCurveTo(74, -6, 58, -10);
  ctx.lineTo(18, -10);
  ctx.lineTo(24, -44);
  ctx.quadraticCurveTo(28, -62, 12, -66);
  ctx.quadraticCurveTo(-2, -68, -8, -54);
  ctx.lineTo(-24, -10);
  ctx.closePath();
  ctx.stroke();
}
function ctaSubscribeBell(ctx) {
  // bell
  ctx.beginPath();
  ctx.moveTo(-44, 36);
  ctx.quadraticCurveTo(-44, -10, -20, -34);
  ctx.quadraticCurveTo(0, -54, 20, -34);
  ctx.quadraticCurveTo(44, -10, 44, 36);
  ctx.lineTo(54, 50);
  ctx.lineTo(-54, 50);
  ctx.closePath();
  ctx.moveTo(-12, 54);
  ctx.quadraticCurveTo(0, 72, 12, 54);
  ctx.moveTo(0, -54);
  ctx.lineTo(0, -66);
  ctx.stroke();
}
function ctaShareArrow(ctx) {
  // share arrow
  ctx.beginPath();
  ctx.moveTo(20, -50);
  ctx.lineTo(58, -50);
  ctx.lineTo(58, -12);
  ctx.moveTo(58, -50);
  ctx.lineTo(4, 4);
  ctx.moveTo(-10, -34);
  ctx.lineTo(-40, -34);
  ctx.quadraticCurveTo(-56, -34, -56, -18);
  ctx.lineTo(-56, 44);
  ctx.quadraticCurveTo(-56, 60, -40, 60);
  ctx.lineTo(22, 60);
  ctx.quadraticCurveTo(38, 60, 38, 44);
  ctx.lineTo(38, 20);
  ctx.stroke();
}

export function drawCtaCard(ctx, W, H, t, t0) {
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  const a = easeInOut(clamp((t - t0) / 0.45));
  ctx.globalAlpha = a;
  const cx = W / 2;
  const red = '#E53935'; // YouTube-associated red accent

  // SUBSCRIBE pill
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
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(cx - 180, glyphY); ctx.scale(0.82, 0.82); ctaLike(ctx); ctx.restore();
    ctx.save(); ctx.translate(cx,       glyphY); ctx.scale(0.82, 0.82); ctx.strokeStyle = red; ctaSubscribeBell(ctx); ctx.restore();
    ctx.save(); ctx.translate(cx + 180, glyphY); ctx.scale(0.82, 0.82); ctx.strokeStyle = '#111111'; ctaShareArrow(ctx); ctx.restore();
  }
  ctx.restore();
}
