# REACTIONS - the reaction grammar (LAW 23)

Binding technical spec for real reaction clips in Opuscar films. The sourcing
workflow lives in `.agents/skills/reaction-sourcing/SKILL.md`; this file is the
schema, the clock contract and the integration recipe.

A reaction is a **real, licensed video clip** of a human or character
reacting, used as a brief punctuation mark on a narration beat. It is never a
self-drawn card, a text sticker, an AI-generated clip, or a full-screen
takeover without its own audio.

---

## 1. Hard limits

| Rule | Value |
|---|---|
| Maximum on screen | **4.0 s** - audit fails above this |
| Target | **3.0 s** |
| Minimum | 1.2 s |
| Overlay | **always muted** - any clip can be an overlay once its audio is stripped |
| Full-frame | only when the clip's **dialogue is the point**, inside a real VO gap |
| Narration under a full-frame clip | paused |
| Overlay audio | never prepared, never mixed (`reaction-prep` deletes `audio.wav`) |
| Starts | **>=6 s apart** in per-image mode, one per still/image beat where it fits; density target ~9 s per reaction; <=60 per 10 min |
| Full-frame clips | <=2 per 10 min |
| Opening / closing | opener hook may land at **3-5 s** so the viewer knows reactions exist (deliberate early-hook exemption); no reaction in the last 20 s |
| Anchor | VO segment boundary, chapter start, or **visual/still start** (per-image/transition mode) |
| Same clip | never twice |
| Same overlay side | never twice in a row |
| On-frame text | none |

A film may ship zero reactions if no suitable real clip exists. A fake
reaction is never the fallback.

---

## 2. Project schema - `reactions.mjs`

Every project that uses reactions owns two exports.

```js
// reactions.mjs
export const CLIPS = {
  'clip-id': {
    source: 'assets/reactions/clip-id/source.mp4',
    page: 'https://vlipsy.com/clips/<slug>-<hashid>',
    title: 'Clip title',
    performer: 'Performer / work',
    lane: 'commentary',
    license: 'Vlipsy public preview - brief transformative commentary/reaction; source page + CDN URL recorded; no endorsement implied',
    in: 0.4,             // source in-point (seconds)
    dur: 2.8,            // shown duration, <= 4.0
    hasAudio: true,
    fps: 30,
    focusX: 0.5,         // overlay crop focus
    focusY: 0.42,
  },
};

export const REACTIONS = {
  version: 1,
  plan: [
    {
      id: 'rx-hysteria-what',
      clip: 'clip-id',
      mode: 'full',                    // overlay | full
      anchor: { seg: 'S09', edge: 'end' },
      offset: 0.15,                    // overlay only, 0..0.6
      dur: 2.6,
      side: 'right',                   // overlay only: left | right
      lane: 'high',                    // overlay only: high | mid
      audio: true,                     // full: true; overlay: false
      why: 'The diagnosis question lands; disbelief is the punchline.',
    },
  ],
};
```

The plan is the creative contract. The clock generator turns it into
`T.reactions` (absolute windows) and `T.reactionGaps` (VO pauses); those are
the only things the renderer and audio builder read.

---

## 3. Clock and VO gaps

Full-frame reactions pause narration. The pause is baked into the clock, not
applied by the mixer after the fact.

`engine/reactions.mjs`:

```js
applyVoGaps(segments, reactionGaps(REACTIONS))
// -> { segments, gaps, shift }
```

For every full reaction:

```
natural = next.start - seg.end              // existing pause, usually ~0.28 s
insert  = max(0, lead + dur + tail - natural)
start   = seg.end + lead + previous_shifts
end     = start + dur
next.start += insert
```

Defaults: `lead = 0.15`, `tail = 0.25`. The reaction starts 0.15 s after the
punchline and narration resumes 0.25 s after the clip. The natural pause is
reused, so the clip never overlaps a syllable.

`_gen_timings.mjs` applies the gaps before building visuals, so every still,
chapter and cut after a gap shifts with the narration. `audio.mjs` inserts the
same silence into the VO track and mixes the clip audio into the gap.

**Never** add a gap in `audio.mjs` without regenerating `timings.mjs`, and
never hand-edit one without the other.

---

## 4. Resolving anchors

```js
resolveReactions(REACTIONS, T.segments, T.reactionGaps)
// -> [{ ...entry, start, end, gap }]
```

- `anchor.edge = 'end'` - the reaction answers the line that just finished.
- `anchor.edge = 'start'` - the reaction opens the new thought (overlay only).
- Full-frame entries always use `'end'`; the gap is their window.

`T.reactions` is written into `timings.mjs`, so picture, audio and audit all
read one array.

---

## 5. Geometry

Stage: `x=0, y=203, w=1920, h=877`. Band is never covered.

### Overlay (always muted)

