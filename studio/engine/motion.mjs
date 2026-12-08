// engine/motion.mjs — LAW 19 IMAGE MOTION, shared by every format.
//
// User directive (Dec 2026): every image must be doing something — reveal-in,
// continuous move, reveal-out. A static still that simply appears and sits
// there is a defect. This module is the single implementation; project worlds
// should call it instead of hand-rolling alpha/scale math.
//
//   import { stillMotion } from '../../engine/motion.mjs';
//   const m = stillMotion(t, v.start, v.end, { anim: v.anim, shake: v.shake });
//   ctx.globalAlpha *= m.alpha;
//   ctx.drawImage(img, x + m.slideX + m.shakeX, y + m.slideY + m.shakeY,
//                 w * m.scale, h * m.scale);
//
// Contract:
//   reveal in  0.35–0.60 s  alpha 0→1 + 12–18 px slide + 3–5 % scale settle
//   hold         —          slow push (≤ 5 %) and/or letterboxed pan
//   reveal out 0.30–0.50 s  alpha 1→0 + reverse slide + ≤1.5 % pull-back
//   shake       ≤0.35 s     damped 1–3 px accent, never on text
// All values stay inside the contain-fit box; nothing is cropped.

export const REVEAL = {
  inDur: 0.45,
  outDur: 0.40,
  baseScale: 0.955, // contain-fit start, grows to 1.0 — never above the box
  push: 0.045, // 4.5 % Ken Burns over the hold
  slideIn: 16, // px
  slideOut: 10, // px
  exitScale: 0.014, // pull-back on exit
};

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/**
 * Compute per-frame motion for one still/plate.
 * @param {number} t        film time (s)
 * @param {number} start    visual start (s)
 * @param {number} end      visual end (s)
 * @param {object} [opts]
 * @param {'left'|'right'|'up'|'down'|'zoom'} [opts.anim] slide/pan direction
 * @param {boolean} [opts.shake] damped accent shake at reveal-in
 * @param {number} [opts.pan] letterbox fraction used for pan (0–0.5)
 * @returns {{alpha:number,u:number,inU:number,outU:number,scale:number,
 *            slideX:number,slideY:number,shakeX:number,shakeY:number,panX:number}}
 */
export function stillMotion(t, start, end, {
  anim = 'right',
  shake = false,
  pan = 0.5,
  reveal = REVEAL,
} = {}) {
  const dur = Math.max(0.001, end - start);
  const u = clamp01((t - start) / dur);
  const inU = clamp01((t - start) / Math.min(reveal.inDur, dur * 0.45));
  const outU = clamp01((end - t) / Math.min(reveal.outDur, dur * 0.40));
  const alpha = smooth(inU) * smooth(outU);
  const exitE = 1 - smooth(outU);

  const horizontal = anim === 'left' || anim === 'right';
  const dir = anim === 'left' || anim === 'up' ? -1 : 1;

  // Slide + settle during reveal, reverse on exit.
  const slide = (1 - smooth(inU)) * reveal.slideIn * dir - exitE * reveal.slideOut * dir;
  const slideX = horizontal ? slide : 0;
  const slideY = horizontal ? 0 : slide;

  // Letterbox pan during the hold only (never leaves the box).
  const panX = horizontal ? dir * pan * 0.5 : 0;

  // Damped accent shake, ≤0.35 s, decays fast.
  let shakeX = 0, shakeY = 0;
  if (shake) {
    const k = Math.exp(-(t - start) * 9) * clamp01((t - start) / 0.05) * clamp01((0.35 - (t - start)) / 0.35);
    shakeX = Math.sin((t - start) * 78) * 2.2 * k;
    shakeY = Math.cos((t - start) * 71) * 1.4 * k;
  }

  const scale = reveal.baseScale + reveal.push * easeInOut(u) - reveal.exitScale * exitE;

  return { alpha, u, inU, outU, scale, slideX, slideY, shakeX, shakeY, panX };
}
