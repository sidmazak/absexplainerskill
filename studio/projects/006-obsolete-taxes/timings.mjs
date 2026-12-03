// timings.mjs — episode 006 clock. The ONLY source of timing truth.
// Format: flat-icon-explainer (studio/REFERENCE-SPEC.md). No camera rail.
//
// WORD-ANCHORED VISUALS (binding, Dec 2026):
//   Every still/cut is anchored to the Whisper word at which its subject is
//   named. Chapter starts land on the spoken tax name, not on a TTS segment
//   boundary and not on an even grid. Every hold is <= MAX_HOLD (4.6 s); a
//   subject that runs longer gets a new angle/annotation or a new still.
//   The anchor phrases below are the contract; `anchor()` resolves them
//   against assets/vo-timings.whisper.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SEGS = JSON.parse(readFileSync(join(HERE, 'assets', 'segment-times.json'), 'utf8'));
const WHISPER = JSON.parse(readFileSync(join(HERE, 'assets', 'vo-timings.whisper.json'), 'utf8'));

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const BAND_H = 203;

const TAIL = 2.5;                 // clean end-card hold after the last word
const MAX_HOLD = 4.6;             // hard cap for any single still/graphic
const MIN_HOLD = 0.7;             // allow fast montage beats, never a flash

const VO_END = SEGS[SEGS.length - 1].end;
export const DUR = Math.round((VO_END + TAIL) * 1000) / 1000;
export const FRAMES = Math.round(DUR * FPS);

// ── the ten items, in VO order ─────────────────────────────────────────────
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

// ── word groups by TTS segment ────────────────────────────────────────────
const ALL_WORDS = WHISPER.segments.flatMap((s) => s.words || []);
const GROUPS = Array.from({ length: SEGS.length }, () => []);
{
  let seg = 0;
  for (const w of ALL_WORDS) {
    while (seg < SEGS.length - 1 && w.start > SEGS[seg].end - 0.02) seg++;
    GROUPS[seg].push(w);
  }
}

const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);

// One token list per segment: a Whisper "word" can normalise to several tokens
// ("card's" -> card, s; "-1850" -> 1850), each keeping the spoken start time.
const TOKENS = GROUPS.map((words) => {
  const out = [];
  for (const w of words) for (const tok of norm(w.word)) out.push({ tok, start: w.start });
  return out;
});

const ANCHOR_WARNINGS = [];

/** Resolve a phrase to the start time of its first word in a TTS segment. */
function anchor(seg, phrase) {
  const want = norm(phrase);
  if (!want.length) throw new Error(`empty anchor in seg ${seg}`);
  const toks = TOKENS[seg];
  if (!toks) throw new Error(`no words for seg ${seg}`);
  // exact token subsequence
  for (let i = 0; i + want.length <= toks.length; i++) {
    let ok = true;
    for (let k = 0; k < want.length; k++) {
      if (toks[i + k].tok !== want[k]) { ok = false; break; }
    }
    if (ok) return toks[i].start;
  }
  // fuzzy: best window starting on the same first token, tolerating one ASR slip
  let best = null;
  for (let i = 0; i < toks.length; i++) {
    if (toks[i].tok !== want[0]) continue;
    let k = 1, j = i + 1, skips = 0;
    while (k < want.length && j < toks.length && j < i + want.length + 5) {
      if (toks[j].tok === want[k]) { k++; j++; }
      else { skips++; j++; if (skips > 1) break; }
    }
    const score = k / want.length - skips * 0.05;
    if (!best || score > best.score) best = { score, start: toks[i].start, k };
  }
  if (best && best.k >= Math.ceil(want.length * 0.6)) {
    ANCHOR_WARNINGS.push(`anchor "${phrase}" seg ${seg} fuzzy -> ${best.start.toFixed(2)}s (${best.k}/${want.length})`);
    return best.start;
  }
  throw new Error(`[timings] anchor "${phrase}" not found in seg ${seg}`);
}

