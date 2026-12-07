// _gen_timings.mjs — build 008's clock from the VO segment times.
// One still per VO sentence (short sentences merge), roster recap at each
// chapter start, roster question + end card + CTA for the close.
import { readFileSync, writeFileSync } from 'node:fs';

const SEGS = JSON.parse(readFileSync('assets/segment-times.json', 'utf8'));
const MANIFEST = JSON.parse(readFileSync('assets/stills/manifest.json', 'utf8')).manifest;
const FPS = 30;
const BAND_H = 203;
const TAIL = 6.5;
const VO_END = SEGS[SEGS.length - 1].end;
const DUR = Math.round((VO_END + TAIL) * 1000) / 1000;
const FRAMES = Math.round(DUR * FPS);

const ITEMS = [
  { key: 'murrey', dir: '01-murrey', band: 'Murrey: A Stained Word', label: 'Murrey', color: '#6E2233' },
  { key: 'watchet', dir: '02-watchet', band: 'Watchet: Berry, Not Port', label: 'Watchet', color: '#8FB3CE' },
  { key: 'gridelin', dir: '03-gridelin', band: 'Gridelin: Grey of Flax', label: 'Gridelin', color: '#9A93A6' },
  { key: 'filemot', dir: '04-filemot', band: 'Filemot: Dead Leaf', label: 'Filemot', color: '#8C6B33' },
  { key: 'isabella', dir: '05-isabella', band: 'Isabella: The Queen Myth', label: 'Isabella', color: '#D9C6A3' },
  { key: 'puce', dir: '06-puce', band: 'Puce: The Flea Colour', label: 'Puce', color: '#7A3B4A' },
  { key: 'mazarine', dir: '07-mazarine', band: 'Mazarine: Cardinal Blue', label: 'Mazarine', color: '#1E2F6E' },
  { key: 'solferino', dir: '08-solferino', band: 'Solferino: Battle Colour', label: 'Solferino', color: '#A62B4E' },
  { key: 'mummy', dir: '09-mummy', band: 'Mummy Brown: Real Pigment', label: 'Mummy', color: '#6B4A2E' },
  { key: 'amaranth', dir: '10-amaranth', band: 'Amaranth: Unfading', label: 'Amaranth', color: '#7E1F3C' },
];

const NOTES = {
  murrey: "* heraldry's least enforceable rule",
  watchet: '* the town is innocent',
  gridelin: '* flax had a whole era and we missed it',
  filemot: '* the leaf is the receipt',
  isabella: '* the queen is decoration',
  puce: '* a flea walked so fashion could run',
  mazarine: '* the cardinal may be innocent',
  solferino: '* the receipt is a battlefield',
  mummy: '* yes, actually',
  amaranth: '* eternity, but make it washable',
};

const VARIANTS = ['wide', 'close', 'left', 'right', 'top', 'bottom'];
const LAST_STILL = { isabella: 0, puce: 1, solferino: 0, mummy: 4 };

function stillsFor(dir) {
  return MANIFEST.filter((m) => m.chapter === dir).sort((a, b) => a.index - b.index).map((m) => m.index - 1);
}

// Merge segment boundaries so no window is shorter than MIN.
function windows(segs, MIN = 1.8) {
  const out = [];
  let cur = { start: segs[0].start, end: segs[0].end };
  for (let i = 1; i < segs.length; i++) {
    if (cur.end - cur.start < MIN) {
      cur.end = segs[i].end;
    } else {
      out.push(cur);
      cur = { start: segs[i].start, end: segs[i].end };
    }
  }
  out.push(cur);
  return out;
}

const groups = [];
for (const s of SEGS) {
  if (!groups.length || groups[groups.length - 1].chapter !== s.chapter) {
    groups.push({ chapter: s.chapter, segs: [s] });
  } else {
    groups[groups.length - 1].segs.push(s);
  }
}

const chapters = [];
const hook = groups.find((g) => g.chapter === 'hook');
const hookEnd = groups[1].segs[0].start;
chapters.push({
  id: 'CH01', kind: 'intro', label: 'Hook', start: 0, end: hookEnd,
  band: null, emblem: null, color: null,
  visuals: [{ kind: 'roster', start: 0, end: hookEnd, allBright: true }],
});

let chNo = 2;
for (const item of ITEMS) {
  const g = groups.find((x) => x.chapter === item.key);
  const segs = g.segs;
  const start = segs[0].start;
  const nextItem = ITEMS[ITEMS.indexOf(item) + 1];
  const nextGroup = nextItem ? groups.find((x) => x.chapter === nextItem.key) : groups.find((x) => x.chapter === 'synthesis');
  const end = nextGroup.segs[0].start;
  const stills = stillsFor(item.dir);
  const visuals = [];

  let windowsList;
  if (segs[0].dur >= 3.2) {
    const recapEnd = Math.min(segs[0].start + 1.1, segs[0].end - 1.0);
    visuals.push({ kind: 'recap', start, end: recapEnd, itemIndex: ITEMS.indexOf(item) });
    const rest = segs.map((s, i) => ({ start: i === 0 ? recapEnd : s.start, end: s.end }));
    windowsList = windows(rest);
  } else {
    visuals.push({ kind: 'recap', start, end: segs[0].end, itemIndex: ITEMS.indexOf(item) });
    windowsList = windows(segs.slice(1));
  }

  let si = 0;
  for (const w of windowsList) {
    const noteAt = Math.min(2, windowsList.length - 1);
    const isLast = si === windowsList.length - 1;
    visuals.push({
      kind: 'still',
      start: Math.round(w.start * 1000) / 1000,
      end: Math.round(w.end * 1000) / 1000,
      dir: item.dir,
      still: isLast && LAST_STILL[item.key] != null ? LAST_STILL[item.key] : stills[si % stills.length],
      note: si === noteAt ? NOTES[item.key] : null,
      variant: VARIANTS[si % VARIANTS.length],
      flip: si % 2 === 1,
    });
    si++;
  }

  chapters.push({
    id: 'CH' + String(chNo++).padStart(2, '0'),
    kind: 'item', label: item.label, start, end,
    band: item.band, emblem: item.key, color: item.color,
    item, visuals,
  });
}

