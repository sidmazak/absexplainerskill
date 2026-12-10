// engine/reactions.mjs - LAW 23, the reaction grammar.
//
// One module owns every reaction clip in the studio:
//   - reactionGaps()      turns full-frame reactions into VO gaps
//   - applyVoGaps()       shifts the clock for those gaps (single source of truth)
//   - resolveReactions()  anchors every reaction to a narration beat
//   - validateReactions() hard gates (duration, cadence, mode/audio, overlaps)
//   - overlayRect()       safe overlay card geometry beside the still
//   - reactionState()     per-frame alpha/scale/drift for the overlay card
//   - drawReaction()      the canvas painter (overlay card or full-frame)
//   - ReactionClipStore   lazy, ref-counted frame-sequence loader (prepare/release)
//
// Rules live in AGENTS.md LAW 23, studio/REACTIONS.md and
// .agents/skills/reaction-sourcing/SKILL.md. This file is the implementation.
//
// Hard contract:
//   - a reaction is never on screen longer than 4.0 s (target 3.0 s)
//   - an overlay is ALWAYS muted: any clip can be an overlay once its audio is
//     stripped (reaction-prep never emits audio.wav for overlay-only clips)
//   - full-frame is reserved for clips whose dialogue is the point, and only
//     plays inside a real VO gap (narration paused)
//   - every reaction start resolves to a VO segment boundary / beat
//   - the outgoing still holds underneath a full-frame clip: no black frame

import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadImage } from '@napi-rs/canvas';

export const REACTION = {
  version: 1,
  maxDur: 4.0,          // hard fail above this
  targetDur: 3.0,       // default plan value
  minDur: 1.2,
  lead: 0.15,           // pause after the punchline before a full-frame clip
  tail: 0.25,           // pause after the clip before narration resumes
  minGap: 6,            // seconds between reaction starts (per-image-transition mode; keep readable)
  maxPer10Min: 60, // per-image/transition mode; density controlled by minGap + design
  maxFullPer10Min: 2,
  firstAt: 3,           // opener hook allowed early (viewer should know reactions exist)
  lastBeforeEnd: 20,    // no reaction in the closing
  avgSecPerReaction: 9,  // density target (warn only) for per-image-transition mode
};

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
const easeOutBack = (x) => {
  const c = 1.70158;
  const t = clamp01(x) - 1;
  return 1 + (c + 1) * t * t * t + c * t * t;
};
const round3 = (x) => Math.round(x * 1000) / 1000;

/** Accept either an array plan or the project object { plan: [...] }. */
export function planItems(plan) {
  if (Array.isArray(plan)) return plan;
  return Array.isArray(plan?.plan) ? plan.plan : [];
}

/** Full-frame entries that must open a VO gap. */
export function reactionGaps(plan) {
  return planItems(plan)
    .filter((r) => r.mode === 'full')
    .map((r) => ({
      id: r.id,
      after: r.anchor?.seg,
      edge: r.anchor?.edge || 'end',
      dur: Number(r.dur),
      lead: r.lead ?? REACTION.lead,
      tail: r.tail ?? REACTION.tail,
    }));
}

/**
 * applyVoGaps - insert reaction pauses into the segment clock.
 * segments: [{ id, start, end, ... }] in absolute seconds, sorted.
 * gaps:     [{ id, after, dur, lead, tail }] from reactionGaps().
 *
 * Returns adjusted segments, absolute gap windows and total shift.
 * The natural inter-segment pause is reused: only the extra silence is
 * inserted, so the final gap is exactly lead + dur + tail.
 */
export function applyVoGaps(segments, gaps) {
  const segs = segments.map((s) => ({ ...s }));
  const index = new Map(segs.map((s, i) => [s.id, i]));
  const sorted = gaps
    .filter((g) => index.has(g.after))
    .slice()
    .sort((a, b) => index.get(a.after) - index.get(b.after));

  const out = [];
  let shift = 0;
  for (const g of sorted) {
    const i = index.get(g.after);
    const seg = segs[i];
    const lead = g.lead ?? REACTION.lead;
    const tail = g.tail ?? REACTION.tail;
    const natural = i + 1 < segs.length ? Math.max(0, segs[i + 1].start - seg.end) : 0.5;
    const insert = Math.max(0, lead + g.dur + tail - natural);
    const at = seg.end;
    const start = round3(at + lead + shift);
    const end = round3(start + g.dur);
    out.push({ ...g, at: round3(at), insert: round3(insert), start, end, lead, tail, natural });
    shift += insert;
  }

  // Shift every segment after its gap's anchor. A segment can sit after
  // several gaps; each contributes its insert once.
  const adjusted = segs.map((s, i) => {
    let sh = 0;
    for (const g of out) {
      if (index.get(g.after) < i) sh += g.insert;
    }
    return { ...s, start: round3(s.start + sh), end: round3(s.end + sh) };
  });

  return { segments: adjusted, gaps: out, shift: round3(shift) };
}

