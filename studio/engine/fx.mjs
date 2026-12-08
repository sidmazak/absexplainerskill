// engine/fx.mjs — optional Tier-B hero-FX loader (LAW 22).
//
// Canvas is the director/renderer. HyperFrames is used ONLY to pre-render a
// short hero flourish to a PNG frame sequence, which the canvas composites
// inside a beat. It never owns typography, band, roster, emblems, clock,
// captions or end cards.
//
// Pre-render once (offline, never in the film build):
//   hyperframes render fx/<name>.html --fps 30 --frames 90 --out assets/fx/<name>/
//
// meta.json shape (minimal):
//   { "fps": 30, "frames": 90, "name": "dust-bloom" }
//
// Frame files: f_00001.png ... f_00090.png (1-based, zero-padded to 5).
//
// Usage in a world:
//   import { loadFx, drawFx } from '../../engine/fx.mjs';
//   const dust = loadFx('./assets/fx/dust-bloom');          // at module load
//   // inside drawFrame, over a rect:
//   drawFx(ctx, dust, t - fxStart, { x, y, w, h, alpha: 0.85 });
//
// Constraints (enforced by convention / review, not code):
//   • ≤ 2 uses per film, ≤ 1.2 s each; film must read correctly without it.
//   • full-frame-safe: no crop of the underlying still, no safe-area breach,
//     no on-frame credit text.
//   • the FX is a garnish. If it competes with the subject, delete it.

import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadImage } from '@napi-rs/canvas';

/**
 * Load a pre-rendered FX sequence. Returns a handle; frames decode lazily on
 * first draw so missing optional FX never breaks a render.
 * @param {string} dir  directory containing meta.json + f_00001.png...
 */
export function loadFx(dir) {
  const root = resolve(dir);
  const metaPath = join(root, 'meta.json');
  if (!existsSync(metaPath)) {
    return { ok: false, root, reason: `missing ${metaPath}`, frames: [], fps: 30, duration: 0 };
  }
  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  const fps = Number(meta.fps) || 30;
  const count = Number(meta.frames) || 0;
  const frames = Array.from({ length: count }, () => ({ img: null, loading: null, missing: false }));
  return { ok: count > 0, root, meta, fps, frames, duration: count / fps };
}

async function ensureFrame(seq, i) {
  const slot = seq.frames[i];
  if (!slot || slot.img || slot.missing) return slot?.img || null;
  if (!slot.loading) {
    const name = `f_${String(i + 1).padStart(5, '0')}.png`;
    const file = join(seq.root, name);
    slot.loading = (async () => {
      if (!existsSync(file)) { slot.missing = true; return null; }
      slot.img = await loadImage(file);
      return slot.img;
    })();
  }
  return slot.loading;
}

/**
 * Preload every frame (call once before rendering if you need sync draws).
 * Safe to await during world init.
 */
export async function preloadFx(seq) {
  if (!seq?.ok) return seq;
  await Promise.all(seq.frames.map((_, i) => ensureFrame(seq, i)));
  return seq;
}

/**
 * Draw the FX frame for local time `t` (seconds from FX start).
 * No-op when the sequence is missing or t is outside its duration.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {object} seq   handle from loadFx()
 * @param {number} t     local seconds (0 = first frame)
 * @param {object} rect  {x,y,w,h,alpha?,fit?} destination; fit='cover'|'contain'|'stretch'
 */
export function drawFx(ctx, seq, t, { x = 0, y = 0, w, h, alpha = 1, fit = 'cover' } = {}) {
  if (!seq?.ok || !seq.frames.length) return false;
  if (t < 0 || t > seq.duration + 1e-6) return false;
  const i = Math.max(0, Math.min(seq.frames.length - 1, Math.round(t * seq.fps)));
  const slot = seq.frames[i];
  // synchronous path: only draws if already loaded (preloadFx for deterministic renders)
  const img = slot?.img;
  if (!img) {
    // kick off lazy load for next time; do not block the render
    void ensureFrame(seq, i);
    return false;
  }
  const dw = w ?? img.width;
  const dh = h ?? img.height;
  let sx = 0, sy = 0, sw = img.width, sh = img.height, dx = x, dy = y, rw = dw, rh = dh;
  if (fit === 'contain' || fit === 'cover') {
    const s = fit === 'cover'
      ? Math.max(dw / img.width, dh / img.height)
      : Math.min(dw / img.width, dh / img.height);
    rw = img.width * s;
    rh = img.height * s;
    dx = x + (dw - rw) / 2;
    dy = y + (dh - rh) / 2;
  }
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, rw, rh);
  ctx.restore();
  return true;
}

/**
 * True when a frame is available for local time t (useful for gating).
 */
export function fxReady(seq, t = 0) {
  if (!seq?.ok) return false;
  if (t < 0 || t > seq.duration + 1e-6) return false;
  const i = Math.max(0, Math.min(seq.frames.length - 1, Math.round(t * seq.fps)));
  return !!seq.frames[i]?.img;
}