// synthesis: question roster, colour-trade stills, item-name roster recap,
// then end card + CTA
const syn = groups.find((g) => g.chapter === 'synthesis').segs;
const synStart = syn[0].start;
const synStills = stillsFor('11-synthesis');
const visuals = [];
visuals.push({ kind: 'roster', start: synStart, end: syn[1].end, allBright: true });

// S60..S64 — the four receipt families
const synWins = windows(syn.slice(2, 7), 2.4);
let si = 0;
for (const w of synWins) {
  visuals.push({
    kind: 'still', start: w.start, end: w.end,
    dir: '11-synthesis', still: synStills[si % synStills.length],
    note: si === 1 ? '* the receipt is the product' : null,
    variant: VARIANTS[si % VARIANTS.length], flip: si % 2 === 1,
  });
  si++;
}

// S65 + S66 — the roster names every item in order (anchors from VO text).
const s65 = syn.find((s) => s.id === 'S65');
const s66 = syn.find((s) => s.id === 'S66');
const NAMES = ['Murrey', 'Watchet', 'Gridelin', 'Filemot', 'Isabella', 'Puce', 'Mazarine', 'Solferino', 'Mummy', 'Amaranth'];
const anchors = [];
for (const [seg, names] of [[s65, NAMES.slice(0, 5)], [s66, NAMES.slice(5)]]) {
  const text = seg.label;
  for (const n of names) {
    const at = text.toLowerCase().indexOf(n.toLowerCase());
    anchors.push(Math.round((seg.start + seg.dur * (Math.max(0, at) / text.length)) * 1000) / 1000);
  }
}
visuals.push({
  kind: 'roster', start: s65.start, end: s66.end,
  anchors, releaseAt: Math.round((s66.end + 0.2) * 1000) / 1000,
});

// S67 + S68 — paint chips and the ask
const tailWins = windows(syn.slice(9, 11), 2.4);
si = 0;
for (const w of tailWins) {
  visuals.push({
    kind: 'still', start: w.start, end: w.end,
    dir: '11-synthesis', still: synStills[(si + 3) % synStills.length],
    note: null, variant: VARIANTS[(si + 3) % VARIANTS.length], flip: si % 2 === 0,
  });
  si++;
}

const last = syn[syn.length - 1];
const endStart = last.start;
const endEnd = Math.round((last.end + 1.4) * 1000) / 1000;
visuals.push({ kind: 'end', start: endStart, end: endEnd });
visuals.push({ kind: 'cta', start: endEnd, end: DUR });

chapters.push({
  id: 'CH' + String(chNo++).padStart(2, '0'),
  kind: 'synthesis', label: 'Synthesis', start: synStart, end: DUR,
  band: 'What the Words Cost', emblem: null, color: null, visuals,
});

const cuts = [];
for (const c of chapters) {
  for (const v of c.visuals) {
    if (v.kind === 'cta') continue;
    if (v.start > 0.001) cuts.push(v.start);
  }
}
const uniq = [...new Set(cuts.map((t) => Math.round(t * 1000) / 1000))].sort((a, b) => a - b);

const preview = [[0.8, 3.3]];
for (const c of chapters) {
  if (c.kind === 'item') preview.push([Math.round((c.start + 1.3) * 100) / 100, Math.round((c.start + 3.8) * 100) / 100]);
}
preview.push([Math.round((synStart + 0.2) * 100) / 100, Math.round((synStart + 2.7) * 100) / 100]);
preview.push([Math.round((endStart + 0.3) * 100) / 100, Math.round((endStart + 2.8) * 100) / 100]);

const J = (x) => JSON.stringify(x, null, 2);
const out = `// timings.mjs — 008 clock. Single source of timing truth.
// Generated from assets/segment-times.json by _gen_timings.mjs.
// Hard cuts; one licensed still per VO sentence (short sentences merge);
// roster recap at every chapter start; roster question + end card + CTA close.
export const FPS = ${FPS}; export const W = 1920; export const H = 1080; export const BAND_H = ${BAND_H};
const TAIL = ${TAIL}; const VO_END = ${VO_END}; export const DUR = ${DUR}; export const FRAMES = ${FRAMES};
export const ITEMS = ${J(ITEMS)};
export const CHAPTERS = ${J(chapters)};
export const CUTS = ${J(uniq)};
export const CHAPTER_STARTS = ${J(chapters.map((c) => c.start))};
export const PREVIEW = ${J(preview)};
export const T = { format: 'flat-icon-explainer', W, H, FPS, DUR, FRAMES, bandH: BAND_H, segments: ${J(SEGS)}, items: ITEMS, chapters: CHAPTERS, cuts: CUTS, chapterStarts: CHAPTER_STARTS, preview: PREVIEW, fadeIn: [0, 0], fadeOut: [0, 0], maxHold: 9.0, minHold: 1.8 };
export default T;
`;
writeFileSync('timings.mjs', out);
console.log('DUR', DUR, 'FRAMES', FRAMES, 'chapters', chapters.length, 'cuts', uniq.length, 'preview', preview.length);
for (const c of chapters) console.log(c.id, c.kind, c.label, c.start.toFixed(2), c.end.toFixed(2), c.visuals.length);