/**
 * resolveReactions - absolute windows for drawing and auditing.
 * Overlay entries resolve against the adjusted segment clock; full entries
 * use the exact gap window their audio will occupy.
 */
export function resolveReactions(plan, segments, gaps = []) {
  const byId = new Map(segments.map((s) => [s.id, s]));
  return planItems(plan).map((r) => {
    let start;
    let end;
    let gap = null;
    if (r.mode === 'full') {
      gap = gaps.find((g) => g.id === r.id) || null;
      if (gap) {
        start = gap.start;
        end = gap.end;
      }
    }
    if (start == null) {
      const seg = byId.get(r.anchor?.seg);
      if (!seg) throw new Error(`reaction ${r.id}: unknown anchor segment ${r.anchor?.seg}`);
      const edge = r.anchor?.edge || 'end';
      start = round3((edge === 'start' ? seg.start : seg.end) + (r.offset ?? 0));
      end = round3(start + r.dur);
    }
    return { ...r, start, end, gap };
  });
}

/**
 * validateReactions - pure checks. File/credits checks live in the CLI tool.
 * ctx: { reactions, clips, segments, gaps, T }
 * Returns { ok, errors, warnings }.
 */
export function validateReactions({ reactions, clips = {}, segments = [], gaps = [], T = {} }) {
  const errors = [];
  const warnings = [];
  const clipOf = (r) => clips[r.clip] || null;
  const dur = Number(T.DUR || 0);

  for (const r of reactions) {
    const tag = r.id || '(no id)';
    const d = Number(r.dur);
    if (!Number.isFinite(d)) { errors.push(`${tag}: dur is not a number`); continue; }
    if (d > REACTION.maxDur) errors.push(`${tag}: ${d.toFixed(2)}s exceeds the 4.0s hard maximum`);
    if (d < REACTION.minDur) errors.push(`${tag}: ${d.toFixed(2)}s is shorter than ${REACTION.minDur}s`);
    if (d > REACTION.targetDur + 0.001) warnings.push(`${tag}: ${d.toFixed(2)}s is above the 3.0s target (hard max 4.0s)`);
    if (!['overlay', 'full'].includes(r.mode)) errors.push(`${tag}: mode must be overlay|full`);
    if (!['left', 'right'].includes(r.side || 'right')) errors.push(`${tag}: side must be left|right`);
    if (!['high', 'mid'].includes(r.lane || 'high')) errors.push(`${tag}: lane must be high|mid`);
    // Overlay is muted by construction: a clip that has source audio is fine,
    // its audio is simply never prepared or mixed.
    if (r.mode === 'overlay' && r.audio) errors.push(`${tag}: overlay reactions are always muted (audio must be false)`);
    if (r.mode === 'full' && !r.audio) errors.push(`${tag}: full-frame is only for clips whose audio is used`);
    if (r.mode === 'full' && (r.anchor?.edge || 'end') !== 'end') errors.push(`${tag}: full-frame must answer a line (anchor.edge=end)`);
    if (r.mode === 'full' && !r.gap) errors.push(`${tag}: full-frame has no resolved VO gap`);
    const clip = clipOf(r);
    if (!clip) errors.push(`${tag}: unknown clip "${r.clip}"`);
    if (clip) {
      if (r.mode === 'full' && !clip.hasAudio) errors.push(`${tag}: clip has no audio, cannot be full-frame`);
      if (r.mode === 'overlay' && r.audio) errors.push(`${tag}: overlay audio is banned - strip the clip's audio (reaction-prep does this)`);
    }
    if (r.anchor?.edge === 'start' && (r.offset ?? 0) < 0) errors.push(`${tag}: negative offset on a start anchor`);
  }

  // Cadence, density, start/end windows, overlap.
  const sorted = reactions.slice().sort((a, b) => a.start - b.start);
  for (let i = 1; i < sorted.length; i++) {
    const gap = sorted[i].start - sorted[i - 1].start;
    if (gap < REACTION.minGap) {
      errors.push(`${sorted[i].id}: starts ${gap.toFixed(1)}s after ${sorted[i - 1].id} (min ${REACTION.minGap}s)`);
    }
    if (sorted[i].start < sorted[i - 1].end) errors.push(`${sorted[i].id}: overlaps ${sorted[i - 1].id}`);
    if (sorted[i].mode === 'overlay' && sorted[i - 1].mode === 'overlay'
      && (sorted[i].side || 'right') === (sorted[i - 1].side || 'right')) {
      errors.push(`${sorted[i].id}: two overlays in a row on the same side`);
    }
  }
  if (sorted.length) {
    if (sorted[0].start < REACTION.firstAt) errors.push(`${sorted[0].id}: starts before ${REACTION.firstAt}s (opener hook should land within first 3-5s)`);
    if (dur && sorted[sorted.length - 1].end > dur - REACTION.lastBeforeEnd) {
      errors.push(`${sorted[sorted.length - 1].id}: ends inside the last ${REACTION.lastBeforeEnd}s`);
    }
    const blocks10 = Math.max(1, Math.ceil(dur / 600));
    if (sorted.length > blocks10 * REACTION.maxPer10Min) {
      errors.push(`${sorted.length} reactions in ${dur.toFixed(0)}s exceeds ${REACTION.maxPer10Min} per 10 min`);
    }
    const fulls = sorted.filter((r) => r.mode === 'full');
    if (fulls.length > blocks10 * REACTION.maxFullPer10Min) {
      errors.push(`${fulls.length} full-frame reactions exceeds ${REACTION.maxFullPer10Min} per 10 min`);
    }
    if (dur && sorted.length && dur / sorted.length < REACTION.avgSecPerReaction) {
      warnings.push(`reaction density is ${(dur / sorted.length).toFixed(0)}s per reaction (target >= ${REACTION.avgSecPerReaction}s)`);
    }
  }

  // Every reaction must land on a real beat: narration boundary, chapter
  // start, or a visual/still start (per-image/transition mode). T.chapters optional.
  const beats = [];
  for (const s of segments) { beats.push(s.start, s.end); }
  for (const c of T.chapters || []) {
    beats.push(c.start);
    for (const v of (c.visuals || [])) beats.push(v.start);
  }
  for (const r of reactions) {
    const nearest = beats.reduce((best, b) => (Math.abs(b - r.start) < Math.abs(best - r.start) ? b : best), beats[0] ?? r.start);
    const delta = Math.abs(nearest - r.start);
    const openerHook = r.mode === 'overlay' && r.id.includes('opener') && r.start >= 3 && r.start <= 10;
    if (r.mode === 'overlay' && delta > 0.75 && !openerHook) {
      errors.push(`${r.id}: start ${r.start.toFixed(2)}s is ${delta.toFixed(2)}s off the nearest beat`);
    }
  }
  return { ok: errors.length === 0, errors, warnings };
}