- Rounded card **~560 x 340** design px (corner radius ~22).
- `side`: `right` (default) or `left`; `lane`: `high` (default) or `mid`.
- **72 px** from the stage side edge, **56 px** below the stage top in the high lane (inside the outer 60 px safe band).
- Bottom-left is reserved for the `*` annotation: low-left never exists.
- **No border, frame, ring or keyline.** Soft drop shadow + a subtle inner vignette only, so the video meets the card cleanly.
- **Native 16:9 source.** A 4:3 or 2.39:1 preview arrives pillarboxed/letterboxed with baked black bars. Inside the card those bars read as a frame, and they cannot be cropped away because the source mark sits in the padding. Reject padded sources; use a native 16:9 clip (edge padding <= 8 px, measured on extracted frames).
- **Source mark.** Vlipsy's bottom-left `VLIPSY` preview mark is inherent to every reachable rendition (the `480p` and `480p-watermark` files are byte-identical). It is part of the source: accept it, disclose it in the credits row/`PROJECT.md`, and **never crop or paint over it**. Third-party watermarks, channel handles and burned-in captions remain rejects.
- In: **~0.32 s** smooth fade + scale (0.965 -> 1.0) + small slide, rotation settle.
- Hold: solid and readable (no ghost echo, no flicker).
- Out: **~0.32 s** smooth fade/slide. The still underneath keeps holding; the next image/transition follows immediately.
- Audio muted; VO continues.

### Full-frame (audio)

- Contain-fit inside the stage; complete image visible, black pillars are
  part of the look.
- 0.10 s fade from black at the head, hold to the cut, no fade out.
- The still underneath is already holding; at the gap end the picture cuts
  back to it. No black frame, no double exposure.
- Clip audio at dialogue level in the VO bus (music ducks normally).

---

## 6. Renderer integration

`world.mjs`:

```js
import { ReactionClipStore, drawReaction } from '../../engine/reactions.mjs';
import { CLIPS } from './reactions.mjs';

const STORE = new ReactionClipStore(CLIPS, HERE);
export async function prepare(frame0, frame1) {
  // returns release(): call it when this render window is done
  return STORE.prepare(frame0 / T.FPS, frame1 / T.FPS, T.reactions || []);
}

// inside drawFrame, AFTER the visual switch (so roster/opener stills draw too):
const rx = (T.reactions || []).find((r) => t >= r.start && t < r.end);
if (rx) drawReaction(ctx, rx, t, STORE.frameAt(rx.clip, t, rx), stageRect);
```

Renderers must call `prepare(start, end)` before a chunk or a still. The
window is **ref-counted**: `prepare()` returns a `release()` that the renderer
calls when the chunk finishes, and a clip unloads only when no live window
still needs it. Without the release round-trip, parallel chunk workers evict
each other's clips mid-draw and the master loses cards that stills render
correctly (AGENTS.md incident log; `engine/reactions.mjs`).

`buildlib.renderChunks(..., { prepare })`, `render.mjs chunk` and
`render.mjs still` pass the hook through. A still render at `t` should call
`prepare(t * FPS - 1, t * FPS + 1)` first.

---

## 7. Audio integration

`audio.mjs`:

1. Build the gapped VO from `assets/vo-parts/vo.wav`:
   split at each `T.reactionGaps[i].at`, insert `insert` seconds of silence,
   concat.
2. Overlay `assets/reactions/<clip>/audio.wav` at `gap.start` for `gap.dur`
   with `amix normalize=0`.
3. Pass the resulting track to `mixVoWithBus` as the VO. The music bed ducks
   under the whole VO bus, including reaction dialogue.
4. Never put a reaction's audio in the SFX bus - it is dialogue, not an
   effect.

`reaction-prep.mjs` trims and normalizes the clip audio to about -16 LUFS
mono with 40 ms / 60 ms fades.

---

## 8. Audit

```bash
bun studio/tools/reaction-audit.mjs --project studio/projects/<slug>
```

`REACTION AUDIT OK` is required before `--sheet`, `--preview` and any full
render. The audit checks:

- duration 1.2-4.0 s (warn above 3.0 s);
- mode/audio pairing;
- full-frame gap exists and the clip has audio;
- **>=6 s between starts**, density ceilings, opener/closing windows;
- overlays alternate sides;
- every anchor resolves to a narration segment boundary, chapter start or visual/still start (within 0.75 s; opener hook exempt at 3-10 s);
- clip frames and `meta.json` exist;
- every `source.mp4` has a row in `assets/assets-credits.csv`;
- the reaction window sits inside a `still` visual, never a roster/end/CTA.

The audit is intentionally numeric. Visual QC (third-party watermark, context,
face legibility, clean exit, cut back) is still a human/agent still sweep -
Vlipsy's own source-inherent preview mark is expected, not a defect.

---

## 9. Credits

Every clip gets one row in `assets/assets-credits.csv`:

```csv
assets/reactions/<id>/source.mp4,reaction,"<title> - <performer/work>","<performer/studio>","<license lane and note>",<source page URL>,"<duration, mode, trim; source-inherent VLIPSY mark disclosed>"
```

No license/credit text on any frame (LAW 16). Attribution is the CSV row plus
the video description credit block.

---

## 10. Project checklist

- [ ] `reactions.mjs` plan and clip registry complete.
- [ ] `REACTIONS.md` plan table written (human-readable).
- [ ] `source.mp4` downloaded; frames checked (no third-party watermark/caption; source-inherent Vlipsy preview mark disclosed).
- [ ] `reaction-prep.mjs` extracted frames + audio.
- [ ] `_gen_timings.mjs` regenerated with `applyVoGaps`.
- [ ] `audio.mjs` inserts the same gaps and mixes clip audio.
- [ ] `world.mjs` `prepare()` + `drawReaction()` wired.
- [ ] `bun studio/tools/reaction-audit.mjs --project .` -> `REACTION AUDIT OK`.
- [ ] Stills at every reaction midpoint and exit; no black frame.
- [ ] LAW 4 safe-area sweep passes.
- [ ] Credits rows + description block updated.

