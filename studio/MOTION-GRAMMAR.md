# MOTION-GRAMMAR.md — the studio's still-image motion law (v2)

**Binding for every image-led film** (flat-icon explainer and any format whose
picture is a sequence of stills/plates). Paper-world projects may keep the
legacy `stillMotion()` path, documented at the bottom.

The one implementation is `studio/engine/motion.mjs`. World files must not
hand-roll alpha/scale/clip math for stills.

---

## 1 · Why this exists

The old grammar was per-still and improvised: every still faded in and out over
its own window. That produced two structural defects:

- **44 dips to black per film** — a 0.4 s fade-out, a 0.28 s narration gap on
  black, then a 0.45 s fade-in. The picture was effectively absent for about a
  fifth of every cut.
- **No sequence** — every shot moved the same way, so a 9-minute film had no
  visual phrasing: no chapter openings, no emphasis, no quiet breath.

v2 fixes both by planning motion from the film's **structure** (chapter kind,
position, shot size) instead of decorating each still in isolation.

---

## 2 · The full-information contract (non-negotiable)

1. **Contain-fit.** `fit = min(stageW / imgW, stageH / imgH)`. The complete
   image is inside `1920 × 877` at every frame.
2. **Scale ≤ 1.0, always.** Push moves *toward* 1.0 (`0.97 → 1.0`), never past
   it. There is no zoom that crops.
3. **Drift lives in the letterbox slack.** `dx`/`dy` are clamped to
   `(stage − image) / 2`; when an image already fills an axis, that axis does
   not move. The subject can never leave frame.
4. **Every entry is a reveal of the whole plate**, never a crop of a detail.
5. **No image is ever static.** Every shot has entry motion plus a hold move
   (push/drift/focus) for its entire live window.
6. **No black frame between shots.** The outgoing plate holds at full opacity
   until the exact cut; the incoming plate is opaque on its first frame. The
   reveal supplies the transition.

---

## 3 · The preset bank

| preset | entry (reveal) | hold | when it is used | feel |
|---|---|---|---|---|
| `settle` | 0.34 s fade + 12 px settle | +1.2 % push | default evidence still; chapter closer | editorial, quiet authority |
| `push` | 0.40 s fade + 16 px settle | +3.0 % push | 2nd still of a chapter | documentary approach |
| `drift` | 0.36 s fade + 14 px settle | lateral drift inside slack | wide plates, long holds | living photograph |
| `iris` | 0.62 s circle opens on the subject | +1.4 % push | chapter opener / hook | lens focus, ceremonial |
| `wipe` | 0.56 s vertical band opens from the subject | +1.4 % push | chapter opener | newsroom sweep |
| `curtain` | 0.64 s black curtains part from the subject | +1.4 % push | chapter opener | theatre, storybook |
| `tear` | 0.60 s jagged edges rip outward, heal at 72 % | +1.4 % push | archival/print chapter opener | archival rip |
| `tilt` | 0.52 s card rotates flat (scale 0.88) | +1.4 % push | chapter opener, max once per film cycle | 3D card turn |
| `rack` | 0.78 s pre-blurred copy resolves to sharp | +1.2 % push | one portrait/artifact per chapter | focus pull |

Rules:

- **One signature reveal per item chapter**, rotating
  `curtain → wipe → tear → tilt → iris` by chapter index. Neighbouring chapters
  never share a signature.
- **Every item chapter gets exactly one `rack`**, on its portrait/artifact
  still (usually index 2). The `rack` is the chapter's "look closer" beat.
- **Alternate `push` / `drift`** on the remaining stills by chapter parity.
- **Close with `settle`** — the last still of a chapter is the quiet one.
- **Signature density ≤ 30 %** of all stills. If every shot is a hero reveal,
  none of them are.
- The synthesis/outro chapter uses `drift → settle → push` in order.

Planner API:

```js
import { planShot, buildStillTimeline, shotState } from '../../engine/motion.mjs';
const SHOTS = buildStillTimeline(T.chapters); // one planned shot per still
```

`planShot({ chapterKind, chapterIndex, index, count, hint, key })` returns
`{ preset, seed, hint, signature, feel, use, tier }`. `buildStillTimeline()`
attaches the live windows (`drawStart`, `drawEnd`, `holdOut`, `alphaIn`) and
must be the only source of those windows.

---

## 4 · Shot sequence (the phrasing)

A chapter is a sentence, not a pile of images:

```
[roster recap] → SIGNATURE (open) → PUSH/DRIFT (develop)
               → RACK (look closer) → PUSH/DRIFT (develop)
               → SETTLE (land)
```

- The signature is the chapter's opening gesture; it must complete inside
  0.9 s so the first narration word lands on a readable image.
- `rack` is placed on the still the narration treats as evidence; the blur
  resolves before the line that names it.
- The closing `settle` is deliberately quieter: the chapter exhales before the
  roster recap.