// ── geometry ───────────────────────────────────────────────────────────────

const OVERLAY_W = 560;
const OVERLAY_H = 340;
const STAGE_MARGIN = 72; // >=60px frame safe band (LAW 4)
const STAGE_TOP = 56;

/**
 * Overlay card geometry inside the stage. side: left|right, lane: high|mid.
 * The bottom-left corner is reserved for the annotation, so low-left is
 * intentionally not an option.
 */
export function overlayRect(stage, entry = {}) {
  const w = OVERLAY_W;
  const h = OVERLAY_H;
  const x = (entry.side || 'right') === 'left'
    ? stage.x + STAGE_MARGIN
    : stage.x + stage.w - STAGE_MARGIN - w;
  const cy = (entry.lane || 'high') === 'mid'
    ? stage.y + stage.h * 0.54
    : stage.y + STAGE_TOP + h / 2;
  const y = cy - h / 2;
  return { x, y, w, h, cx: x + w / 2, cy };
}

/** Per-frame overlay state: alpha, scale, drift, rotation (no ghost). */
export function reactionState(entry, t) {
  const span = Math.max(0.001, entry.end - entry.start);
  const inDur = Math.min(0.32, span * 0.22);
  const outDur = Math.min(0.32, span * 0.22);
  const u = clamp01((t - entry.start) / inDur);
  const v = clamp01((t - (entry.end - outDur)) / outDur);
  const hold = clamp01((t - entry.start) / span);
  // Proper fade in/out, solid readable hold. No flicker, no hard edge pop.
  const alpha = smooth(u) * (1 - smooth(v));
  const scale = 0.965 + 0.035 * easeOutBack(u) - 0.02 * smooth(v);
  const dx = (1 - smooth(u)) * -22;
  const dy = (1 - smooth(u)) * 14 - smooth(v) * 10;
  const rot = (1 - smooth(u)) * -0.008;
  return { alpha, scale, dx, dy, rot, inU: u, outU: v, ghost: 0, hold };
}

