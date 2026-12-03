// srt-align.mjs — build corrected SRT captions by force-aligning the written
// narration to Whisper word timestamps. The picture must follow the words; the
// captions must show the words that were actually written, not ASR guesses.
//
//   bun studio/tools/srt-align.mjs \
//     --text studio/projects/<slug>/assets/narration-segments.json \
//     --timings studio/projects/<slug>/assets/vo-timings.whisper.json \
//     --out studio/projects/<slug>/assets/subtitles.en.srt
//
// The text file may be a JSON array of paragraph strings (preferred — the same
// TTS source of truth) or plain UTF-8 text. Timings are the final playback
// clock (i.e. the sped-up VO that was actually transcribed).
import { readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const arg = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const textPath = arg('--text');
const timingsPath = arg('--timings');
const outPath = arg('--out');
if (!textPath || !timingsPath || !outPath) {
  console.error('usage: bun studio/tools/srt-align.mjs --text <narration.json|txt> --timings <whisper.json> --out <out.srt>');
  process.exit(2);
}

// ── written narration ─────────────────────────────────────────────────────
const rawText = readFileSync(textPath, 'utf8').replace(/^\uFEFF/, '');
let script;
try {
  const j = JSON.parse(rawText);
  script = Array.isArray(j) ? j.join(' ') : (j.segments || []).map((s) => s.text).join(' ');
} catch {
  script = rawText;
}
script = script.replace(/\s+/g, ' ').trim();

// A display token is what a viewer reads (hyphenated words stay whole); its
// align units are the pieces Whisper is likely to have heard separately.
const display = [];
for (const raw of script.split(' ')) {
  if (!raw) continue;
  if (/^[\u2014\u2013-]+$/.test(raw)) { display.push({ text: raw, units: [] }); continue; }
  const units = raw.split(/[-\u2013\u2014/]/).map((u) => u.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '')).filter(Boolean);
  display.push({ text: raw, units: units.length ? units : [] });
}
const units = [];
display.forEach((d, di) => d.units.forEach((u) => units.push({ raw: u, norm: norm(u), di })));

function norm(s) {
  return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}

// ── Whisper words (final playback clock) ─────────────────────────────────
const W = JSON.parse(readFileSync(timingsPath, 'utf8'));
const flat = (W.segments || []).flatMap((s) => (s.words || []).map((w) => ({
  text: String(w.word ?? w.text ?? '').trim(),
  start: Number(w.start ?? s.start ?? 0),
  end: Number(w.end ?? s.end ?? 0),
}))).filter((w) => w.text);

// Repair ASR's habit of splitting comma-grouped numbers ("1" + ",724").
const heard = [];
for (const w of flat) {
  const prev = heard[heard.length - 1];
  if (prev && /^\d{1,3}$/.test(prev.text) && /^[,.]\d{2,3}[.,]?$/.test(w.text)) {
    prev.text += w.text;
    prev.end = Math.max(prev.end, w.end);
    continue;
  }
  heard.push({ ...w });
}
heard.forEach((w) => { w.norm = norm(w.text); });

// ── global alignment: written units ↔ heard words ────────────────────────
const N = units.length, M = heard.length;
const GAP = 0.82;
const cost = new Float32Array((N + 1) * (M + 1));
const back = new Int8Array((N + 1) * (M + 1)); // 0 diag, 1 up (script gap), 2 left (ASR gap)
for (let i = 1; i <= N; i++) { cost[i] = i * GAP; back[i] = 1; }
for (let j = 1; j <= M; j++) { cost[j * (N + 1)] = j * GAP; back[j * (N + 1)] = 2; }

const lev = (a, b) => {
  if (a === b) return 0;
  const n = a.length, m = b.length;
  if (!n) return m;
  if (!m) return n;
  let prev = new Array(m + 1);
  let cur = new Array(m + 1);
  for (let j = 0; j <= m; j++) prev[j] = j;
  for (let i = 1; i <= n; i++) {
    cur[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= m; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca === b.charCodeAt(j - 1) ? 0 : 1));
    }
    [prev, cur] = [cur, prev];
  }
  return prev[m];
};
const pairCost = (a, b) => {
  if (!a && !b) return 0;
  if (a === b) return 0;
  const d = lev(a, b);
  const sim = 1 - d / Math.max(a.length, b.length, 1);
  return sim >= 0.55 ? (1 - sim) * 0.8 : 1.1;
};

for (let i = 1; i <= N; i++) {
  const u = units[i - 1].norm;
  const row = i * (M + 1);
  const prow = (i - 1) * (M + 1);
  for (let j = 1; j <= M; j++) {
    const diag = cost[prow + j - 1] + pairCost(u, heard[j - 1].norm);
    const up = cost[prow + j] + GAP;
    const left = cost[row + j - 1] + GAP;
    let best = diag, dir = 0;
    if (up < best) { best = up; dir = 1; }
    if (left < best) { best = left; dir = 2; }
    cost[row + j] = best;
    back[row + j] = dir;
  }
}

const match = new Array(N).fill(-1);
let i = N, j = M;
while (i > 0 || j > 0) {
  if (i > 0 && j > 0 && back[i * (M + 1) + j] === 0) {
    match[i - 1] = j - 1;
    i--; j--;
  } else if (i > 0 && (j === 0 || back[i * (M + 1) + j] === 1)) {
    i--;
  } else {
    j--;
  }
}

