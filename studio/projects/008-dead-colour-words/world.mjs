// world.mjs — episode 008 picture. Flat-icon-explainer format:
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
import { drawEmblem, drawRoster, drawEndCard, drawSeriesCard, drawCtaCard, PALETTE, EMBLEM_CX, EMBLEM_CY, EMBLEM_D, EMBLEM_RING_W, TITLE_CY } from './art.mjs';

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
  const key = `${dir}/${index + 1}`;
  if (FRAMES.has(key)) return FRAMES.get(key);
  // fallback: last available still in dir, then any still
  const candidates = [...FRAMES.keys()].filter(k => k.startsWith(dir + '/')).sort();
  if (candidates.length) return FRAMES.get(candidates[candidates.length - 1]);
  const any = [...FRAMES.values()][0];
  if (any) return any;
  throw new Error(`no staged still for ${dir}/${index + 1}`);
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
  ctx.fillText(band, 960, TITLE_CY);
  
  // Emblem: same iconified asset as the roster (art.mjs ICON_IMAGES).
  drawEmblem(ctx, emblemKey, {
    cx: EMBLEM_CX, cy: EMBLEM_CY, D: EMBLEM_D,
    fill, glyph, ring: '#000000', ringW: EMBLEM_RING_W, // 14 px — same rim as the roster/thumbnail emblems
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
  const dur = Math.max(0.001, v.end - v.start);
  const u = clamp((t - v.start) / dur);
  const e = easeInOut(u);

  // Contain-fit: full image always visible inside stage, never cropped.
  // Subtle Ken Burns zoom capped so image stays within stage bounds.
  const maxZoom = Math.min(1920 / frame.width, STAGE_H / frame.height);
  const zoom = Math.min(1.0 + 0.03 * e, maxZoom);
  const w = frame.width * zoom;
  const h = frame.height * zoom;
  const dx = (1920 - w) / 2;
  const dy = T.bandH + (STAGE_H - h) / 2;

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
    drawNote(ctx, v, dx, dy, w, h);
  }
}

// Occasional annotation (user directive Dec 2026):
// - not every image; only when it adds real info
// - bold white text on small black backing
// - prefix with * (Gen-Z/meme style marker)
// - bottom-left, inside the image; no decorative box/rim/sticker
function drawNote(ctx, v, imgX, imgY, imgW, imgH) {
  const raw = String(v.note || '').trim();
  if (!raw) return;
  const text = raw.startsWith('*') ? raw : '* ' + raw;
  const font = (s) => '700 ' + s + 'px "' + FONT.sans + '"';
  ctx.save();

  const maxW = Math.min(imgW - 56, 760);
  let fs = 24;
  let lines = [text];
  const fits = (arr, s) => {
    ctx.font = font(s);
    return arr.every((l) => ctx.measureText(l).width <= maxW);
  };
  if (!fits(lines, fs)) {
    const words = text.split(' ');
    let best = null;
    for (let i = 1; i < words.length; i++) {
      const a = words.slice(0, i).join(' ');
      const b = words.slice(i).join(' ');
      ctx.font = font(fs);
      const w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
      if (!best || w < best.w) best = { a, b, w };
    }
    if (best) lines = [best.a, best.b];
    while (!fits(lines, fs) && fs > 14) fs -= 1;
  }

  const widths = lines.map((l) => { ctx.font = font(fs); return ctx.measureText(l).width; });
  const tw = Math.max(...widths);
  const lineH = fs * 1.22;
  const padX = 14, padY = 10;
  const boxW = tw + padX * 2;
  const boxH = fs + padY * 2 + (lines.length - 1) * lineH;
  const x = Math.max(imgX + 20, 20);
  const y = Math.min(T.bandH + STAGE_H - boxH - 20, imgY + imgH - boxH - 20);

  ctx.fillStyle = 'rgba(0,0,0,0.78)';
  ctx.fillRect(x, y, boxW, boxH);
  ctx.fillStyle = PALETTE.white;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = font(fs);
  lines.forEach((l, i) => ctx.fillText(l, x + padX, y + padY + fs / 2 + i * lineH));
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
// Opener: ALL items fully visible (emblems + labels at full alpha). `spots`
// exist only for hooks that actually name an item; 007's one-line hook names
// none, so it stays all-bright — no decorative pulses on unrelated words.
// When spots are used, each is a transient EXCLUSIVE pulse: the named item
// stays full alpha and ALL others dim; after the word, everything returns to
// full alpha. No semantic spillover.
function spotAlphas(spots, t) {
  const FADE = 0.18;
  const MIN_PULSE = 0.35;
  const MAX_PULSE = 0.70;
  let active = null;
  let k = 0;
  for (let n = 0; n < spots.length; n++) {
    const s = spots[n];
    if (s.item < 0) continue;
    const next = spots[n + 1];
    const end = s.end != null
      ? s.end
      : Math.max(s.t + MIN_PULSE, Math.min(s.t + MAX_PULSE, (next ? next.t : s.t + MAX_PULSE) - 0.06));
    if (t < s.t - FADE || t > end + FADE) continue;
    const fadeIn = clamp((t - (s.t - FADE)) / FADE);
    const fadeOut = 1 - clamp((t - end) / FADE);
    const strength = clamp(fadeIn * fadeOut);
    if (strength > k) { k = strength; active = s.item; }
  }
  // Default: all fully visible. During pulse, only the named item stays full alpha; others dim.
  if (active == null) return () => 1.0;
  return (i) => (i === active ? 1.0 : 0.26 + 0.74 * (1 - k));
}

function rosterAlphas(v, t) {
  if (v.allBright) return () => 1;
  const anchors = v.anchors;
  if (!anchors) return () => 1;
  const first = anchors[0];
  return (i) => {
    const up = smoothstep(anchors[i] - 0.30, anchors[i] + 0.10, t);
    const next = i + 1 < anchors.length ? smoothstep(anchors[i + 1] - 0.30, anchors[i + 1] + 0.10, t) : 0;
    const a = 0.26 + 0.74 * clamp(up - next);
    // After the spoken recap sequence, release back to the all-bright roster
    // instead of leaving the last item highlighted for the rest of the chapter.
    const rel = v.releaseAt ? smoothstep(v.releaseAt, v.releaseAt + 0.45, t) : 0;
    const base = a * (1 - rel) + rel;
    // Before the first named item the full roster stays bright: the synthesis
    // question plays over the complete list, then the handoff dims everything
    // but the item currently being named.
    const pre = 1 - smoothstep(first - 0.30, first + 0.10, t);
    return base * (1 - pre) + pre;
  };
}

// ── frame entry point ─────────────────────────────────────────────────────
function drawGraphic(ctx, v, t, color) {
  // Content scenes are image-based only; stub for safety.
  ctx.save();
  ctx.fillStyle = '#111';
  ctx.fillRect(0, T.bandH, 1920, STAGE_H);
  ctx.restore();
}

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
    if (ch.band) drawBand(ctx, ch.band, ch.emblem, ch.color || '#111111', '#000000');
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