/** Full-frame alpha: 0.10s fade from black, hold to the cut, no fade out. */
export function fullState(entry, t) {
  const inDur = 0.10;
  return { alpha: smooth((t - entry.start) / inDur) };
}

function coverCrop(img, boxW, boxH, focusX = 0.5, focusY = 0.42) {
  const ar = img.width / img.height;
  const boxAr = boxW / boxH;
  let sw;
  let sh;
  if (ar > boxAr) { sh = img.height; sw = sh * boxAr; } else { sw = img.width; sh = sw / boxAr; }
  const sx = (img.width - sw) * clamp01(focusX);
  const sy = (img.height - sh) * clamp01(focusY);
  return { sx, sy, sw, sh };
}

function containRect(img, box) {
  const fit = Math.min(box.w / img.width, box.h / img.height);
  const w = img.width * fit;
  const h = img.height * fit;
  return { x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h };
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function paintCard(ctx, img, w, h, focusX, focusY, alpha) {
  if (!img || alpha <= 0.002) return;
  const src = coverCrop(img, w, h, focusX, focusY);
  ctx.save();
  ctx.globalAlpha *= alpha;
  roundedRectPath(ctx, -w / 2, -h / 2, w, h, 22);
  ctx.clip();
  ctx.drawImage(img, src.sx, src.sy, src.sw, src.sh, -w / 2, -h / 2, w, h);
  // subtle inner edge so the video meets the card cleanly (no hard frame line)
  const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
  g.addColorStop(0, 'rgba(0,0,0,0.22)');
  g.addColorStop(0.14, 'rgba(0,0,0,0.00)');
  g.addColorStop(0.86, 'rgba(0,0,0,0.00)');
  g.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

/**
 * Draw one reaction. The caller passes the stage rect and the current frame
 * image (already trimmed to the reaction window by reaction-prep).
 * opts: { shadow: true }  (no border/frame)
 */
export function drawReaction(ctx, entry, t, img, stage, opts = {}) {
  if (!entry || !img) return;
  if (entry.mode === 'full') {
    const { alpha } = fullState(entry, t);
    if (alpha <= 0.002) return;
    const box = { x: stage.x, y: stage.y, w: stage.w, h: stage.h };
    const rect = containRect(img, box);
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = '#000000';
    ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h);
    ctx.restore();
    return;
  }

  const st = reactionState(entry, t);
  if (st.alpha <= 0.002) return;
  const rect = overlayRect(stage, entry);
  const focusX = entry.focusX ?? 0.5;
  const focusY = entry.focusY ?? 0.42;

  ctx.save();
  ctx.translate(rect.cx + st.dx, rect.cy + st.dy);
  ctx.rotate(st.rot);
  ctx.scale(st.scale, st.scale);

  // Soft shadow (fades with alpha) so the card lands gently. No border/frame.
  if (opts.shadow !== false) {
    ctx.save();
    ctx.globalAlpha *= st.alpha * 0.85;
    ctx.shadowColor = 'rgba(0,0,0,0.38)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#000000';
    roundedRectPath(ctx, -rect.w / 2, -rect.h / 2, rect.w, rect.h, 22);
    ctx.fill();
    ctx.restore();
  }

  paintCard(ctx, img, rect.w, rect.h, focusX, focusY, st.alpha);

  ctx.restore();
}

// ── VO gap splice (WAV) ────────────────────────────────────────────────────
// Picture shifts with `timings.mjs`; the VO track must shift identically or
// every following syllable drifts. This splices insertion silence into the
// joined VO WAV and mixes the full-frame clip dialogue into its gap - the
// mixing equivalent of applyVoGaps(), sample-exact, no ffmpeg filter chains.

function readWavPcm16(path) {
  const buf = readFileSync(path);
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error(`${path}: not a RIFF/WAVE file`);
  }
  let off = 12;
  let fmt = null;
  let data = null;
  while (off + 8 <= buf.length) {
    const id = buf.toString('ascii', off, off + 4);
    const size = buf.readUInt32LE(off + 4);
    const body = off + 8;
    if (id === 'fmt ') {
      fmt = {
        format: buf.readUInt16LE(body),
        channels: buf.readUInt16LE(body + 2),
        sampleRate: buf.readUInt32LE(body + 4),
        bits: buf.readUInt16LE(body + 14),
      };
    } else if (id === 'data') {
      data = buf.subarray(body, Math.min(body + size, buf.length));
    }
    off = body + size + (size % 2);
  }
  if (!fmt || !data) throw new Error(`${path}: missing fmt/data chunk`);
  if (fmt.format !== 1 || fmt.bits !== 16) {
    throw new Error(`${path}: expected PCM s16le, got format ${fmt.format} / ${fmt.bits}-bit`);
  }
  const samples = new Int16Array(data.length / 2);
  for (let i = 0; i < samples.length; i++) samples[i] = data.readInt16LE(i * 2);
  return { ...fmt, samples, frames: samples.length / fmt.channels };
}

