// engine/motion.mjs — THE MOTION GRAMMAR (LAW 19 + LAW 22).
//
// One module owns every still/plate move in the studio:
//   • planShot()          → assigns a shot preset from the film's structure
//   • buildStillTimeline()→ joins stills with hard cuts (outgoing holds to the cut)
//   • shotState()         → per-frame alpha / scale / drift / clip / focus
//
// Hard guarantees (the full-information contract):
//   • contain-fit, scale ≤ 1.0 — the complete image is visible at every frame
//   • no pan/zoom crop, ever; motion lives inside the letterbox slack
//   • reveal-in (clip or fade + settle) → continuous hold → hard cut out
//   • the outgoing plate holds at full opacity to the cut: no dip to black
//
// Preset vocabulary and sequence rules are documented in studio/MOTION-GRAMMAR.md.
// Paper-world projects may keep using stillMotion(); flat/icon and image-led
// formats must use buildStillTimeline() + shotState().

export const MOTION_VERSION = 2;

// ── refresh beats (LAW 22 / retention) ────────────────────────────────────
// A long hold is never one unbroken move: every BEAT.period seconds the plate
// takes one small "breath" (a gentle pull-back + nudge toward the subject), so
// the frame visibly re-phrases and no 4 s window is visually identical.
// Deterministic, bounded, and always inside the contain-fit ceiling (scale ≤ 1).
export const BEAT = {
  maxGap: 3.8,   // longest allowed spacing between refresh events in one hold
  dur: 1.15,     // length of one breath (s)
  back: 0.010,   // scale pull-back at the crest (1 %)
  nudge: 5,      // px nudge toward the shot's focal side
  minHold: 4.5,  // holds at or below this are short enough to read as one beat
};

/** Evenly spaced beat times (absolute seconds) for one still window. */
export function beatTimes(start, end) {
  const span = Math.max(0, end - start);
  if (span <= BEAT.minHold) return [];
  const n = Math.max(1, Math.ceil(span / BEAT.maxGap) - 1);
  const out = [];
  for (let k = 1; k <= n; k++) {
    out.push(Math.round((start + (span * k) / (n + 1)) * 1000) / 1000);
  }
  return out;
}