// ── shot definitions ──────────────────────────────────────────────────────
// Each shot: { at: '<spoken phrase>', seg?: <override>, dir?: <override>,
//              file: <1-based still index>, note, variant, flip }
// `variant` re-angles the SAME licensed still: wide | close | left | right |
// top | bottom. A graphic is original house vector art (no licence needed).
const SHOTS = {
  beard: { seg: 1, item: 0, shots: [
    { at: 'The beard tax', file: 3, note: 'a beard, taxed', variant: 'wide' },
    { at: 'Russia', dir: '01-beard', file: 12, note: 'Russia, 1698', variant: 'wide' },
    { at: 'Peter the Great', file: 1, note: 'Peter I', variant: 'wide' },
    { at: 'six foot eight', file: 2, note: 'six foot eight', variant: 'wide' },
    { at: 'dragged', file: 7, note: 'by the beard', variant: 'wide' },
    { at: 'decided', dir: '01-beard', file: 1, note: 'less medieval, more Amsterdam', variant: 'close' },
    { at: 'Amsterdam', dir: '01-beard', file: 2, note: 'more Amsterdam', variant: 'close' },
    { at: 'Court officials', file: 10, note: '60 rubles a year', variant: 'wide' },
    { at: 'Wealthy merchants', file: 10, note: '100 rubles', variant: 'close' },
    { at: 'peasants', file: 9, note: '2 half-kopecks', variant: 'wide' },
    { at: 'cover charge', file: 3, note: 'a cover charge for your face', variant: 'close' },
    { at: 'Police', file: 5, note: 'shaved by force', variant: 'close' },
    { at: 'the choice', file: 3, note: 'receipt or audience', variant: 'wide' },
    { at: 'beard token', file: 4, note: 'a beard token', variant: 'close' },
    { at: 'eagle', file: 8, note: 'an eagle one side', variant: 'wide' },
    { at: 'bottom half', file: 8, note: 'a face on the other', variant: 'right' },
    { at: 'slogan', file: 9, note: 'the beard is a superfluous burden', variant: 'close' },
    { at: 'passive', file: 4, note: 'stamped on money', variant: 'wide' },
    { at: 'sin', file: 5, note: 'shaving a sin', variant: 'wide' },
    { at: 'luxury', file: 3, note: '1772: a luxury item', variant: 'wide' },
    { at: "Peter didn't", file: 2, note: 'not just hair', variant: 'wide' },
    { at: 'Russian man', file: 6, note: 'what a man looked like', variant: 'close' },
    { at: 'admission', file: 3, note: 'admission for the face', variant: 'close' },
  ]},

  hat: { seg: 2, item: 1, shots: [
    { at: 'Hat tax', file: 1, note: 'Britain, 1784', variant: 'wide' },
    { at: 'Britain', file: 1, note: 'Britain, 1784', variant: 'close' },
    { at: 'war money', file: 8, note: 'war money', variant: 'wide' },
    { at: 'heads', file: 1, note: 'on men’s heads', variant: 'wide' },
    { at: 'dealer', file: 4, note: 'Dealer in Hats by Retail', variant: 'wide' },
    { at: 'revenue stamp', file: 6, note: 'a stamp inside', variant: 'close' },
    { at: 'Duty', file: 9, note: 'threepence under 4s', variant: 'wide' },
    { at: 'Up to', file: 8, note: 'two shillings above 12s', variant: 'close' },
    { at: 'rich men', file: 5, note: 'count the hat racks', variant: 'wide' },
    { at: 'poor men', file: 3, note: 'one or none', variant: 'wide' },
    { at: 'capital', file: 7, note: 'forgery: capital', variant: 'wide' },
    { at: 'hanged', file: 7, note: 'hanged for a label', variant: 'close' },
    { at: 'legible', file: 6, note: 'a hat became a document', variant: 'wide' },
    { at: 'document', file: 6, note: 'proof you paid', variant: 'close' },
    { at: 'energy', file: 1, note: 'every designer logo since', variant: 'close' },
    { at: 'subscription', file: 1, note: 'every subscription button ever', variant: 'wide' },
  ]},

  powder: { seg: 3, item: 2, shots: [
    { at: 'hair powder tax', file: 8, note: 'Britain, 1795', variant: 'wide' },
    { at: 'Britain', file: 8, note: 'hair powder', variant: 'close' },
    { at: 'flowery', file: 3, note: 'the floury stuff', variant: 'wide' },
    { at: 'register', file: 4, note: 'register at a stamp office', variant: 'wide' },
    { at: 'one guinea', file: 5, note: 'one guinea a year', variant: 'close' },
    { at: 'Exemptions', file: 1, note: 'royal family, clergy, soldiers', variant: 'wide' },
    { at: 'father', file: 7, note: 'two certificates, any number', variant: 'wide' },
    { at: 'covering', file: 7, note: 'a family discount', variant: 'close' },
    { at: 'First year', file: 6, note: '£200,000 in year one', variant: 'wide' },
    { at: 'By', file: 6, note: 'by 1812', variant: 'close' },
    { at: 'still paid', file: 6, note: '46,000 still paying', variant: 'wide' },
    { at: 'only', file: 6, note: '997 by 1855', variant: 'close' },
    { at: 'almost', file: 4, note: 'servants kept it alive', variant: 'close' },
    { at: 'wigs', file: 1, note: 'fashion moved on', variant: 'wide' },
    { at: 'hard', file: 2, note: 'made them look try-hard', variant: 'close' },
    { at: 'pigs', file: 2, note: 'reformers called them guinea-pigs', variant: 'wide' },
    { at: 'cool', file: 7, note: 'it changed what cool meant', variant: 'wide' },
  ]},

  window: { seg: 4, item: 3, shots: [
    { at: 'Window tax', file: 2, note: 'England, 1696', variant: 'wide' },
    { at: '1696', file: 4, note: '1696', variant: 'wide' },
    { at: 'Not', file: 7, note: 'not on light', variant: 'wide' },
    { at: 'Two shillings', file: 2, note: '2s per house', variant: 'close' },
    { at: 'every window', file: 2, note: 'every window above ten', variant: 'right' },
    { at: 'threshold', file: 3, note: '1766: threshold seven', variant: 'wide' },
    { at: 'Dairies', file: 8, note: 'dairy, cheese room, milkhouse', variant: 'wide' },
    { at: 'exempt', file: 8, note: 'exempt if clearly labelled', variant: 'close' },
    { at: 'which', file: 8, note: 'room names over the door', variant: 'top' },
    { at: 'A label', file: 8, note: 'a label that saved money', variant: 'bottom' },
    { at: 'bricking', file: 1, note: 'bricking up windows', variant: 'wide' },
    { at: 'rectangle', file: 1, note: 'a rectangle of brick', variant: 'close' },
    { at: 'Like', file: 1, note: 'holding its breath', variant: 'top' },
    { at: 'repealed', file: 5, note: 'repealed 1851', variant: 'wide' },
    { at: 'after', file: 5, note: 'after 150 years', variant: 'close' },
    { at: 'spreadsheet', file: 9, note: 'a housing stock by spreadsheet', variant: 'wide' },
    { at: 'point was light', file: 7, note: 'the point was light', variant: 'wide' },
  ]},

  hearth: { seg: 5, item: 4, shots: [
    { at: 'Hearth Tax', file: 7, note: '1662–1689', variant: 'wide' },
    { at: '1662', file: 2, note: '1662', variant: 'wide' },
    { at: 'Two shillings', file: 2, note: '2s a year', variant: 'close' },
    { at: 'Not every house', file: 6, note: 'every hearth', variant: 'wide' },
    { at: 'stop', file: 5, note: 'bricked up, sealed', variant: 'wide' },
    { at: 'People', file: 5, note: 'fireplaces sealed', variant: 'close' },
    { at: 'baker', file: 3, note: 'through a neighbour’s chimney', variant: 'close' },
    { at: '1684', file: 1, note: 'Churchill, Oxfordshire', variant: 'wide' },
    { at: 'destroyed', file: 1, note: 'twenty houses', variant: 'close' },
    { at: 'Collectors', file: 3, note: 'the right to enter', variant: 'wide' },
    { at: 'count', file: 6, note: 'count every hearth', variant: 'close' },
    { at: 'Parliament', file: 4, note: 'abolished 1689', variant: 'close' },
    { at: 'badge', file: 2, note: 'a badge of slavery', variant: 'close' },
    { at: 'exposing', file: 3, note: 'every man’s house entered', variant: 'wide' },
    { at: 'searched', file: 5, note: 'searched at pleasure', variant: 'wide' },
    { at: 'persons', file: 8, note: 'by persons unknown', variant: 'wide' },
    { at: 'Seven', dir: '04-window', file: 1, note: 'seven years later: windows', variant: 'wide' },
    { at: 'matters', file: 7, note: 'better manners', variant: 'wide' },
  ]},

  brick: { seg: 6, item: 5, shots: [
    { at: 'Brick Tax', file: 1, note: '1784–1850', variant: 'wide' },
    { at: '1850', file: 7, note: '1850', variant: 'close' },
    { at: 'Two shillings', file: 5, note: '2s 6d per thousand', variant: 'wide' },
    { at: 'rising', file: 5, note: '5s 10d by 1805', variant: 'close' },
    { at: 'Mode', file: 5, note: 'moulds stamped excise', variant: 'wide' },
    { at: 'Georgian', file: 5, note: 'the mark in reverse', variant: 'close' },
    { at: 'Manufacturers', file: 1, note: 'bigger bricks', variant: 'close' },
    { at: 'Wilkes', file: 7, note: 'Wilkes gob: 9¼ × 4¼ in', variant: 'bottom' },
    { at: 'In 1', file: 1, note: '1801: size capped', variant: 'close' },
    { at: 'government', file: 1, note: 'duty doubled on larger', variant: 'top' },
    { at: 'Builders', file: 6, note: 'timber, weatherboarding', variant: 'wide' },
    { at: 'mathematical', file: 8, note: 'mathematical tiles', variant: 'wide' },
    { at: 'because', file: 8, note: 'to fake a brick wall', variant: 'close' },
    { at: 'Industry', file: 1, note: 'small yards sold out', variant: 'wide' },
    { at: 'Repealed', file: 3, note: 'repealed 1850', variant: 'wide' },
    { at: 'didn’t', file: 1, note: 'it didn’t stop building', variant: 'close' },
    { at: 'changed', file: 9, note: 'what buildings were made of', variant: 'wide' },
    { at: 'pretended', file: 8, note: 'what they pretended to be', variant: 'wide' },
  ]},

  wallpaper: { seg: 7, item: 6, shots: [
    { at: 'Wallpaper tax', file: 2, note: '1712–1836', variant: 'wide' },
    { at: '1', file: 9, note: '1712', variant: 'wide' },
    { at: 'penny', file: 2, note: 'a penny per square yard', variant: 'close' },
    { at: 'rising', file: 2, note: 'a shilling by 1809', variant: 'right' },
    { at: 'on pattern', file: 4, note: 'tax on pattern, not paper', variant: 'wide' },
    { at: 'tax office', file: 4, note: 'the tax office decided', variant: 'close' },
    { at: 'Plain', file: 8, note: 'plain paper was untaxed', variant: 'wide' },
    { at: 'stenciled', file: 7, note: 'stencilled themselves, badly', variant: 'wide' },
    { at: 'democratized', file: 6, note: 'it democratised forgery', variant: 'wide' },
    { at: 'point', file: 3, note: 'make a room look expensive', variant: 'wide' },
    { at: 'optional', file: 9, note: 'the expensive version was optional', variant: 'close' },
    { at: 'cheapest', file: 8, note: 'the cheapest wall was plain', variant: 'close' },
    { at: 'ballished', file: 5, note: 'abolished 1836', variant: 'wide' },
    { at: 'habit', file: 3, note: 'pattern was something you added', variant: 'close' },
    { at: 'design', file: 1, note: 'the design brief had been delivered', variant: 'wide' },
  ]},

  cards: { seg: 8, item: 7, shots: [
    { at: 'playing card', file: 1, note: '1711–1960', variant: 'wide' },
    { at: '1960', file: 7, note: '1960', variant: 'wide' },
    { at: 'One card', file: 7, note: 'one card per pack', variant: 'wide' },
    { at: 'usually', file: 1, note: 'usually the ace of spades', variant: 'close' },
    { at: 'In', file: 2, note: 'the Stamp Office printed the ace', variant: 'wide' },
    { at: 'royal', file: 1, note: 'the royal coat of arms', variant: 'close' },
    { at: 'Foragers', file: 5, note: 'forgers were hanged', variant: 'wide' },
    { at: 'Richard', file: 5, note: 'Richard Harding, 1805', variant: 'close' },
    { at: 'forged', file: 5, note: 'executed for forged aces', variant: 'bottom' },
    { at: 'wrappers', file: 2, note: '1862: threepenny wrappers', variant: 'close' },
    { at: 'makers', file: 1, note: 'makers kept the ornate design', variant: 'wide' },
    { at: 'lasted', file: 2, note: 'the tax lasted until 1960', variant: 'wide' },
    { at: 'combined', file: 2, note: 'longer than the other three', variant: 'close' },
    { at: 'most ornate', file: 1, note: 'still the most ornate card', variant: 'close' },
    { at: 'tax office', file: 1, note: 'a place for its logo', variant: 'bottom' },
    { at: 'Every', file: 7, note: 'a receipt for 250 years', variant: 'wide' },
  ]},

  soap: { seg: 9, item: 8, shots: [
    { at: 'Soap tax', file: 8, note: '1640s–1853', variant: 'wide' },
    { at: '1', file: 8, note: '1640s', variant: 'close' },
    { at: 'Revenue', file: 5, note: 'equipment under lock and key', variant: 'wide' },
    { at: 'minimum', file: 9, note: 'one ton per boiling', variant: 'wide' },
    { at: 'factory', file: 9, note: 'not a cottage industry', variant: 'close' },
    { at: 'bathing', file: 6, note: 'bathing optional', variant: 'wide' },
    { at: 'class', file: 1, note: 'cleanliness as class marker', variant: 'wide' },
    { at: 'Repealed', file: 2, note: 'repealed 1853', variant: 'wide' },
    { at: 'advertised', file: 2, note: 'advertised as a necessity', variant: 'close' },
    { at: 'people', file: 3, note: 'sold the solution', variant: 'wide' },
    { at: 'The tax', file: 7, note: 'not just the price', variant: 'wide' },
    { at: 'clean', file: 3, note: 'clean as a personality trait', variant: 'close' },
  ]},

  salt: { seg: 10, item: 9, shots: [
    { at: 'salt tax', file: 4, note: 'British India, 1882', variant: 'wide' },
    { at: '1946', file: 6, note: '1882–1946', variant: 'wide' },
    { at: 'Raj', file: 5, note: 'the Raj monopolized salt', variant: 'wide' },
    { at: 'depots', file: 5, note: 'taxed salt from government depots', variant: 'close' },
    { at: 'luxury', file: 4, note: 'salt is not a luxury', variant: 'close' },
    { at: 'biological', file: 4, note: 'a biological requirement', variant: 'bottom' },
    { at: '1930', file: 1, note: '1930: Gandhi walked', variant: 'wide' },
    { at: '1882 Salt', file: 6, note: 'the 1882 Salt Act', variant: 'wide' },
    { at: 'Indian', file: 3, note: 'every Indian could see', variant: 'wide' },
    { at: 'March', file: 6, note: '12 March, Sabarmati', variant: 'close' },
    { at: '387', file: 6, note: '387 km, 24 days', variant: 'wide' },
    { at: 'April', file: 2, note: '6 April, Dandi', variant: 'wide' },
    { at: 'lump', file: 2, note: 'a lump of natural salt', variant: 'close' },
    { at: 'crime', file: 2, note: 'that was the crime', variant: 'bottom' },
    { at: '60', file: 3, note: '60,000 jailed', variant: 'close' },
    { at: 'Repealed', file: 1, note: 'repealed 1946', variant: 'wide' },
    { at: 'changed', file: 1, note: 'this changed a country', variant: 'close' },
    { at: 'ordinary', file: 3, note: 'because it was ordinary', variant: 'wide' },
    { at: 'It taxed', file: 4, note: 'the one thing everybody needed', variant: 'wide' },
  ]},
};