function writeWavPcm16(path, { sampleRate, channels, samples }) {
  const dataBytes = samples.length * 2;
  const h = Buffer.alloc(44);
  h.write('RIFF', 0, 'ascii');
  h.writeUInt32LE(36 + dataBytes, 4);
  h.write('WAVE', 8, 'ascii');
  h.write('fmt ', 12, 'ascii');
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(channels, 22);
  h.writeUInt32LE(sampleRate, 24);
  h.writeUInt32LE(sampleRate * channels * 2, 28);
  h.writeUInt16LE(channels * 2, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36, 'ascii');
  h.writeUInt32LE(dataBytes, 40);
  const body = Buffer.alloc(dataBytes);
  for (let i = 0; i < samples.length; i++) body.writeInt16LE(samples[i], i * 2);
  writeFileSync(path, Buffer.concat([h, body]));
}

/**
 * spliceVoGaps(inPath, outPath, gaps)
 * gaps: [{ at, insert, start, audioPath }] from applyVoGaps() + the clip's
 * prepared audio.wav. `at`/`start` are absolute seconds in the OLD / NEW clock.
 *
 * The insertion point is `at` (the anchor segment's end, old clock); the
 * reaction audio starts at `start` (new clock) and is summed, not replaced.
 */
export function spliceVoGaps(inPath, outPath, gaps) {
  const src = readWavPcm16(inPath);
  const ch = src.channels;
  const sr = src.sampleRate;
  const list = gaps.slice().sort((a, b) => a.at - b.at);
  const totalInsert = list.reduce((s, g) => s + g.insert, 0);
  const out = new Int16Array(src.samples.length + Math.round(totalInsert * sr) * ch);

  // copy the original with its per-gap shift
  let shiftFrames = 0;
  let gi = 0;
  const cutPoints = list.map((g) => Math.round(g.at * sr));
  for (let f = 0; f < src.frames; f++) {
    while (gi < cutPoints.length && f >= cutPoints[gi]) {
      shiftFrames += Math.round(list[gi].insert * sr);
      gi++;
    }
    const dst = (f + shiftFrames) * ch;
    for (let c = 0; c < ch; c++) out[dst + c] = src.samples[f * ch + c];
  }

  // mix the full-frame dialogue into its gap
  for (const g of list) {
    if (!g.audioPath || !existsSync(g.audioPath)) continue;
    let clip;
    try {
      clip = readWavPcm16(g.audioPath);
    } catch (e) {
      console.warn(`[reactions] ${g.id}: cannot read ${g.audioPath} (${e.message}) - gap stays silent`);
      continue;
    }
    const startFrame = Math.round(g.start * sr);
    const maxFrames = Math.round(g.dur * sr);
    const n = Math.min(clip.frames, maxFrames);
    for (let f = 0; f < n; f++) {
      const srcA = clip.samples[f * clip.channels];
      for (let c = 0; c < ch; c++) {
        const i = (startFrame + f) * ch + c;
        if (i < 0 || i >= out.length) continue;
        const mixed = out[i] + srcA;
        out[i] = mixed > 32767 ? 32767 : mixed < -32768 ? -32768 : mixed;
      }
    }
  }

  writeWavPcm16(outPath, { sampleRate: sr, channels: ch, samples: out });
  return {
    inDur: src.frames / sr,
    outDur: out.length / ch / sr,
    inserted: totalInsert,
    gaps: list.length,
  };
}

