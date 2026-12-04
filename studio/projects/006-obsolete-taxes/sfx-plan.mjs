// sfx-plan.mjs — episode 006 sound design. All placement derives from the
// project clock (timings.mjs) so SFX can never drift from picture.
// Flat format: page-turn on intra-topic image/asset transitions only; soft bell
// on scene/topic (chapter) transitions only. No SFX stacking/delay.
import { T } from './timings.mjs';
import { thud, whoosh, pageTurn, ping } from '../../engine/sfx.mjs';

function assetKey(v) {
  if (!v) return 'none';
  if (v.kind === 'still') return `still:${v.dir}:${v.still}`;
  if (v.kind === 'roster') return `roster:${(v.items || []).map(i => i.key).join(',')}`;
  if (v.kind === 'graphic') return `graphic:${v.name || 'g'}`;
  if (v.kind === 'series') return 'series';
  if (v.kind === 'cta') return 'cta';
  if (v.kind === 'end') return 'end';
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

  // Intra-topic image/asset transitions only: soft page-turn when asset actually changes.
  for (const ch of T.chapters) {
    for (let i = 1; i < ch.visuals.length; i++) {
      const prev = ch.visuals[i - 1];
      const cur = ch.visuals[i];
      if (assetKey(prev) === assetKey(cur)) continue;
      const t = cur.start;
      at(t, () => pageTurn(), 0.045, ((i % 5) - 2) * 0.05, 'page');
    }
  }

  // Scene/topic transitions (chapter boundaries): soft bell, no page-turn stack.
  T.chapterStarts.forEach((t, i) => {
    if (i === 0) return; // opener handled separately
    at(t, () => ping(880, 0.9), 0.07, 0, 'bell');
  });

  // Rare special-moment accent: opening stamp only.
  at(0.18, () => thud(), 0.24, 0, 'thud');

  // Final end-card arrival: a soft whoosh into the question.
  const endV = T.chapters[T.chapters.length - 1].visuals.find((v) => v.kind === 'end');
  if (endV) at(endV.start - 0.12, () => whoosh(0.8), 0.22, 0, 'whoosh');

  return E;
}

// MUSIC LAW — one real classical bed: The Open Goldberg Variations, BWV 988,
// Kimiko Ishizaka (piano). Composition PD (Bach, d.1750); performance dedicated
// CC0. Bed runs the full film, ducked under VO, fades in/out, slight swell
// under the closing question.
export function musicBed() {
  return {
    path: 'assets/music/bed.ogg',
    trimLead: true,
    trimTo: T.DUR,
    gain: 0.15,
    fadeIn: 0.8,
    fadeOut: 1.8,
    swell: { at: 481.6, dur: 2.0, gain: 1.22 },
  };
}
