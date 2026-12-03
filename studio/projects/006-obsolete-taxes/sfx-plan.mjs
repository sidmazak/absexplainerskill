// sfx-plan.mjs — episode 006 sound design. All placement derives from the
// project clock (timings.mjs) so SFX can never drift from picture.
// Flat format: a soft paper tick at each hard cut (≤ −12 dB), a chapter-entry
// marker, a light transition tick on the roster cards, and a page-turn
// at every roster→chapter transition. No wall-to-wall FX.
import { T } from './timings.mjs';
import { paperSlap, thud, whoosh, paperDropWhump, ping, pageTurn } from '../../engine/sfx.mjs';

export function sfxEvents() {
  const E = [];
  const at = (t, make, gain = 1, pan = 0) => { if (t > 0) E.push({ t, make, gain, pan }); };

  // Every hard cut gets a soft paper tick (spec §6: ≤ −12 dB). Alternate the
  // texture so the ear does not latch onto a metronome: slap / drop / ping.
  const textures = [paperSlap, paperDropWhump, ping];
  T.cuts.forEach((t, i) => at(t, textures[i % textures.length], 0.10, ((i % 5) - 2) * 0.25));

  // Chapter-entry accents — one soft marker each, under the band change.
  T.chapterStarts.forEach((t, i) => {
    if (i === 0) return; // the opener starts on the roster at t=0
    at(t, i % 2 ? ping : paperSlap, 0.16, 0);
  });

  // Page-turn SFX at every roster→next-zone transition — and only there.
  // The roster is the opener (→ first chapter) and the synthesis recap (→ the
  // closing stills); chapters themselves cut straight in on the tax name.
  T.chapters.forEach((ch) => {
    ch.visuals.forEach((v, i) => {
      if (v.kind !== 'roster') return;
      const next = ch.visuals[i + 1];
      if (next) at(next.start, () => pageTurn(), 0.38, 0);
    });
  });

  // Opening stamp under the first roster card.
  at(0.18, () => thud(), 0.35, 0);

  // Final end-card arrival: a soft whoosh into the question.
  const endV = T.chapters[T.chapters.length - 1].visuals.find((v) => v.kind === 'end');
  if (endV) at(endV.start - 0.12, () => whoosh(0.8), 0.28, 0);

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
    gain: 0.34,
    fadeIn: 0.8,
    fadeOut: 1.8,
    swell: { at: 481.6, dur: 2.0, gain: 1.22 },
  };
}