// ── assign times to written units (match, or interpolate across a gap) ────
const anchors = [];
for (let k = 0; k < N; k++) {
  if (match[k] >= 0) anchors.push({ k, h: heard[match[k]] });
}
const times = new Array(N);
for (const a of anchors) times[a.k] = { start: a.h.start, end: a.h.end };
for (let a = 0; a < anchors.length - 1; a++) {
  const p = anchors[a], n = anchors[a + 1];
  const missing = n.k - p.k - 1;
  if (!missing) continue;
  const span = Math.max(0.05, n.h.start - p.h.end);
  const weights = [];
  let total = 0;
  for (let k = p.k + 1; k < n.k; k++) {
    const w = Math.max(2, units[k].raw.length);
    weights.push(w); total += w;
  }
  let t = p.h.end;
  for (let q = 0; q < missing; q++) {
    const dur = (weights[q] / total) * span;
    times[p.k + 1 + q] = { start: t, end: t + dur };
    t += dur;
  }
}
if (anchors.length) {
  const first = anchors[0], last = anchors[anchors.length - 1];
  for (let k = 0; k < first.k; k++) times[k] = { start: Math.max(0, first.h.start - (first.k - k) * 0.3), end: Math.max(0, first.h.start - (first.k - k - 1) * 0.3) };
  for (let k = last.k + 1; k < N; k++) times[k] = { start: last.h.end + (k - last.k - 1) * 0.3, end: last.h.end + (k - last.k) * 0.3 };
}
for (let k = 1; k < N; k++) {
  if (times[k].start < times[k - 1].start) times[k].start = times[k - 1].start;
  if (times[k].end < times[k].start) times[k].end = times[k].start + 0.12;
}

// Display token times come from their first/last units.
const D = display.map((d, di) => {
  const ks = [];
  units.forEach((u, k) => { if (u.di === di) ks.push(k); });
  if (!ks.length) return { ...d, start: null, end: null };
  return { ...d, start: times[ks[0]].start, end: times[ks[ks.length - 1]].end };
});
// Standalone dashes inherit the neighbouring pause.
for (let k = 0; k < D.length; k++) {
  if (D[k].start == null) {
    D[k].start = k > 0 ? D[k - 1].end : 0;
    D[k].end = D[k].start;
  }
}

// ── group written tokens into readable cues ──────────────────────────────
const MAX_CHARS = 78;   // two lines of ~39 characters
const MAX_SECONDS = 5.2;
const MAX_WORDS = 18;
const MIN_CHARS = 18;
const cues = [];
for (let a = 0; a < D.length;) {
  let b = a, chars = 0;
  while (b < D.length) {
    const tok = D[b];
    const add = (b > a ? 1 : 0) + tok.text.length;
    if (b > a && (chars + add > MAX_CHARS || D[b].end - D[a].start > MAX_SECONDS || b - a >= MAX_WORDS)) break;
    chars += add;
    b++;
    if (/[.?!]["'\u201d\u2019]?$/.test(tok.text) && chars >= MIN_CHARS) break;
    if (/[,;:]["'\u201d\u2019]?$/.test(tok.text) && chars >= 44) break;
  }
  if (b === a) b = a + 1;
  cues.push({ a, b, start: D[a].start, end: D[b - 1].end });
  a = b;
}

// Clean dashes at cue edges, wrap to two lines, and keep the clock monotonic.
const cleanText = (s) => s.replace(/\s+/g, ' ').replace(/^[\u2014\u2013-]\s*/, '').replace(/\s*[\u2014\u2013-]$/, '').trim();
const wrap = (text) => {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if (!line) { line = w; continue; }
    if (line.length + 1 + w.length <= 42) line += ' ' + w;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  if (lines.length <= 2) return lines.join('\n');
  // Extremely rare: rebalance to two lines at the middle word.
  const mid = Math.ceil(words.length / 2);
  return words.slice(0, mid).join(' ') + '\n' + words.slice(mid).join(' ');
};
const fmt = (t) => {
  const ms = Math.max(0, Math.round(t * 1000));
  const h = String(Math.floor(ms / 3600000)).padStart(2, '0');
  const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, '0');
  const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
  const r = String(ms % 1000).padStart(3, '0');
  return `${h}:${m}:${s},${r}`;
};

const final = [];
for (let k = 0; k < cues.length; k++) {
  const c = cues[k];
  const text = cleanText(D.slice(c.a, c.b).map((d) => d.text).join(' '));
  if (!text) continue;
  let start = Math.max(0, c.start - 0.06);
  let end = c.end + 0.16;
  const next = cues[k + 1];
  if (next) end = Math.min(end, Math.max(start + 0.4, next.start - 0.06));
  if (end - start < 0.9) end = Math.min(start + 0.9, next ? next.start - 0.04 : start + 0.9);
  if (end <= start) end = start + 0.4;
  final.push({ start, end, text: wrap(text) });
}

const srt = final.map((c, k) => `${k + 1}\n${fmt(c.start)} --> ${fmt(c.end)}\n${c.text}\n`).join('\n');
writeFileSync(outPath, srt, 'utf8');

const low = anchors
  .map((a) => ({ k: a.k, script: units[a.k].raw, heard: a.h.text, sim: 1 - lev(units[a.k].norm, a.h.norm) / Math.max(units[a.k].norm.length, a.h.norm.length, 1) }))
  .filter((x) => x.sim < 0.62);
console.log(`[srt-align] ${final.length} cues · ${units.length} written units ↔ ${heard.length} heard words · ${anchors.length} anchors`);
if (low.length) console.log('[srt-align] fuzzy anchors:', low.slice(0, 12).map((x) => `${x.script}→${x.heard}`).join(' · '));
