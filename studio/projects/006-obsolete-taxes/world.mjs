// world.mjs — episode 006 picture. Flat-icon-explainer format:
// white title band (203 px) + pure-black stage, one licensed still at a time
// scaled to full stage height, one emblem, at most one short annotation.
// Hard cuts only. No paper, no boil, no grain, no camera rail.
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { clamp, smoothstep, easeInOut } from '../../engine/style.mjs';
import { FONT } from '../../engine/style.mjs';
import { T, ITEMS } from './timings.mjs';
import { drawEmblem, drawRoster, drawEndCard, drawSeriesCard, drawCtaCard, PALETTE, EMBLEM_CX, EMBLEM_CY, EMBLEM_D } from './art.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const MANIFEST_DATA = JSON.parse(readFileSync(join(HERE, 'assets', 'stills', 'manifest.json'), 'utf8'));
const MANIFEST = MANIFEST_DATA.manifest;

const STAGE_H = 877;
const STAGE_W = 1920;
const MAX_W = Math.round(0.92 * STAGE_W);

// Emblem art is owned by art.mjs (ICON_IMAGES): one generated image per item,
// iconified in code and reused by the roster, the band and the thumbnails.

// ── stage-ready image cache ────────────────────────────────────────────────
// Decode once at module load and downscale to the exact display height. A full
// 2200 px decode per still would cost ~900 MB; stage-size frames cost ~160 MB
// and are pixel-identical at the 4% Ken Burns cap.
const FRAMES = new Map();
{
  for (const rec of MANIFEST) {
    // Skip AI-generated icons (they're in generated/ folder, not stills/)
    if (rec.local.startsWith('generated/')) continue;
    const file = join(HERE, rec.local);
    if (!existsSync(file)) throw new Error(`missing still ${rec.local}`);
    const img = await loadImage(file);
    const aspect = img.width / img.height;
    let h = STAGE_H;
    let w = STAGE_H * aspect;
    if (w > MAX_W) { w = MAX_W; h = MAX_W / aspect; }
    const c = createCanvas(Math.round(w), Math.round(h));
    const cx = c.getContext('2d');
    cx.imageSmoothingEnabled = true;
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(img, 0, 0, c.width, c.height);
    FRAMES.set(`${rec.chapter}/${rec.index}`, c);
  }
  console.log(`[world] staged ${FRAMES.size} stills`);
}

function frameFor(dir, index) {
  const c = FRAMES.get(`${dir}/${index + 1}`);
  if (!c) throw new Error(`no staged still for ${dir}/${index + 1}`);
  return c;
}

// ── chapter / visual lookup ────────────────────────────────────────────────
const CH = T.chapters;
function chapterAt(t) {
  let lo = 0, hi = CH.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (CH[mid].start <= t + 1e-6) lo = mid; else hi = mid - 1;
  }
  return CH[lo];
}
function visualAt(ch, t) {
  let v = ch.visuals[0];
  for (const x of ch.visuals) if (x.start <= t + 1e-6) v = x;
  return v;
}

// ── band ──────────────────────────────────────────────────────────────────
function drawBand(ctx, band, emblemKey, fill, glyph) {
  ctx.save();
  ctx.fillStyle = PALETTE.white;
  ctx.fillRect(0, 0, 1920, T.bandH);
  // title: Permanent Marker, centred, auto-fit to clear the emblem
  let size = 108;
  ctx.font = `${size}px "${FONT.marker}"`;
  const maxW = 1360;
  while (ctx.measureText(band).width > maxW && size > 68) {
    size -= 2;
    ctx.font = `${size}px "${FONT.marker}"`;
  }
  ctx.fillStyle = PALETTE.black;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(band, 960, EMBLEM_CY);
  
  // Emblem: same iconified asset as the roster (art.mjs ICON_IMAGES).
  drawEmblem(ctx, emblemKey, {
    cx: EMBLEM_CX, cy: EMBLEM_CY, D: EMBLEM_D,
    fill, glyph, ring: '#000000',
  });
  ctx.restore();
}

// ── still ─────────────────────────────────────────────────────────────────
// Re-angle the SAME licensed still instead of sourcing another file: a modest
// zoom + anchor (left/right/top/bottom/close) changes the shot without
// pretending the new crop is a different artifact. Ken Burns ≤5% over hold (REFERENCE-SPEC §3).
// Ken Burns is applied uniformly in drawStill; variant only controls anchor.
function shotAnchor(variant) {
  switch (variant) {
    case 'left': return { px: 0, py: 0.5 };
    case 'right': return { px: 1, py: 0.5 };
    case 'top': return { px: 0.5, py: 0 };
    case 'bottom': return { px: 0.5, py: 1 };
    default: return { px: 0.5, py: 0.5 };
  }
}