// ── frame-sequence store ───────────────────────────────────────────────────
/**
 * Lazy loader for reaction frame sequences. The renderer calls prepare() once
 * per chunk; only clips whose windows overlap that chunk are decoded, so a
 * long film never holds every clip in memory.
 *
 * Windows are REF-COUNTED. Parallel chunk workers share one store, so a naive
 * "unload everything not in MY window" evicts clips a slower worker is still
 * drawing — a full 009 render shipped with sparse missing reaction cards this
 * way (world stills at the same t were correct). prepare() now returns a
 * release(); a clip unloads only when NO registered window still needs it.
 */
export class ReactionClipStore {
  constructor(clips, root) {
    this.clips = clips || {};
    this.root = root;
    this.loaded = new Map(); // id -> { frames, fps, width, height }
    this.errors = new Map();
    this.loading = new Map(); // id -> Promise (de-dupes concurrent windows)
    this.windows = new Map(); // windowId -> Set<clipId>
    this.windowSeq = 0;
  }

  dirFor(id) {
    return join(this.root, 'assets', 'reactions', id);
  }

  async prepare(t0, t1, timeline = []) {
    const key = ++this.windowSeq;
    this.windows.set(key, new Set(
      timeline.filter((r) => r.start < t1 + 0.5 && r.end > t0 - 0.5).map((r) => r.clip),
    ));
    await this.sync();
    return () => {
      if (!this.windows.delete(key)) return;
      this.sync();
    };
  }

  async sync() {
    const union = new Set();
    for (const set of this.windows.values()) for (const id of set) union.add(id);
    // Unload only clips no live window needs.
    for (const id of [...this.loaded.keys()]) {
      if (!union.has(id)) this.loaded.delete(id);
    }
    const pending = [];
    for (const id of union) {
      if (this.loaded.has(id) || this.errors.has(id)) continue;
      if (!this.loading.has(id)) {
        this.loading.set(id, this.loadClip(id)
          .then((v) => { this.loaded.set(id, v); })
          .catch((e) => {
            this.errors.set(id, e);
            console.warn(`[reactions] clip ${id} unavailable: ${e.message}`);
          })
          .finally(() => { this.loading.delete(id); }));
      }
      pending.push(this.loading.get(id));
    }
    await Promise.all(pending);
  }

  async loadClip(id) {
    const dir = this.dirFor(id);
    const frameDir = join(dir, 'frames');
    if (!existsSync(frameDir)) throw new Error(`missing frames/ (run reaction-prep)`);
    const files = readdirSync(frameDir).filter((f) => /^f_\d+\.(jpg|png)$/i.test(f)).sort();
    if (!files.length) throw new Error('no frames extracted');
    const frames = await Promise.all(files.map((f) => loadImage(join(frameDir, f))));
    const fps = this.clips[id]?.fps || 30;
    return { frames, fps, width: frames[0].width, height: frames[0].height };
  }

  frameAt(id, t, entry) {
    const hit = this.loaded.get(id);
    if (!hit) return null;
    const start = entry?.start ?? 0;
    const idx = Math.max(0, Math.min(hit.frames.length - 1,
      Math.floor((t - start) * hit.fps + 1e-6)));
    return hit.frames[idx];
  }

  /** Nearest frame at or before t (used by still QC when t is mid-clip). */
  frameForTime(id, rel) {
    const hit = this.loaded.get(id);
    if (!hit) return null;
    const idx = Math.max(0, Math.min(hit.frames.length - 1, Math.round(rel * hit.fps)));
    return hit.frames[idx];
  }
}