// ── build chapters ────────────────────────────────────────────────────────
const CHAPTER_ORDER = ['intro', 'beard', 'hat', 'powder', 'window', 'hearth', 'brick', 'wallpaper', 'cards', 'soap', 'salt', 'synthesis'];

function normaliseShot(def, sh) {
  const seg = sh.seg ?? def.seg;
  const start = anchor(seg, sh.at);
  if (sh.graphic) {
    return { kind: 'graphic', start, graphic: sh.graphic, stage: sh.stage || 1, note: sh.note || null };
  }
  const item = def.item != null ? ITEMS[def.item] : null;
  return {
    kind: 'still',
    start,
    dir: sh.dir || item?.dir || def.dir,
    still: (sh.file || 1) - 1,
    note: sh.note || null,
    variant: sh.variant || 'wide',
    flip: !!sh.flip,
    item,
  };
}

const built = [];
for (const key of CHAPTER_ORDER) {
  if (key === 'intro') {
    const end = anchor(1, 'The beard tax');
    built.push({
      id: 'CH01', kind: 'intro', label: 'Hook', start: 0, end,
      band: null, emblem: null, color: null,
      visuals: [{ kind: 'roster', start: 0, end, spots: [
        { t: 0.0, item: -1 },
        { t: 1.68, item: 0 },   // "face"
        { t: 2.68, item: 3 },   // "windows"
        { t: 3.36, item: 0 },   // "How about the beard?"
      ] }],
    });
    continue;
  }

  if (key === 'synthesis') {
    const start = anchor(11, 'So');
    const rosterEnd = anchor(12, 'None');
    const visuals = [
      { kind: 'roster', start, end: rosterEnd, anchors: [
        anchor(11, 'the beard tax made a face'),
        anchor(11, 'the hat tax made a hat'),
        anchor(11, 'the powder tax made a wig'),
        anchor(11, 'the window tax made light'),
        anchor(11, 'the hearth tax made warmth'),
        anchor(11, 'the brick tax made a wall'),
        anchor(11, 'the wallpaper tax made pattern'),
        anchor(11, 'the car tax made a game'),
        anchor(11, 'the soap tax made cleanliness'),
        anchor(11, 'the salt tax made survival'),
      ] },
      normaliseShot({ seg: 12, dir: '04-window' }, { at: 'None', file: 4, note: 'the laws said nothing', variant: 'wide' }),
      normaliseShot({ seg: 12, dir: '03-hair-powder' }, { at: 'They', file: 5, note: 'the price of one small thing', variant: 'close' }),
      normaliseShot({ seg: 12, dir: '04-window' }, { at: "That's", file: 1, note: 'the boring option, cheaper', variant: 'wide' }),
      normaliseShot({ seg: 13, dir: '04-window' }, { at: 'Look', file: 3, note: 'look around', variant: 'wide' }),
      normaliseShot({ seg: 13, dir: '04-window' }, { at: 'brick', file: 1, note: 'the bricked-up window', variant: 'wide' }),
      normaliseShot({ seg: 13, dir: '04-window' }, { at: 'plain', file: 6, note: 'the plain wall', variant: 'wide' }),
      normaliseShot({ seg: 13, dir: '08-cards' }, { at: 'stamped', file: 1, note: 'the stamped card', variant: 'close' }),
      normaliseShot({ seg: 13 }, { at: 'subscription', dir: '10-salt', file: 4, note: 'a feature you already own', variant: 'wide' }),
      normaliseShot({ seg: 13, dir: '04-window' }, { at: 'Somewhere', file: 9, note: 'the spreadsheet', variant: 'wide' }),
      { kind: 'end', start: anchor(14, 'The question'), end: 0 },
      { kind: 'series', start: anchor(15, 'More films'), end: 0 },
      { kind: 'cta', start: anchor(15, 'Hit like'), end: 0 },
    ];
    for (let i = 0; i < visuals.length - 1; i++) visuals[i].end = visuals[i + 1].start;
    visuals[visuals.length - 1].end = DUR;
    built.push({
      id: 'CH12', kind: 'synthesis', label: 'The Pattern', start, end: DUR,
      band: 'The Pattern', emblem: 'receipt', color: '#111111',
      visuals,
    });
    continue;
  }

  const def = SHOTS[key];
  const item = ITEMS[def.item];
  const shots = def.shots.map((s) => ({ ...normaliseShot({ ...def, item: def.item }, s), item }));
  const chapterStart = shots[0].start;
  for (let i = 0; i < shots.length; i++) shots[i].end = i + 1 < shots.length ? shots[i + 1].start : null;
  built.push({
    id: `CH${String(built.length + 1).padStart(2, '0')}`,
    kind: 'item', label: item.label, start: chapterStart, end: null,
    band: item.band, emblem: item.key, color: item.color, item,
    visuals: shots,
  });
}