function drawStill(ctx, v, t) {
  const frame = frameFor(v.dir, v.still);
  const dur = v.end - v.start;
  const u = clamp((t - v.start) / dur);
  const e = easeInOut(u);
  // Ken Burns: gentle drift, always >=1.0, total <=4% (no black edges, no over-zoom)
  const zoom = 1.0 + 0.035 * e;
  const { px, py } = shotAnchor(v.variant);

  const w = frame.width * zoom;
  const h = frame.height * zoom;
  let dx;
  let dy;
  if (w > 1920) dx = (1920 - w) * px;
  else dx = (1920 - w) / 2;
  if (h > STAGE_H) dy = T.bandH + (STAGE_H - h) * py;
  else dy = T.bandH + (STAGE_H - h) / 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, T.bandH, 1920, STAGE_H);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (v.flip) {
    ctx.translate(1920, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(frame, dx, dy, w, h);
  ctx.restore();

  if (v.note) {
    const imgX = w > 1920 ? 0 : dx;
    const imgW = Math.min(1920, w);
    const imgBottom = h > STAGE_H ? 1080 : dy + h;
    drawNote(ctx, v.note, imgX, imgW, imgBottom);
  }
}

// Single short annotation (REFERENCE-SPEC §8): ≤1 line, sans, white on black,
// minimal & informative, no decorative box/rim. Small black backing for legibility.
function drawNote(ctx, note, imgX, imgW, imgBottom) {
  const maxW = Math.min(imgW - 144, 640);
  if (maxW < 160) return;
  let fs = 22;
  ctx.font = `${fs}px "${FONT.sans}"`;
  while (ctx.measureText(note).width > maxW && fs > 15) { fs -= 1; ctx.font = `${fs}px "${FONT.sans}"`; }
  if (ctx.measureText(note).width > maxW) return;
  const tw = ctx.measureText(note).width;
  const x = Math.max(72, imgX + 72);
  const y = 1080 - 60; // 60px from bottom edge
  const padX = 14, padY = 10;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.72)';
  ctx.fillRect(x - padX, y - fs - padY + 2, tw + padX * 2, fs + padY * 2);
  ctx.fillStyle = PALETTE.white;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `${fs}px "${FONT.sans}"`;
  ctx.fillText(note, x, y);
  ctx.restore();
}

// ── original flat graphics (no licensed image needed) ─────────────────────
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
// Content scenes are IMAGE-BASED ONLY (user directive Dec 2026).
// Shape/element animations are allowed only in outro/closing cards (art.mjs).
// Do not add drawGraphic/payers/timeline/subscribe-style content graphics.

// ── roster alphas ─────────────────────────────────────────────────────────
// Opener: `spots` are explicit highlight cues ({t, item}) driven by the words
// that name a subject ("face", "windows", "the beard"). The roster is never a
// static card for the length of the hook.
function spotAlphas(spots, t) {
  let cur = spots[0], prev = null;
  for (const s of spots) {
    if (t + 1e-6 >= s.t) { prev = cur; cur = s; } else break;
  }
  const k = clamp((t - cur.t) / 0.22);
  const alphaAt = (spot, i) => (spot.item < 0 ? 1 : i === spot.item ? 1 : 0.26);
  if (!prev || k >= 1) return (i) => alphaAt(cur, i);
  return (i) => alphaAt(prev, i) + (alphaAt(cur, i) - alphaAt(prev, i)) * k;
}

function rosterAlphas(v, t) {
  if (v.allBright) return () => 1;
  const anchors = v.anchors;
  if (!anchors) return () => 1;
  return (i) => {
    const up = smoothstep(anchors[i] - 0.30, anchors[i] + 0.10, t);
    const next = i + 1 < anchors.length ? smoothstep(anchors[i + 1] - 0.30, anchors[i + 1] + 0.10, t) : 0;
    return 0.26 + 0.74 * clamp(up - next);
  };
}

// ── frame entry point ─────────────────────────────────────────────────────
export function drawFrame(ctx, W, H, t) {
  const sx = W / 1920;
  const sy = H / 1080;
  ctx.save();
  ctx.setTransform(sx, 0, 0, sy, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = PALETTE.white;
  ctx.fillRect(0, 0, 1920, 1080);

  const ch = chapterAt(t);
  const v = visualAt(ch, t);

  if (v.kind === 'recap') {
    drawRoster(ctx, 1920, 1080, ITEMS, (i) => (i === v.itemIndex ? 1 : 0.26));
  } else if (v.kind === 'roster') {
    const a = v.spots ? spotAlphas(v.spots, t) : rosterAlphas(v, t);
    drawRoster(ctx, 1920, 1080, ITEMS, a);
  } else if (v.kind === 'still' || v.kind === 'graphic') {
    ctx.fillStyle = PALETTE.black;
    ctx.fillRect(0, T.bandH, 1920, STAGE_H);
    drawBand(ctx, ch.band, ch.emblem, ch.color || '#111111', '#000000');
    if (v.kind === 'still') drawStill(ctx, v, t);
    else drawGraphic(ctx, v, t, ch.color || '#111111');
  } else if (v.kind === 'end') {
    drawEndCard(ctx, 1920, 1080, t, v.start);
  } else if (v.kind === 'series') {
    drawSeriesCard(ctx, 1920, 1080, t, v.start, ITEMS);
  } else if (v.kind === 'cta') {
    drawCtaCard(ctx, 1920, 1080, t, v.start);
  }
  ctx.restore();
}

export default drawFrame;