// ── math ───────────────────────────────────────────────────────────────────
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** Deterministic 0..1 hash from a string (no RNG state, byte-stable). */
export function hash01(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

// ── the preset bank ────────────────────────────────────────────────────────
// enter : clip style used to reveal the full image (fade = alpha + settle)
// hold  : continuous move that never crops (push grows *to* 1.0 only)
// feel  : what the move says — used by the motion score and the docs
// use   : where it belongs in a film
export const PRESETS = {
  settle: {
    enter: 'fade', enterDur: 0.34, outDur: 0.26,
    hold: 'push', push: 0.012, slide: 12, sheen: true, signature: false,
    feel: 'editorial settle — clean, quiet authority',
    use: 'default evidence still; ends a chapter quietly',
  },
  push: {
    enter: 'fade', enterDur: 0.40, outDur: 0.26,
    hold: 'push', push: 0.030, slide: 16, sheen: false, signature: false,
    feel: 'documentary push — a slow approach with the whole frame kept',
    use: 'second still of an item chapter; builds attention',
  },
  drift: {
    enter: 'fade', enterDur: 0.36, outDur: 0.26,
    hold: 'drift', push: 0.010, slide: 14, sheen: true, signature: false,
    feel: 'living photograph — parallax inside the letterbox',
    use: 'wide plates with side slack; keeps a long hold alive',
  },
  iris: {
    enter: 'iris', enterDur: 0.62, outDur: 0.28,
    hold: 'push', push: 0.014, slide: 0, sheen: true, signature: true,
    feel: 'lens focus — the subject emerges out of black',
    use: 'chapter opener or hook; the most ceremonial reveal',
  },
  wipe: {
    enter: 'wipe', enterDur: 0.56, outDur: 0.28,
    hold: 'push', push: 0.014, slide: 0, sheen: true, signature: true,
    feel: 'editorial sweep — the plate is wiped into view',
    use: 'chapter opener; brisk, newsroom energy',
  },
  curtain: {
    enter: 'curtain', enterDur: 0.64, outDur: 0.28,
    hold: 'push', push: 0.014, slide: 0, sheen: true, signature: true,
    feel: 'theatre reveal — two black curtains part',
    use: 'chapter opener; theatrical, storybook energy',
  },
  tear: {
    enter: 'tear', enterDur: 0.60, outDur: 0.28,
    hold: 'push', push: 0.014, slide: 0, sheen: true, signature: true,
    feel: 'archival rip — a jagged edge tears across the plate',
    use: 'chapter opener for archival/print material',
  },
  tilt: {
    enter: 'tilt', enterDur: 0.52, outDur: 0.28,
    hold: 'push', push: 0.014, slide: 0, sheen: true, signature: true,
    feel: '3D card turn — the plate rotates to face the viewer',
    use: 'chapter opener; the only perspective move, used sparingly',
  },
  rack: {
    enter: 'rack', enterDur: 0.78, outDur: 0.28,
    hold: 'push', push: 0.012, slide: 0, sheen: false, signature: false,
    feel: 'focus pull — blur resolves into evidence',
    use: 'the portrait/artifact still in each chapter; once per chapter',
  },
};

// Opening reveals rotate across item chapters; never two neighbours alike.
const SIGNATURES = ['curtain', 'wipe', 'tear', 'tilt', 'iris'];

/**
 * Assign a shot preset from the film's structure, not from taste.
 * @param {object} o
 * @param {'intro'|'item'|'synthesis'|string} o.chapterKind
 * @param {number} o.chapterIndex  index in T.chapters
 * @param {number} o.index         still index inside the chapter
 * @param {number} o.count         stills in the chapter
 * @param {string} [o.hint]        the still's shot size from the clock
 * @param {string} [o.key]         stable key for the per-shot seed
 */
export function planShot({
  chapterKind = 'item',
  chapterIndex = 1,
  index = 0,
  count = 1,
  hint = 'wide',
  key = `${chapterIndex}/${index}`,
} = {}) {
  let preset;
  if (chapterKind === 'intro') {
    preset = index === 0 ? 'iris' : index === 1 ? 'rack' : 'settle';
  } else if (chapterKind === 'synthesis') {
    const bank = ['drift', 'settle', 'push'];
    preset = bank[Math.min(index, bank.length - 1)];
  } else if (chapterKind === 'item' && count >= 5) {
    const parity = chapterIndex % 2;
    if (index === 0) preset = SIGNATURES[(chapterIndex - 1 + SIGNATURES.length) % SIGNATURES.length];
    else if (index === 1) preset = parity ? 'push' : 'drift';
    else if (index === 2) preset = 'rack';
    else if (index === 3) preset = parity ? 'drift' : 'push';
    else if (index === 4) preset = 'settle';
    else preset = 'settle';
  } else if (chapterKind === 'item') {
    const bank = ['settle', 'push', 'drift', 'rack'];
    preset = index === 0 ? SIGNATURES[(chapterIndex - 1 + SIGNATURES.length) % SIGNATURES.length]
      : bank[Math.min(index, bank.length - 1)];
  } else {
    preset = 'settle';
  }
  const p = PRESETS[preset];
  return {
    preset,
    seed: hash01(`${key}:${preset}`),
    hint,
    signature: p.signature,
    feel: p.feel,
    use: p.use,
    tier: 'A',
  };
}

/**
 * Turn T.chapters into the film's still timeline: one planned shot per still,
 * plus draw windows that hold the outgoing plate to the exact cut (no black
 * frame between shots). Intra-chapter cuts are hard; the incoming reveal
 * supplies the motion.
 */
export function buildStillTimeline(chapters) {
  const recs = [];
  chapters.forEach((c, ci) => {
    const stills = c.visuals.filter((v) => v.kind === 'still');
    stills.forEach((v, vi) => {
      recs.push({
        v, chapter: c, chapterIndex: ci, index: vi, count: stills.length,
        plan: planShot({
          chapterKind: c.kind, chapterIndex: ci, index: vi, count: stills.length,
          hint: v.shot, key: `${c.id}/${v.still}/${vi}`,
        }),
      });
    });
  });
  for (let i = 0; i < recs.length; i++) {
    const r = recs[i], prev = recs[i - 1], next = recs[i + 1];
    const tightPrev = prev && prev.chapter === r.chapter && r.v.start - prev.v.end <= 0.5;
    const tightNext = next && next.chapter === r.chapter && next.v.start - r.v.end <= 0.5;
    // HARD-CUT grammar: the outgoing plate holds at full opacity until the
    // exact cut (it never fades into black), and the incoming plate enters at
    // full opacity with a geometric reveal (clip / settle / focus pull).
    // Result: no black dip, no double exposure, full information throughout.
    r.drawStart = r.v.start;
    r.drawEnd = tightNext ? next.v.start : r.v.end + 0.30;
    r.holdOut = !!tightNext;
    r.alphaIn = 0.001; // opaque on the first frame — the reveal supplies the motion
    r.outDur = null;
    // Refresh beats: every long hold re-phrases on a fixed rhythm (LAW 22).
    // The window runs to drawEnd, because the outgoing plate is held to the cut.
    r.beats = beatTimes(r.v.start, r.drawEnd);
    r.plan.beats = r.beats;
    void tightPrev;
  }
  return recs;
}

// Focal anchors for the iris reveal, derived from the still's own shot size.
function focusFor(hint, cx, cy, w, h) {
  const at = (fx, fy) => [cx - w / 2 + w * fx, cy - h / 2 + h * fy];
  if (hint === 'left') return at(0.38, 0.5);
  if (hint === 'right') return at(0.62, 0.5);
  if (hint === 'top') return at(0.5, 0.35);
  if (hint === 'close') return at(0.5, 0.46);
  return [cx, cy];
}

/**
 * Per-frame state for one planned still.
 * @param {object} plan    from planShot()
 * @param {number} t       film time (s)
 * @param {object} win     { start, end, drawStart, drawEnd, slackX, slackY }
 * @returns {{alpha,scale,dx,dy,rotate,skewX,clip:{type,p},sharp,sheen,
 *            inU,outU,u,preset,feel,seed}}
 */
export function shotState(plan, t, win) {
  const p = PRESETS[plan.preset] || PRESETS.settle;
  const { start, end, drawStart, drawEnd, slackX = 0, slackY = 0,
    alphaIn = null, outDur = null, holdOut = false } = win;
  const inU = clamp01((t - drawStart) / Math.max(0.001, p.enterDur));
  const outWindow = outDur ?? p.outDur;
  const outU = holdOut ? 1 : clamp01((drawEnd - t) / Math.max(0.001, outWindow));
  const u = clamp01((t - start) / Math.max(0.001, end - start));
  const exitE = 1 - smooth(outU);

  // entry alpha: `alphaIn` ≤ 0.002 means "opaque on the first frame" — the
  // reveal (clip / focus / scale) supplies the motion, never a black frame.
  const aDur = alphaIn ?? (p.enter === 'fade' ? p.enterDur * 0.9 : 0.16);
  const aIn = alphaIn != null && alphaIn <= 0.002
    ? 1
    : smooth(clamp01((t - drawStart) / Math.max(0.001, aDur)));
  const alpha = aIn * smooth(outU);

  // hold scale: never above 1.0 (contain-fit is the ceiling), exit pulls back.
  let scale = 1;
  if (p.hold === 'push') scale = (1 - p.push) + p.push * easeInOut(u);
  if (p.hold === 'drift') scale = (1 - p.push) + p.push * easeInOut(u);
  scale -= 0.014 * exitE;

  // hold drift, bounded by the actual letterbox slack (image stays whole).
  let dx = 0, dy = 0;
  if (p.hold === 'drift') {
    const ax = Math.min(36, Math.max(0, slackX - 10)) * 0.9;
    const ay = Math.min(18, Math.max(0, slackY - 10)) * 0.9;
    const s = plan.seed < 0.5 ? -1 : 1;
    dx += s * ax * (easeInOut(u) * 2 - 1);
    dy += (plan.seed < 0.25 ? -1 : 1) * ay * Math.sin(u * Math.PI) * 0.35;
  }
  // entry slide, always into the available slack.
  const slideDir = plan.seed < 0.5 ? -1 : 1;
  const slide = (1 - aIn) * (p.slide || 0);
  dx += slideDir * slide;
  dx -= slideDir * 8 * exitE;
  dy += 6 * exitE;

  // refresh breath: a small, deterministic re-phrase inside a long hold.
  // Pull-back only (never above the contain-fit ceiling) + a nudge toward the
  // shot's focal side, so the frame breathes instead of sitting still.
  let beat = 0;
  const beats = plan.beats || [];
  for (let i = 0; i < beats.length; i++) {
    const x = (t - beats[i]) / BEAT.dur;
    if (x > 0 && x < 1) {
      const k = Math.sin(Math.PI * x);
      beat = Math.max(beat, k * k);
    }
  }
  if (beat > 0.001) {
    scale -= BEAT.back * beat;
    dx += slideDir * BEAT.nudge * beat;
    dy += 2 * beat;
  }

  const cl = (v, s) => (s > 4 ? Math.max(-s + 2, Math.min(s - 2, v)) : 0);
  dx = cl(dx, slackX);
  dy = cl(dy, slackY);

  // perspective entry (tilt) — full image, foreshortened for half a second.
  let rotate = 0, skewX = 0;
  if (p.enter === 'tilt') {
    const e = easeOutCubic(inU);
    scale *= 0.88 + 0.12 * e;
    rotate = (1 - e) * -0.022;
    skewX = (1 - e) * 0.050;
  }

  // clip reveal progress
  let clip = { type: 'none', p: 1 };
  if (p.enter === 'iris' || p.enter === 'wipe' || p.enter === 'curtain' || p.enter === 'tear') {
    clip = { type: p.enter, p: easeInOut(inU) };
  }

  // focus pull: 0 = blurred, 1 = sharp, resolved by the end of the entry.
  let sharp = 1;
  if (p.enter === 'rack') sharp = smooth(clamp01((t - drawStart) / p.enterDur));

  // one light sweep after the image has landed (never during the reveal).
  let sheen = 0;
  if (p.sheen) {
    const sw = clamp01((t - (start + 0.85)) / 1.5);
    if (sw > 0 && sw < 1) sheen = aw(sw);
  }

  return { alpha, scale, dx, dy, rotate, skewX, clip, sharp, sheen, beat,
    inU, outU, u, preset: plan.preset, feel: plan.feel, seed: plan.seed };
}

// sheen envelope: smooth in, hold, smooth out (kept local, no dependency).
function aw(x) {
  const a = smooth(clamp01(x / 0.25));
  const b = smooth(clamp01((1 - x) / 0.35));
  return a * b;
}

/** Centre for the iris/tear focal point, in stage coordinates. */
export function revealFocus(plan, rect) {
  const { x, y, w, h } = rect;
  return focusFor(plan.hint, x + w / 2, y + h / 2, w, h);
}

// ── legacy API (paper-world projects) ─────────────────────────────────────
// Kept byte-compatible so existing films keep rendering exactly as before.
export const REVEAL = {
  inDur: 0.45,
  outDur: 0.40,
  baseScale: 0.955,
  push: 0.045,
  slideIn: 16,
  slideOut: 10,
  exitScale: 0.014,
};

/**
 * @deprecated Since MOTION_VERSION 2, image-led formats use shotState().
 * Paper-world worlds may keep calling this unchanged.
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

  const slide = (1 - smooth(inU)) * reveal.slideIn * dir - exitE * reveal.slideOut * dir;
  const slideX = horizontal ? slide : 0;
  const slideY = horizontal ? 0 : slide;

  const panX = horizontal ? dir * pan * 0.5 : 0;

  let shakeX = 0, shakeY = 0;
  if (shake) {
    const k = Math.exp(-(t - start) * 9) * clamp01((t - start) / 0.05) * clamp01((0.35 - (t - start)) / 0.35);
    shakeX = Math.sin((t - start) * 78) * 2.2 * k;
    shakeY = Math.cos((t - start) * 71) * 1.4 * k;
  }

  const scale = reveal.baseScale + reveal.push * easeInOut(u) - reveal.exitScale * exitE;

  return { alpha, u, inU, outU, scale, slideX, slideY, shakeX, shakeY, panX };
}