// close each chapter at the next chapter's start
for (let i = 0; i < built.length; i++) {
  const next = built[i + 1];
  const end = next ? next.start : DUR;
  built[i].end = end;
  const last = built[i].visuals[built[i].visuals.length - 1];
  if (last.end == null || last.end > end) last.end = end;
  if (last.start > end + 1e-6) throw new Error(`${built[i].id} last visual starts after chapter end`);
}

// validation: every visual is ordered and no still/graphic exceeds MAX_HOLD
const problems = [];
for (const ch of built) {
  for (let i = 0; i < ch.visuals.length; i++) {
    const v = ch.visuals[i];
    if (!(v.end > v.start)) problems.push(`${ch.id} ${i}: end ${v.end} <= start ${v.start}`);
    const dur = v.end - v.start;
    if ((v.kind === 'still' || v.kind === 'graphic') && dur > MAX_HOLD + 1e-6) {
      problems.push(`${ch.id} ${i}: hold ${dur.toFixed(2)}s > ${MAX_HOLD}s (${v.note || v.kind})`);
    }
    if ((v.kind === 'still' || v.kind === 'graphic') && dur < MIN_HOLD - 1e-6) {
      problems.push(`${ch.id} ${i}: hold ${dur.toFixed(2)}s < ${MIN_HOLD}s (${v.note || v.kind})`);
    }
  }
}

