// sfx-plan.mjs — this film's sound score. Reads the SAME clock T as
// world.mjs. Default: soft page-turn on intra-topic image/asset transitions
// only when the displayed asset actually changes; soft bell/ping on scene/topic
// (chapter) transitions. No per-cut blink/ping stacks, no transition delay.
import { T } from './timings.mjs';
import { thud, whoosh, pageTurn, ping } from '../../engine/sfx.mjs';

function assetKey(v) {
  if (!v) return 'none';
  if (v.kind === 'still') return `still:${v.dir}:${v.still}`;
  if (v.kind === 'roster') return `roster:${(v.items || []).map((i) => i.key).join(',')}`;
  if (v.kind === 'graphic') return `graphic:${v.name || 'g'}`;
  return `${v.kind || 'v'}`;
}

export function sfxEvents() {
  const E = [];
  const seen = new Set();
  const at = (t, make, gain = 1, pan = 0, key = '') => {
    if (t <= 0.001) return;
    const k = `${t.toFixed(3)}|${key || make.name || 'sfx'}`;
    if (seen.has(k)) return;
    seen.add(k);
    E.push({ t, make, gain, pan });
  };

  for (const ch of (T.chapters || [])) {
    for (let i = 1; i < ch.visuals.length; i++) {
      const prev = ch.visuals[i - 1], cur = ch.visuals[i];
      if (assetKey(prev) === assetKey(cur)) continue;
      at(cur.start, () => pageTurn(), 0.045, ((i % 5) - 2) * 0.05, 'page');
    }
  }
  (T.chapterStarts || []).forEach((t, i) => { if (i > 0) at(t, () => ping(880, 0.9), 0.07, 0, 'bell'); });

  at(0.18, () => thud(), 0.24, 0, 'thud');
  if (T.fadeOut) at(T.fadeOut[0] - 0.3, () => whoosh(0.8), 0.22, 0, 'whoosh');
  const endV = (T.chapters || []).flatMap((c) => c.visuals).find((v) => v.kind === 'end');
  if (endV) at(endV.start - 0.12, () => whoosh(0.8), 0.22, 0, 'whoosh-end');
  return E;
}

// music bed hook — null until you drop a PD/CC0 recording into assets/music/
export function musicBed() {
  return null; // e.g. { path: 'assets/music/bed.ogg', trimTo: T.DUR, gain: 0.15, fadeIn: 0.8, fadeOut: 1.5 }
}