- **No two adjacent stills share a preset.** The audit fails on a repeat.
- `hint` (the clock's `shot`: wide/close/left/right/top) sets the reveal focus,
  so iris/wipe/curtain/tear open **on the subject**, never on a scan border.

---

## 5 · Timing contract

| phase | length | notes |
|---|---|---|
| reveal-in | 0.34–0.78 s (preset) | fully open + sharp by **0.9 s** after the cut |
| hold | remainder of the still's window | continuous, ≤ 3 % scale, drift inside slack |
| cut | 1 frame | outgoing holds at alpha ≥ 0.98 to the cut; incoming alpha 1 on first frame |
| chapter exit | 0.28 s fade under the recap | the recap covers the stage, so no black shows |

- Intra-chapter cuts are **hard cuts**. No cross-fade between two plates: it
  double-exposes two different shapes and reads as a mistake.
- The incoming plate starts on the same frame the outgoing ends. There is no
  uncovered interval.
- Notes/annotations enter after the image lands (`inU ≥ 0.82`) and leave with
  their image; they never outlive the cut.

---

## 5a · Refresh beats (retention, mandatory)

A long hold is never one unbroken move. `buildStillTimeline()` stamps
`plan.beats` on every still longer than `BEAT.minHold` (4.5 s), evenly spaced so
the gap between refresh events never exceeds **`BEAT.maxGap` (3.8 s)**:

```
n = ceil(span / 3.8) − 1      // at least one
beat_k = start + span · k / (n + 1)
```

Each beat is a **breath**: a 1.15 s smooth envelope that pulls the plate back
1 % (`BEAT.back`) and nudges it 5 px toward the shot's focal side
(`BEAT.nudge`), clamped to the letterbox slack. Pull-back only, so
`scale ≤ 1.0` always holds. This is what keeps the picture alive between
hard cuts without adding cuts, crops, or new text.

`studio/tools/pacing-audit.mjs` is the numeric gate: it counts still starts +
declared beats and fails any window whose refresh gap exceeds
`--max-gap` (default 4.2 s, giving sentence-gap headroom).

## 5b · Emotional colour map (image-led formats)

Every chapter declares a `mood` from `engine/presets.mjs → MOODS`
(`dread`, `longing`, `decay`, `mania`, `authority`, `anger`, `farce`, `grief`,
`resolve`, `neutral`). The world grades each plate through `moodFor(chapter.mood)`:

- a one-time `saturate / contrast / brightness` filter plus a ≤ 18 % multiply
  or soft-light tint, cached per `(still, mood)` so the render stays fast;
- the mood's `accent` colour owns the annotation's left edge bar.

The band stays white and the stage stays black — the colour lives in the
evidence and the annotation, never in the frame furniture (LAW 16).

---

## 6 · Application criteria (when to use what)

- **Signature reveals** are chapter furniture. Use them at chapter openers and
  the hook. Never mid-chapter — a second iris in the same chapter reads as a
  rewind.
- **`rack`** is for a still where looking closer is the point: a face, a
  document, an artifact. Do not rack a wide landscape.
- **`push`** builds attention; use it on the still that carries the argument.
- **`drift`** is for long holds on wide plates. If the image has no lateral
  slack (tall portrait filling the stage height), drift degenerates to a tiny
  push by design — that is correct, not a bug.
- **`tilt`** is the only perspective move. Once per rotation, never twice in a
  row, never on text-bearing plates.
- **`settle`** is the default. When in doubt, settle.
- **Sheen** is a surface cue for prints/paper, once, after landing. It is off
  for `rack` and `push`.

---

## 7 · The gate

```bash
bun studio/tools/motion-audit.mjs --project studio/projects/<slug>
```

It imports the clock and the planner and fails (exit 1) on:

- unknown preset / missing feel line
- scale > 1.0 at any sampled frame
- drift beyond the actual letterbox slack
- alpha outside 0..1, or a non-opaque first frame
- reveal not open / focus not resolved by 0.9 s
- outgoing plate dimmed before the cut
- an uncovered interval between intra-chapter stills
- adjacent preset repeats
- signature density outside 8–35 %

Prints `MOTION AUDIT OK` with the preset census. Run it before `--sheet`,
`--preview`, and the full render (Definition of Done 4h).

The retention gate runs beside it:

```bash
bun studio/tools/pacing-audit.mjs --project studio/projects/<slug>
```

It checks clock coverage (no dead-air window), every chapter's mood against
`MOODS`, readable holds (`--min-hold` 1.6 s), and the refresh gap
(`--max-gap` 4.2 s). Prints `PACING AUDIT OK` with per-chapter pace and mood.

QC stills: at every cut, render the frame **before** the cut and the first two
frames **after** it; confirm the outgoing is full, the incoming is present, and
no frame is black. At every signature, render entry/mid/land.

---

## 8 · HyperFrames boundary (Tier B, optional)

Canvas remains the director and renderer. HyperFrames may be used **only** to
pre-render a hero effect (a shader-like transition, a particle flourish) to a
PNG frame sequence, which the canvas composites inside a beat's window:

```bash
# once, off-line, never in the film build
hyperframes render fx/<name>.html --fps 30 --frames 90 --out assets/fx/<name>/
```

`studio/engine/fx.mjs` loads `frames/f_%05d.png` + `meta.json` and exposes
`drawFx(ctx, seq, localT, rect)`. Constraints:

- The FX must not contain the film's typography, band, roster, emblems, clock,
  captions or end cards. Those are canvas-owned.
- The FX must be full-frame-safe: no crop of the underlying still, no safe-area
  breach, no on-frame credit text.
- The FX is a garnish: ≤ 2 uses per film, ≤ 1.2 s each, and the film must read
  correctly with the FX layer removed.
- Measured cost (Dec 2026): canvas 120 frames in 3.9 s vs HyperFrames 60 frames
  in 47 s (~24× slower). Never move the skeleton or the whole film to it.

---

## 9 · Legacy path (paper world)

`stillMotion(t, start, end, { anim, shake })` is frozen for projects that
already call it (003 and earlier). Do not extend it. New image-led work uses
`buildStillTimeline()` + `shotState()`; paper-world work may keep the legacy
reveal. The `MOTION_VERSION` export is `2`.

---

## 10 · Defect list (banned)

- static still at any frame
- zoom past 1.0, or any pan that crops the plate
- cross-fade between two different plates / double exposure
- fade to black between stills
- reveal that opens on a scan border instead of the subject
- two signature reveals in one chapter
- three or more `rack`s in one chapter
- annotation that outlives its image or sits < 60 px from the stage edge
- handwriting motion math in a world file instead of calling `shotState()`