export const CHAPTERS = built;
export const CUTS = CHAPTERS.flatMap((c) => c.visuals.slice(1).map((v) => v.start));
export const CHAPTER_STARTS = CHAPTERS.map((c) => c.start);

// 30 s preview sampler: one 2.5 s window per chapter
export const PREVIEW = [
  [1.0, 3.5],     // hook / roster
  [38.0, 40.5],   // beard token
  [76.8, 79.3],   // hat lining label
  [134.5, 137.0], // powder payers
  [183.4, 185.9], // window bricked up
  [223.1, 225.6], // hearth collectors
  [268.4, 270.9], // brick mathematical tiles
  [301.1, 303.6], // wallpaper stencils
  [345.3, 347.8], // card timeline
  [371.8, 374.3], // soap factory
  [421.2, 423.7], // salt lump
  [482.0, 484.5], // end card
];

export const T = {
  format: 'flat-icon-explainer',
  W, H, FPS, DUR, FRAMES,
  bandH: BAND_H,
  segments: SEGS,
  items: ITEMS,
  chapters: CHAPTERS,
  cuts: CUTS,
  chapterStarts: CHAPTER_STARTS,
  preview: PREVIEW,
  fadeIn: [0, 0],
  fadeOut: [0, 0],
  maxHold: MAX_HOLD,
  minHold: MIN_HOLD,
};

// write a human-readable plan for QC (not read by the renderer)
{
  const lines = [];
  for (const ch of CHAPTERS) {
    lines.push(`\n${ch.id}  ${ch.label}  ${ch.start.toFixed(2)}–${ch.end.toFixed(2)}  (${(ch.end - ch.start).toFixed(1)}s)`);
    for (const v of ch.visuals) {
      const d = (v.end - v.start).toFixed(2);
      const what = v.kind === 'still'
        ? `${v.dir}/${String(v.still + 1).padStart(2, '0')} ${v.variant || 'wide'}`
        : v.kind === 'graphic' ? `GRAPHIC ${v.graphic} stage ${v.stage}` : v.kind;
      lines.push(`  ${v.start.toFixed(2)}–${v.end.toFixed(2)}  ${d}s  ${what}  ${v.note || ''}`);
    }
  }
  writeFileSync(join(HERE, '_plan.txt'), lines.join('\n'), 'utf8');
  if (ANCHOR_WARNINGS.length) writeFileSync(join(HERE, '_anchor-warnings.txt'), ANCHOR_WARNINGS.join('\n'), 'utf8');
  if (problems.length) {
    writeFileSync(join(HERE, '_plan-problems.txt'), problems.join('\n'), 'utf8');
    console.error(`[timings] ${problems.length} timing problem(s) — see _plan-problems.txt`);
    for (const p of problems.slice(0, 20)) console.error('  ' + p);
  } else {
    console.log(`[timings] ${CHAPTERS.length} chapters, ${CUTS.length + CHAPTERS.length} visuals, all holds ${MIN_HOLD}–${MAX_HOLD}s`);
  }
  if (ANCHOR_WARNINGS.length) console.warn(`[timings] ${ANCHOR_WARNINGS.length} fuzzy anchor(s) — see _anchor-warnings.txt`);
}

export default T;
