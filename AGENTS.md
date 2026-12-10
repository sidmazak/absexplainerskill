# AGENTS.md — Opuscar Studio · Operating Manual

**Read this first. These are hard laws, not suggestions.** Every agent (or human) touching this repo works inside them. They exist because each one was learned from a real defect that shipped once and was then banned forever.

---

## 1 · What this repo is

A **topic-agnostic, code-drawn film studio**. One repo can hold many film projects; each project is one folder under `studio/projects/`. Every frame of every film is composited frame-by-frame by a canvas program and encoded to MP4. **No AI-generated media of any kind** (no AI video, images, voices or music). **Licensed, real (non-AI) stock images/videos/clips are allowed** in the timeline — grade-matched plates, B-roll, or printed props (LAW 1). Sound is synthesized SFX plus real public-domain/openly-licensed classical recordings (LAW 1b).

```
studio/
├── README.md            ← factory manual: how to make film #002 end-to-end
├── ASSETS-AND-CLIPS.md  ← internet clip/photo sourcing (MediaWiki/Pexels/direct) + LAW 1
├── PROJECTS.md          ← index of every video idea (delivered / in production / ideas)
├── new.sh               ← bash studio/new.sh <slug> "<Title>" → scaffolds the next project
├── tools/               ← asr (whisper ASR) · tts (Supertonic 3) · ddg (search) · rotoscope · safearea (LAW 4 sweep) · deliver.mjs (16:9/SRT/stills) · srt.mjs (captions)
├── engine/              ← TOPIC-AGNOSTIC toolchain (imports nothing from projects, ever)
│   ├── style.mjs        house palette / fonts / math helpers
│   ├── camera.mjs       one-continuous-move camera rig (Catmull-Rom rail) + TRANSITION VARIETY bank (LAW 10)
│   ├── ink.mjs          hand-drawn strokes + the boil (wobble) system
│   ├── text.mjs         stamps / mask-ups / typewriter
│   ├── props.mjs        paper world, photo prints, note cards
│   ├── characters.mjs   the cast: stickman, cow, DNA helix, spread map
│   ├── grade.mjs        vignette / grain / fades
│   ├── compose.mjs      frame compositor + render CLI
│   ├── sfx.mjs          synthesized sound library + mix stage (VO / SFX / music)
│   ├── buildlib.mjs     chunk render → concat → mux → publish
│   └── clips.mjs        internet media sourcing (Wikimedia Commons/Pexels/direct) + manifest/CSV row
├── projects/
│   └── 003-the-oldest-trick-in-history/
│       ├── PROJECT.md   original prompt + decision log + asset manifest
│       ├── BEATS.md     the beat table (creative contract)
│       ├── timings.mjs  THIS film's clock T — the only file to edit when re-timing
│       ├── world.mjs    this film's art (six zones on one 20,000px paper board)
│       ├── sfx-plan.mjs this film's sound score (reads the same clock T)
│       ├── render.mjs / audio.mjs / build.mjs / thumbnail.mjs / _overview.mjs
│       ├── synopsis.txt  professional package copy: logline, summary, contributors, sources+links, deliverable specs
│       └── assets/      vo.m4a · timings.json · assets-credits.csv · music/ · clips/
└── templates/project/   runnable skeleton copied by new.sh
.agents/skills/opuscar-video-studio/  repo skill for agents (workflow, laws, QC, clip sourcing)
models/              ALL model weights (whisper ASR + Supertonic 3 VO + SDXS icons) — single dir, gitignored
.agents/skills/cinematic-motion-graphics/  the cinematographer/motion-director bible (LAW 8, per-beat shot cards)
 .agents/skills/get-image/    the full open-media catalog (images/video/audio/fonts/3D/datasets; NASA→Unsplash) + licensing
.agents/skills/leafmap/         open-source geospatial mapping (MIT) — real map plates/flythroughs, attribution-aware
.agents/skills/agent-browser/   assisted browsing/licensing when no API
.agents/skills/rotoscope/       ink-trace real plates (trace.py + trace.mjs) — "video drawn live" beats
.agents/skills/research-sourcing/ real-source claim ledger (SOURCES.md) — pre-render fact-check gate
src/lib/films.ts         film manifest (per-film metadata/credits; no app in-repo)
public/film/             published MP4s (canonical artifacts)
```

**Pipeline:** canvas frame → pipe RGBA to ffmpeg → 244-frame chunks (`part_*.mp4`) → concat (`-c copy`) → `video-only.mp4` → mux with `mix.wav` → publish to `public/film/<slug>/<slug>.mp4`.

---

## 2 · Hard laws

### LAW 1 — No AI-generated media; licensed real stock IS allowed
**Mandatory:** every film MUST contain at least one real, licensed external asset in-frame — see LAW 9.
**Banned forever:** AI-generated or synthesized video, images, voices and music — even if labeled "free"/CC0. No scraped/ripped third-party video. No uncredited media of any kind.

**Allowed (real, licensed, documented):** stock images, stock video and B-roll clips, archival footage, photos — anything shot/drawn by a human, under a license that permits our use (PD, CC0, CC-BY with attribution, or Pexels/Pixabay/Unsplash/Mixkit/Coverr-style free licenses, or paid stock with the license on file). They may enter the timeline in three ways:
1. **Printed props** (prints/cards dropped into the paper world) — the classic use;
2. **Full-frame plates / B-roll** — extracted to a frame sequence (`ffmpeg … -vf scale=…:flags=lanczos assets/clips/frames/<id>/f_%05d.png`) and composited by the canvas program inside the beat's time window, after grade matching (bible §4);
3. **Documented assets** (charts, maps, our own screen captures) — same credits discipline.

Every external asset — photo, clip, plate, music recording, font — gets a row in the project's `assets/assets-credits.csv` (license, author/performer, source URL, modification note; attribution rows documented, including CC0). No exceptions. **NO on-frame credit/license text — ever (LAW 16, user directive Nov 2026).** Attribution is delivered off-frame: the CSV row + the video description credit block. Prefer PD/CC0 assets so attribution is not legally required.

**Internet sourcing (license-aware):** use `studio/engine/clips.mjs` (Wikimedia Commons API, optional Pexels with `PEXELS_API_KEY`, or explicit direct URLs — Mixkit/Coverr/Videvo/NASA/archives via `.agents/skills/get-image` + `agent-browser` to obtain a final licensed URL). The tool downloads to `assets/clips/`, writes `manifest.json`, and prints a CSV row — **review license/attribution and append to `assets/assets-credits.csv` manually**. Raw ungraded stock straight to the timeline is never acceptable: grade-match (black/white/gamma/contrast/split-tone), composite with light-wrap/contact shadow/grain, QC-still at entry/mid/exit. The paper world and its typography remain the house identity — if a film is majority stock, redesign the beats (bible §8.4).

### LAW 1b — MUSIC LAW (sound)
Background music is **always real classical music from open public-domain / openly-licensed sources**: actual recordings (not MIDI, not synth) whose composition **and** performance are Public Domain or CC0 (or CC-BY with a credits row + attribution). Rules:
- **Open public-data sources:** Wikimedia Commons (`{{PD}}`/`{{CC0}}` audio files), Openverse (filter pdm/cc0/cc-by), Musopen, archive.org PD collections, IMSLP-hosted recordings with PD/CC0 dedication, US federal archives (NASA/LoC/USGS). Verify **both** the composition's and the performance's license on the actual file page before download — a 2020 recording of a PD composition is not PD.
- Store recordings in `studio/projects/<slug>/assets/music/`, provenance (composer, work, performer/ensemble, license, source URL, date accessed, rejected alternatives) in `assets/assets-credits.csv`.
- Trim the bed to the VO length, fade in/out, and **sidechain-duck it under the voiceover** (≈6–8 dB dip while speech is present).
- **Never two beds.** If a project has a classical asset, the synth drone fallback is retired for that film. The drone exists only as a documented fallback when no classical asset is available.
- Reference implementation: `engine/sfx.mjs → mixVoWithBus(..., { path, trimTo, gain, fadeIn, fadeOut })`.

### LAW 1c — TTS Text Normalisation (numbers & symbols, every language)

Every narration script passed to a TTS engine is **fully verbalised before synthesis**. This is a hard gate, not a style preference:

- **No digits in TTS text.** Years, counts, dates, phone numbers and measurements are written as words in the delivery language: `1980 → उन्नीस सौ अस्सी`, `306 → तीन सौ छह`, `2006 → दो हज़ार छह`. Hindi years use the spoken year form (`उन्नीस सौ अस्सी`), never `एक हज़ार नौ सौ अस्सी`.
- **No Latin letters in a non-Latin script.** Acronyms are written in native letters: `DSM → डी एस एम`, `PTSD → पी टी एस डी`, `ICD-11 → आई सी डी ग्यारह`.
- **No symbols beyond sentence punctuation.** Em/en dashes, colons, semicolons, quotes, parentheses, slashes, hyphens and percent signs are rewritten as commas, spaces or words (`50% → पचास प्रतिशत`). Only `, । . ? !` survive.
- **The tool enforces it.** `studio/tools/tts/supertonic_tts.py` normalises and validates every segment; `--normalize-only --write` rewrites a segment file in place. Non-English scripts fail closed — never bypass the check with raw text.
- **Verify after generation.** Grep the segmented script for `[0-9]` and `[A-Za-z]`; ASR spot-check every number-bearing line. A misread number is a defect, not a style choice.
- Applies to **every language and every project**. English still spells years/counts that a TTS engine would read digit-by-digit.

### LAW 2 — Length = VO length
The film's duration equals the voiceover's duration (plus a short tail if the project's clock defines one). Never stretch, loop, or freeze-frame to pad.

### LAW 3 — FINAL-FILE LAW (numeric, after EVERY build)
After every build, verify the **published** file numerically — never trust build logs alone:

```bash
ffprobe -v error -count_frames -select_streams v:0 \
  -show_entries stream=nb_read_frames,duration -of default=noprint_wrappers=1 \
  public/film/<slug>/<slug>.mp4
ffprobe -v error -select_streams a:0 \
  -show_entries stream=duration -of default=noprint_wrappers=1 \
  public/film/<slug>/<slug>.mp4
```

- Video frames must equal the project's FRAMES (±1).
- **Video stream duration must equal audio stream duration.** A mismatch means a truncated concat.
- Corrupt chunks (missing `moov` atom — an encoder killed mid-write) must be **deleted and re-rendered** before concat. `ffmpeg -c copy` concat **fails silently** on a corrupt part file — it does not error. Probe every `part_*.mp4` before concatenating.
- Historical incident: project 001 once shipped with 244 frames of picture under 32.5 s of audio because of exactly this. This law exists because of that.

### LAW 3b — Concat order & stale parts (numeric sort, wipe the out-dir)
`ffmpeg -c copy` concat reads the list file **as written** — it is byte-order, order-blind, and silent about both mistakes. Two laws follow:
- **Numeric sort.** The concat list must sort chunks NUMERICALLY (`part_10004` after `part_0244`, never before), be deduped, and the first part must start at frame 0. A lexicographic list shipped project 003 with the last scene in position 2 — every numeric gate passed because durations matched. `buildlib.mjs → concatParts` now enforces this; never hand-write `list.txt`.
- **Wipe the chunk dir on re-render.** Re-rendering a film whose frame count shrank (re-timed VO ⇒ LAW 2 ⇒ new FRAMES) into an old out-dir sweeps stale `part_*.mp4` from the previous render into the new concat. Incident (Nov 2026): 003's 16:9 master published with **+17 phantom frames** (303.633 s vs expected 303.061 s) after the 10,198-frame render's 42 parts met the 9,092-frame re-render's 38 chunks; caught only by the FINAL-FILE LAW probe. `deliver.mjs` now `rmSync`s the out-dir before rendering; project build dirs follow the same rule — delete `out/part_*.mp4` before re-rendering a re-timed film.

### LAW 4 — Safe-Area Law (framing)
No text or bottom element may touch or spill past the viewport edges, on ANY keyframe, during ANY camera pose. Titles keep minimum clearance from the top edge; bottom captions/underlines keep minimum clearance from the bottom edge. The audit command is `bun studio/tools/safearea.mjs --world studio/projects/<slug>/world.mjs --timings studio/projects/<slug>/timings.mjs` (renders stills every 0.25 s, FAILS on any ink-like pixel in the outer 60-design-px band, exit 1) plus `bun render.mjs still <t>` swept across every beat — if an element beheads or clips at any t, fix the world layout or re-time the camera rail; never accept "it only clips for a moment." Prints/props must **fade in situ** — drop-in entries cross the top band and fail the sweep (learned in 002).

### LAW 5 — Nothing floats
Attached parts (tails, ears, limbs) must root **inside** the silhouette they belong to; the root joint is covered by the body fill. A floating tail was a shipped defect once; it is now a banned defect.

### LAW 6 — No stroke crosses type
Underlines, circles and rules must never strike through text. An underline goes **below the last line** of the block it decorates with ≥40px clearance (layout-guard numbers commented in the world file). It must also land **after** the text it underlines has stamped in — re-time the underline, not the text.

### LAW 7 — Publish/archive hygiene
The zip/archive handed off must contain only what the project needs. Exclude node_modules, `models/*` + ASR/HF caches (models are large and re-downloadable), `studio/projects/**/out/` chunks, extracted `frames/`, scratch analysis JSON, `.env`. Rebuild the zip **after** any source change that invalidates it; a stale zip in hand-off is a defect. The published MP4 in `public/film/<slug>/<slug>.mp4` is the canonical artifact — a file that exists only in the sandbox does not exist (see incident log).

### LAW 8 — Frame/beat craft & zero text collisions
Every beat in `BEATS.md` carries a complete **shot card** (intent, shot size, angle, camera move + easing, composition-grid anchor, hero, text layers with clearances, transition, cues, assets). Every frame must honor the cinematographer grammar (rule of thirds / phi grid / leading lines / headroom / nose room / lead room), the motion grammar (Disney staging, slow in/out, arcs, follow-through, easing discipline), and the layout law — **no text may overlap any other text, hero art, stroke, or the viewport edge, at any frame, in any camera pose**. QC is by still sweep at every beat at pose (±0.5 s) and at every text entry/exit frame, with `--scale 4` crops on each text block. The full bible, binding for all projects: `.agents/skills/cinematic-motion-graphics/SKILL.md`. A beat with an incomplete shot card is not rendered (LAW 8).

### LAW 9 — External Source Law (source assets are mandatory)
Every film MUST contain **at least one real, licensed external asset in-frame** — a photo/clip/plate/archival still from a human author under a license permitting our use (PD, CC0, CC-BY with attribution, or the usual free-stock licenses), placed as a **printed prop**, a **grade-matched full-frame plate/B-roll**, or a documented asset — with a row in `assets/assets-credits.csv` (license, author, source URL). A film whose timeline contains zero external source material is a **failure**, regardless of polish. On-frame micro-credits are BANNED (LAW 16) — every credit/license/source string lives in the CSV and the video description, never in a shot. Source via `studio/engine/clips.mjs` + the get-image catalog; verify licenses there; composite so the paper world stays the house identity (never majority-stock; grade-match, contact shadow, film grain, safe-area compliant). Film 003 uses a CC0 CMA handscroll, CC-BY/Wikimedia prints and a CC0 Met plate. New films are not exempt — the DoD gate exists for this.

### LAW 10 — Camera Variety Law (no straight rides)
Every transit between zones MUST carry a **non-horizontal vector**. A film whose camera travels the same axis from scene to scene end-to-end reads as a screensaver, not cinema. Rules:
- Use `makeVariedRail(keys, seed, opts)` from `engine/camera.mjs` (drop-in for `makeRail`): any span with |Δx| ≥ 650 design-px is auto-split at its midpoint and nudged by a deterministic profile from the transition bank (`diag-sink` +150 · `diag-rise` −150 · `high-arc` −215 · `low-swoop` +225 · `stepped-rise` −95 · `deep-dive` +95), with a small zoom bias; short drifts stay pure.
- **Anti-repeat:** consecutive transits NEVER share the sign of their vertical vector (the picker walks the bank forward until the sign flips). No vertical monotone, no repeated profile.
- Hand-authored rails must honor the same law — every long span gets a diagonal/arc component; record the per-transit profile list in the project decision log (`T.rail.variety` when using `makeVariedRail`).
- `makeVariedRail` is deterministic (hash-seeded) — byte-identical for the same seed. Seed by slug number (`002 → 3`, but choose to pass the LAW 4 sweep; the seed picks which windows breathe UP vs DOWN — the shallow board in 002 only tolerates rises where the top band is empty paper).
- **LAW 4 gates the variety**: any mid-transit key that beheads or clips an element fails the sweep; shrink `dyScale` or re-seed — never accept "it only clips for a moment". Seeds are chosen to pass the LAW 4 sweep (003 ships seed 7).
- Shot cards name the transit vector into their beat (bible §2, `BEATS.md` row `move`).

### LAW 11 — Every scene carries sourced imagery; no placeholders/fillers
- **No placeholders/fillers in sheets, previews, or finals.** A scene sheet, 30s preview, or final cut must never contain placeholder/filler/code-graphic fallback stills. Every chapter/beat needs sufficient licensed, context-accurate real stills/plates **before** `--sheet`/`--preview`. Original code graphics may supplement a real-image scene but may never replace missing imagery; if a chapter lacks real assets, the gate fails — source assets, do not render filler.
- Every chapter-break interlude between zones must present a graphic-rich flourish (stamp outline, decorative arcs, corner dots, ad-lib text) that holds for **at least 1.5 seconds** on-screen. The camera must **pause** at the interlude's start time (`camXNow(t)` hold) and then resume into the next zone — never a pure blank band.
- A **subtle SFX cue** (`ping` / `whoosh`) must play at the interlude's start, mixed at ≤ −12 dB gain so it is audible but does not mask the VO or music bed.
- The interlude graphic must be **fade-in / fade-out** via the existing `fadeExit`/`fadeEntry` helpers (world-band calibrated) and must **never exceed the outer 60-design-px safe-area band** (LAW 4).
- The flourish's ad-lib text must be a short phrase summarising the transit's theme (e.g. "sound familiar?", "the week gets worse", "allegedly.") and must be readable at scale 4 in a still-crop QC pass.
- After every change to interlude positions or graphics, the LAW 4 safe-area sweep must pass (`SAFE AREA OK`) and the LAW 8 QC (still-crop crops on each interlude text block) must show zero text collisions with other on-screen elements.
- The interlude's hold duration and SFX are documented in the project's `sfx-plan.mjs` and the project's decision log (`T.rail.variety` entry for each interlude). Failure to meet the 1.5 s minimum hold or the SFX presence is a defect and must be fixed before the scene sheet (`--sheet`) gate is green.

### LAW 12 — Thumbnail Grammar Law (scene density, asset scale, fades)
Every scene's key pose must hold up as a standalone thumbnail (the film's key art is the density bar). Binding rules (bible §5.10): hero asset **≥ 35–45% of frame width** or headline **≥ 18% of frame height**; scenes are laid out on **web hero layouts** (split-hero, centered hero, two-up/3-up grid, full-width band — named in the shot card); prints render at **full opacity at hold** and never under text; captions ≤ 24px below the print bottom with ≥ 20px clearance; no quarter-frame empty >1.5s in a hold; **fade helpers calibrated to the frame edge in canvas px** — alpha 0 only inside the outer 60px band, 1.0 by ~200px inside (world-offset constants ghost in-frame assets at zoom<1 — banned); **transit budget ≤ 3.2s** with arrival ≥ 1.2s before the beat's first VO word; **key pose complete** (every panel/hero landed — LAW 17). QC: still sweep judged against the thumbnail bar + LAW 4 sweep must pass.

### LAW 13 — Layout system (every scene composes through the engine)

`studio/engine/layouts.mjs` is the only layout authority: 64 named layouts across hero / grid / comparison / data / list / editorial categories, each responsive to 16:9, 9:16, 1:1, 4:5 and 4:3 with safe-area-snapped regions, shared spacing and type tokens, and motion presets. Every scene's shot card records its layout id; scenes draw into the resolved regions. Gate: `bun studio/tools/layout-audit.mjs` prints `LAYOUT AUDIT OK` (64 × 5 clean) before any render; a scene without a recorded layout id is not renderable.

### LAW 14 — Preview & Confirmation Law (no blind full renders)

A film is **never** rendered end-to-end before the user has seen and approved a preview. The gate, in order:
1. **Scene sheet.** Render a dense, labeled contact sheet covering the **whole video start-to-end** (`bun build.mjs --sheet` → `public/film/<slug>/stills/overview-<version>.png`). It must include every chapter/beat, representative visuals across the full timeline, and the **final scene/end card/CTA**. A half-baked overview missing the last scene is a defect. **No placeholders/fillers:** if any cell shows a placeholder, code-graphic fallback, or contextually wrong image, the sheet fails — fix assets/timings and regenerate before preview.
2. **30-second preview.** `bun build.mjs --preview` renders a **30 s scene sampler** (windows declared in the project clock `T.preview`, one per beat + end card, video **and** the same audio windows) to `out/preview-30s.mp4`. Full render resolution; GPU lane when available.
3. **Explicit user confirmation.** The sheet + preview are presented; only after the user says go may the full render run. `build.mjs` enforces this: a full render refuses to start without `--yes` (or `FILM_CONFIRM=1`). Never "just finish it" — a 60-minute render the user didn't sign off is wasted electricity and a trust defect.
4. After any world/camera/thumbing change that invalidates the preview, the gate repeats.

### LAW 15 — Thumbnail Fidelity Law (packaging must match the cut)

The thumbnail is the film's promise; it must be **derived from the actual film** and never imply content the edit does not contain:
- Title/headline on the thumb = the film's real title or a true paraphrase of its spine (003 incident: thumb said "HONEY TRAP?" + Jensen portrait while the film's spine is "The Oldest Trick in History Still Works, Right?" and the hook is the ancient beauty-trap story — misleading, user-reported).
- Imagery must be frames/props that actually appear in the film, graded in the house paper style (paper board, ink stamps, licensed in-film print, boil/grain/vignette grammar).
- Honesty disclaimers stay ("ALLEGED, NOT ESTABLISHED · THE REPORTING, TRACED").
- Regenerate the thumb after every major revamp and eyeball it against the final cut: if a viewer who watched the film would feel tricked, it fails.
- The bible's thumbnail-grammar section (§5.10) names the current approved thumb; keep it in sync.


### LAW 16 — No On-Frame Credits (ban on license/credit text in picture)

**User directive (Nov 2026): never show license, source, archive or credit text on screen — it is useless noise.** Hard rules:
- **Banned on every frame, forever:** license names (CC0/CC BY/CC BY-SA/PD/©), archive/museum/agency credits (e.g. "Cleveland Museum", "Bundesarchiv", "AP", "Adobe Stock"), source URLs, creator/attribution strings, and end-card credit paragraphs / micro-credit strata.
- Attribution is **off-frame only**: `assets/assets-credits.csv` row (license, author, source URL, modification) + the published video **description credit block**. Thumbnails/sheets/stills carry no credit text either.
- End cards are **clean** — title, question, honesty line at most. No sources block, no "credits" band.
- Prefer PD/CC0 so attribution is not legally required; where a license requires attribution, it is satisfied by the description block + CSV (documented in PROJECT.md), never by picture.
- **Exception (misinformation guard, not a credit):** one short plain-language line is allowed when an image could be mistaken for evidence of a real document/person (e.g. "illustration — no public memo exists", "identity as reported — not independently verified"). Max one line, serif ≤ 31px, no license words, never stacked into a credit block.
- QC: grep the world for `CC0|CC BY|PD|Museum|Archiv|Stock|SOURCES —|CREDITS —` before any render; the final still sweep must show zero credit/license strings.

### LAW 17 — Timing & Density Contract (scene starts, landings, spacing)

**User directive (Nov 2026): no dead canvas while narration runs, no late scene starts, no overlong camera moves, no cramped or overlapping text — in every film, forever.** A scene is not "animated in" once it eventually appears; it must be *present when the VO needs it*. Hard rules:
- **Enter on arrival.** The first readable content of a zone enters within **≤ 1.0 s of camera arrival** (zone's hold key / `zoneAlpha` in-time), never 3–6 s later. Arrivals are computed from the rail (`camAt`), not guessed: build the arrival-vs-VO table before timing text.
- **Land before the word.** Every element a VO line names (a print, a chart, a caption, a panel) must be **fully landed before that word starts**. Typewriters may still be typing *while the previous line speaks* — never while the line that names them speaks.
- **No VO-over-blank.** While narration is speaking, a window > 1.5 s with nothing readable on screen is a defect (LAW 8 dead-air rule, extended to content starts). Bridge with in-situ content or retime; never pad.
- **Key pose is complete.** At every beat's thumbnail pose (mid-hold, ≤ 2 s after its last element start), the scene passes the LAW 12 density bar — all panels/cards/stamps present, no missing half of a 3-up wall, no empty half-frame.
- **Transit budget ≤ 3.2 s** (LAW 12); camera moves never ride while the *new* beat's text is already animating — the beat's animation starts at/after arrival.
- **Spacing system.** Text-to-text / text-to-art / text-to-stroke clearance **≥ 40 px** (LAW 6); neighbouring panel/card gutters **≥ 20 px** (003 S10 shipped a 4 px card/stroke overlap before the 680-px panel fix); mirrored elements share equal gutters (±dx); one scene = one spacing rhythm — don't mix 20/44/70 px gaps arbitrarily.
- **Alpha discipline (NaN ban).** Never divide inherited alpha (`ctx.globalAlpha /= x` — with x=0 it becomes NaN and silently blanks every subsequent draw in the block; 003 shipped invisible S03 art for 10 s this way). Use `save()/restore()` and guard every `*=` whose factor can be 0 (`if (f > 0.01)`).
- **Audit procedure (part of every QC, before the scene sheet):** (1) print the transit/arrival table (`camAt` at every key vs VO word anchors); (2) still at `arrival + 1.0 s` for every zone — content must be readable; (3) still at every beat's key pose — density bar; (4) grep the world for `/=`; (5) LAW 4 sweep. All five green before `--sheet`.

---

### LAW 18 — Interlude Graphic Law (holds 1.5–2 s, camera pause, SFX flourish)
- Every chapter‑break interlude between zones must present a graphic‑rich flourish (stamp outline, decorative arcs, corner dots, ad‑lib text) that holds for **at least 1.5 seconds** on‑screen. The camera must **pause** at the interlude’s start time (`camXNow(t)` hold) and then resume into the next zone — never a pure blank band.
- A **subtle SFX cue** (`ping` / `whoosh`) must play at the interlude’s start, mixed at ≤ ‑12 dB gain so it is audible but does not mask the VO or music bed.
- The interlude graphic must be **fade‑in / fade‑out** via the existing `fadeExit`/`fadeEntry` helpers (world‑band calibrated) and must **never exceed the outer 60‑design‑px safe‑area band** (LAW 4).
- The flourish’s ad‑lib text must be a short phrase summarising the transit’s theme (e.g. “sound familiar?”, “the week gets worse”, “allegedly.”) and must be readable at scale 4 in a still‑crop QC pass.
- After every change to interlude positions or graphics, the LAW 4 safe‑area sweep must pass (`SAFE AREA OK`) and the LAW 8 QC (still‑crop crops on each interlude text block) must show zero text collisions with other on‑screen elements.
- The interlude’s hold duration and SFX are documented in the project’s `sfx-plan.mjs` and the project’s decision log (`T.rail.variety` entry for each interlude). Failure to meet the 1.5 s minimum hold or the SFX presence is a defect and must be fixed before the scene sheet (`--sheet`) gate is green.
**User directive (Nov 2026):** interludes are not dead air; they are intentional visual‑audio markers that punctuate the continuous camera move, reinforce the chapter structure, and satisfy the dead‑air rule (LAW 8) by providing readable content for the required hold period.

### LAW 19 — Image Motion Law (every still reveals in and out)

**User directive (Dec 2026): every image must be doing something — reveal-in, continuous move, reveal-out — in every scene of every film.** A static still that simply appears and sits there is a defect. Motion is subtle and motivated, never "at your face".

- **Reveal in (0.35–0.6 s).** Alpha 0→1 plus a small scale/slide (e.g. 1.03→1.0 and 8–18 px) or an iris/wipe. The reveal must be complete before the VO names the subject (LAW 17).
- **Hold.** A slow Ken Burns push/pull or pan (≤ 5 % scale over the hold, ≤ 2 % translate) chosen from the image's content — push toward the hero detail, pan along a horizon, rise along a vertical. No random drift.
- **Reveal out (0.3–0.5 s).** Alpha 1→0 plus the reverse slide/scale before the cut. Notes/captions fade with their image, never after it. **Image-led sequences are the exception:** they cut hard and hold the outgoing plate at full opacity to the cut (LAW 22) — never a fade to black between stills.
- **Shake (optional accent).** A brief damped 1–3 px shake (≤ 0.35 s) may colour a dramatic reveal; never continuous, never on text, never on every image.
- **Containment.** The animation never crops the image (contain-fit), never breaches the 60 px safe band, never ghosts structure (no motion blur), and never collides with text/strokes (LAWS 4/6/8).
- **Declared in the clock.** Every visual entry in `timings.mjs` carries its motion (`anim`, `reveal`, `exit`, optional `shake`); the world draws it through one helper so every still is guaranteed animated. A still with no motion fails QC.
- **Refresh beats (retention).** No hold is one unbroken move: `buildStillTimeline()` stamps `plan.beats` so the gap between refresh events (still starts + beats) never exceeds **3.8 s**, and each beat is a 1.15 s breath (1 % pull-back + 5 px nudge, clamped to letterbox slack, never above scale 1.0). `studio/tools/pacing-audit.mjs` fails any gap > 4.2 s. A film with a visually identical 4 s window is a defect.
- **Emotional colour map.** Every chapter declares `mood` from `engine/presets.mjs → MOODS`; the world grades the plate through `moodFor()` (cached, ≤ 18 % tint) and uses the mood `accent` on annotation bars. Band and stage stay flat house white/black (LAW 16). A chapter without a declared mood fails `pacing-audit` in image-led formats.
- **One shared implementation.** `studio/engine/motion.mjs` owns all still motion. Paper-world projects use the frozen `stillMotion(t, start, end, { anim, shake })`; image-led projects use the structure-driven v2 API (`buildStillTimeline()` + `shotState()`, **LAW 22**) instead of hand-rolling alpha math.
- Applies to all formats: flat-icon stills (`drawStill`), paper-world prints/plates (`drawPrint` reveals), and B-roll plates. Hard cuts remain hard cuts — the reveal happens *inside* each shot's own window, not as a cross-fade between chapters.

### LAW 20 — Language Font Law (every non-English script uses a real face)

**User directive (Dec 2026): a film in a non-English language must use a proper font that supports that script, everywhere text appears — picture, thumbnails, cards, labels, SRT.** A missing/incorrect family renders tofu/error boxes; 009's thumbnails shipped Devanagari tofu because `thumbnail.mjs` imported the English `FONT` map. That defect is banned.

- **Register real script faces.** Font files live in `studio/assets/fonts/` and are registered by `engine/style.mjs` at module load (`GlobalFonts.registerFromPath`). Every on-frame face gets a credits-CSV row (license, author, source URL).
- **Declare the language.** `PROJECT.md` records `language:` (e.g. `hi`, `en`). On-frame text resolves through `fontForLang(lang)` / `FONT_<LANG>` — Hindi uses `FONT_HI` (`display/text` = Mukta ExtraBold, `sans` = Mukta, `serif` = Tiro Devanagari Hindi). **Never draw Devanagari with the English `FONT` map.**
- **One map everywhere.** Band titles, roster labels, notes, end cards, CTA, thumbnails and any rendered text tool import the **same** project/script font map (`art.mjs` re-exports `FONT = FONT_HI`; thumbnail tools must import from `art.mjs`, not `engine/style.mjs`). When adding a language, add a `FONT_*` map in `engine/style.mjs`, add it to `FONT_BY_LANG`, and register its font files.
- **Gate.** `bun run font-check` (default `--lang hi`) must print `[font-check] OK` — real families (not fallback), non-zero ink on a sample string, proof PNG in `studio/out/`. Run it before `--sheet`, `--preview`, thumbnails and the full render.
- **Visual QC.** Every language's text layers are still-cropped at `--scale 4`; tofu/boxes/missing matras fail the beat. SRT is UTF-8 in the native script.

### LAW 21 — Push Hygiene Law (template repo never ships films or big binaries)

**User directive (Dec 2026): never push project folders or hard/large files; this repo is a template + engine.** Published films and project sources are local-only, always.

- `.gitignore` keeps `studio/projects/` and `public/film/` untracked (plus `models/*`, `out/`, caches). `public/film/<slug>/<slug>.mp4` is still the canonical artifact on disk — it is simply never committed.
- Before every commit/push: `bun run preflight`. It **fails** on any staged path under `studio/projects/` or `public/film/`, any staged video/audio/archive/model binary, and any staged file > 20 MB.
- Commit engine, tools, docs, templates, and only the small assets they need (fonts, icons ≤ a few hundred KB). If a doc references a project artifact, link the path and keep the file local.
- A push containing project media, a master MP4, a zip, or a model weight is a process defect — unstage it, fix `.gitignore`, re-run `bun run preflight`.

### LAW 22 — Motion Grammar Law (planned still animation, no black dips)

**User directive (Dec 2026): motion must be structural, not decorative — every still is planned from the film's chapter structure, reveals the complete image, and hands off to the next shot without a black frame.** The old per-still fade grammar shipped 44 dips to black per film and no visual phrasing; both are banned. Full spec: `studio/MOTION-GRAMMAR.md`.

- **Plan, don't improvise.** The world builds `STILLS = buildStillTimeline(T.chapters)`; `planShot()` assigns each still a preset from the bank (`settle`, `push`, `drift`, `iris`, `wipe`, `curtain`, `tear`, `tilt`, `rack`) from chapter kind/index/count/shot hint. Worlds do not choose motion per still by taste and never hand-roll alpha/scale/clip math.
- **Sequence.** One signature reveal per item chapter, rotating `curtain → wipe → tear → tilt → iris`; one `rack` per chapter on its portrait/artifact; alternate `push`/`drift`; close with `settle`. Adjacent stills never repeat a preset; signature density 8–35 %.
- **Full-information contract.** Contain-fit, `scale ≤ 1.0` at every frame (push grows *to* 1.0), drift clamped to the actual letterbox slack, complete image visible during entry, hold and exit. No crop, no zoom-through, no static still.
- **No black dip, no double exposure.** Intra-chapter cuts are hard: the outgoing plate holds at full opacity to the cut and the incoming plate is opaque on its first frame, entering with a reveal (clip/focus/settle). Cross-fading two different plates is banned. Notes fade with their image and never outlive the cut.
- **Reveals are subject-first.** Iris/wipe/curtain/tear open around the still's focal point (`hint`: left/right/top/close), never on a blank scan border.
- **Gate.** `bun studio/tools/motion-audit.mjs --project studio/projects/<slug>` must print `MOTION AUDIT OK` before `--sheet`, `--preview` and the full render; QC stills at every cut (one frame before, first frame after) must show no black frame.
- **Tier B boundary.** HyperFrames may only pre-render hero FX to frame sequences loaded by `engine/fx.mjs` (≤ 2 uses/film, ≤ 1.2 s each); it never owns skeleton, typography, band, clock or captions. The canvas stays the director/renderer (measured ~24× faster).
- **Legacy.** `stillMotion()` is frozen for paper-world projects; image-led formats use `buildStillTimeline()` + `shotState()`.

### LAW 23 — Reaction Law (real clips, short, on the beat)

**User directive (Dec 2026, updated): reactions are real licensed clips, used as visible punctuation — not a meme reel, not invisible.** They must feel like the film reacting to its own narration: always on a beat, always motivated by the line, never overwhelming, always shorter than the viewer's patience. Full workflow: `.agents/skills/reaction-sourcing/SKILL.md`; schema: `studio/REACTIONS.md`; engine: `studio/engine/reactions.mjs`; gate: `studio/tools/reaction-audit.mjs`.

- **Real clips only.** A reaction is a real, licensed video clip sourced from **Vlipsy only** (unless the user explicitly approves a specific other source). Self-drawn reaction cards, text stickers, emoji bursts, and AI-generated faces/clips are banned. `memes.co.in` and other meme sites are discovery-only (terms forbid reuse). Every clip gets a row in `assets/assets-credits.csv`; no license/credit text on any frame (LAW 16).
- **Duration is a hard cap.** **4.0 s maximum, 3.0 s target, 1.2 s minimum.** A reaction longer than 4.0 s fails the audit — the viewer loses the narration thread. Trim in/out inside the source; never stretch.
- **Mode follows the audio decision.** A **rounded overlay card** (~560×340, r≈22) with **no border/frame/rim** — soft shadow + subtle inner vignette only — is **always muted**: any clip can be an overlay once its audio is stripped; `reaction-prep` never emits `audio.wav` for an overlay-only clip. **Full-frame** is reserved for a clip whose **dialogue is the point** (a line, a scream, a laugh), and only inside a real VO gap. Loud clips over narration and full-screen clips with unused audio are both defects.
- **Native 16:9 sources only.** Vlipsy pads some 4:3 / 2.39:1 previews to a 16:9 canvas with baked black bars; inside the rounded card those bars read as a banned frame. They cannot be cropped away (the source mark lives in the padding) — reject the source and swap in a native 16:9 clip (edge padding ≤ 8 px, verified by a frame scan).
- **Always on a beat.** Every reaction anchor resolves to a VO segment boundary (`seg` + `edge`), chapter start, or visual/still start (per-image/transition mode); audit fails a start >0.75 s off the nearest beat.
- **Per-image cadence (current house style).** Opener hook within **~4 s** so the viewer knows reactions exist (deliberate early-hook exemption). Then reactions are frequent and balanced: one per still/image beat where it fits (including text/note beats), **≥6 s** between starts, no overlap, never the same clip twice, never two overlays in a row on the same side. Keep each one readable (respect safe area / do not cover the subject). No reaction in the last 20 s; none on recap/end/CTA cards.
- **Tone.** Punch at the absurd diagnosis/authority, never at the victims. No reaction on a death, a disclosure, or a sensitive victim passage.
- **Geometry and hand-off.** Overlay card: ~560×340 inside the 1920×877 stage, 72 px from the stage sides, 56 px below the stage top, clear of the `*` note and the outer 60 px band; **~0.32 s smooth fade/scale in**, solid readable hold (no ghost/flicker), **~0.32 s smooth fade out**; when it fades out the still underneath keeps holding and the scene continues into the next image/transition. Full-frame: contain-fit inside the 1920×877 stage (complete image, black pillars allowed), 0.10 s fade from black, hold to the cut, then cut back to the still already holding underneath — **no black frame, no double exposure** (LAW 22).
- **Gate.** `bun studio/tools/reaction-audit.mjs --project studio/projects/<slug>` must print `REACTION AUDIT OK` before `--sheet`, `--preview` and the full render. QC every reaction in context (watermark, legibility, overlap, cut back) plus LAW 4 sweep. Zero reactions is valid and documented; a fake one is never the fallback.

## 3 · Conventions

- **Production targets.** **Shipped films are 5–6-minute or 10–12-minute illustrated essays.** (The 001/002 test reels were retired from the tree and the manifest in Nov 2026 — git history holds them.) Consequences: boards are longer (one zone per ~20–40 s VO beat), `BOARD_W` scales (~10,000–14,000 px per minute of film), the rail uses `makeVariedRail` (LAW 10) because transits repeat many times, QC stills sweep is mandatory at every pose, and delivery includes **SRT captions + key stills** alongside the 21:9 master (a 16:9 paper-extension master only when explicitly requested — via `studio/tools/deliver.mjs`; 003's was retired as redundant in Nov 2026). Shorts are for proving pipeline changes; never ship a 30-second film as "done".
- **Single clock T.** `studio/projects/<slug>/timings.mjs` is the only source of timing truth. Picture (world/zones) and sound (sfx-plan) both import the same clock, so SFX can never drift from picture. Re-timing the film = editing one file, then re-render + re-mix.
- **The boil.** Hand-drawn wobble on strokes/text/cast: jitter quantized to 8 fps steps (pencil-test feel, never shimmer), hashed from world coordinates (byte-deterministic, order-independent), magnitudes ±2.4px / ±0.002rad. Every stroke helper multiplies inherited `globalAlpha` (never assigns absolute alpha) so zone dim-backs survive.
- **Paper has character.** The board is laid paper with a **subtle two-axis grid**: laid rules (horizontal, 118px, α≈0.05) + chain lines (vertical, 118px, α≈0.04), fiber grain, blotches — bowed on a fixed world lattice so lines never crawl as the camera moves.
- **Background vibe plate (optional, encouraged).** A grade-matched, low-alpha plate blended *into* the paper (`drawBackgroundPlate` in `engine/props.mjs`; multiply, α≈0.10–0.20; ink-wash paintings, archival scans, manuscript pages). One constant plate for the whole film — cohesion over variety — never a competing hero, never majority-stock. The plate is an external asset: credits-CSV row required (LAW 1/9).
- **Camera.** One continuous Catmull-Rom spline move for the whole film (C1-continuous — it never stops dead; holds keep drifting toward the next move). Handheld noise is damped during fast pushes. Temporal motion blur: sub-samples at 1/90s spacing (looser spacing ghosts structure during fast travel — banned). **Every transit between zones carries a non-horizontal vector (LAW 10) — never another straight ride; use `makeVariedRail` or an equivalent hand-keyed diagonal bank.**
- **Zone dim-backs.** When the camera leaves a zone, the zone dims back instead of lingering at full ink. Old heroes must never bleed into the next beat's frame.
- **Maps & geospatial plates (optional).** When a beat needs REAL geography (not the ink spreadMap), use the open-source **leafmap** (MIT) via `.agents/skills/leafmap/SKILL.md` — render to a graded plate/print, Natural Earth (PD) for ink-style redraws, NASA GIBS/USGS/NOAA for Earth-science imagery; attribution handled off-frame (description + CSV, LAW 16); credits CSV rows always (LAW 1).
- **Presets.** `studio/engine/presets.mjs` is the single home for cinematic looks: `FILM_PRESETS` (`paper-storybook` house default, `documentary-grade` warm/cool Netflix-doc, `archival-essay`, `night-essay`), `VIDEO_PRESETS` (`master` crf 16 / `web` crf 19 / `qc`; x264 lookahead always ≤ 20 — OOM law), `CAST_PRESETS`, `CAMERA_PRESETS`, `THIRDS`/`PHI_GRID` anchors. All projects should resolve looks through presets, not ad-hoc constants.
- **Cinematic framing (LAW 8).** `BEATS.md` rows are **shot cards** (intent, shot size/angle, camera move + easing, grid anchor, hero, text clearances, cues, assets) — the creative contract, per beat. Compose on thirds/phi grids; one hero; one idea; ≥60px safe area; no text collisions (bible §5.4). The binding craft manual is `.agents/skills/cinematic-motion-graphics/SKILL.md` — load it whenever touching `world.mjs`, camera rail, text layout or BEATS.md. Every beat must name its grid anchor and hero in the shot card; heroes sit ON third/phi lines, never dead-center.
- **Grain is per-run deterministic but order-sensitive.** Same command shape → identical bytes; different command shapes advance the grain RNG differently (documented, not a bug).
- **Voiceover (Supertonic 3 is the house engine, all languages).** If the user provides narration audio, it is canonical. Otherwise generate VO locally with **Supertonic 3** — 99M-param on-device ONNX TTS, 31 languages including **Hindi (`hi`)**, 44.1 kHz output, 10 preset voices (`M1–M5`, `F1–F5`). Default voice: `M2`. **Quality/speed (global):** Hindi (`hi`) = `--steps 11 --speed 1.10` (pacing 1.10). Other languages = `--steps 11 --speed 1.0` unless a project specifies otherwise. Single line: `python studio/tools/tts/supertonic_tts.py --text "…" --out assets/vo.m4a --lang en --voice M2 --steps 11 --speed 1.0`. Batch from a project segment file (`assets/script.json`, `[{id,text,tts?}]`): `python studio/tools/tts/supertonic_tts.py --segments assets/script.json --out-dir assets/vo-parts --lang hi --voice M2 --steps 11 --speed 1.10` → per-segment WAVs, joined `vo.wav`, and `segment-times.json` (segment-level clock; no ASR alignment needed for timing). Weights live in `models/supertonic-3/` (OpenRAIL-M; tool sets `SUPERTONIC_CACHE_DIR`), venv in `models/supertonic-venv/` (Python 3.11). Install once: `pip install supertonic` (`soundfile`, `onnxruntime`, `huggingface-hub`). Kokoro is retired as the default; keep `studio/tools/tts/kokoro.py` only as a documented legacy fallback. **Multilingual deliverables:** write the script in the delivery language (Devanagari for Hindi), keep SRT/band titles in that native script, and allow TTS-only phonetic respellings in the optional `tts` field when a name mispronounces — never ship the respelling as visible text. On-frame text uses the script's registered face (LAW 20): Hindi = **Mukta ExtraBold** display/text, **Mukta** sans, **Tiro Devanagari Hindi** serif, all in `studio/assets/fonts/` with credits-CSV rows. Thumbnail/render tools import the script map (`art.mjs` `FONT = FONT_HI`), never the English `FONT`; `bun run font-check --lang <code>` is the gate. For ASR/STT verification with **word-level timestamps**, use `node studio/tools/asr/transcribe.mjs <audio> --model Xenova/whisper-small --language hi --out vo-timings.whisper.json` (JS: @huggingface/transformers + onnx; models auto-download to `models/whisper/`; the tool always resamples to 16 kHz first — feeding 44.1 kHz raw makes Whisper transcribe gibberish).
- **Narration voice (house style, all topics).** Every film's VO is written **witty, comedic, Gen-Z sarcastic** — dry asides, deadpan modern phrasing, punchline cadence — while every factual claim stays attributed and honest (ridicule the situation, never the victims; allegations stay "— allegedly"). Narration files stay pure spoken text (no headers/notes — TTS reads them aloud). Apply the creative layer in `studio/CREATIVE-CHEAT-SHEET.md` (hooks, 5-stage/3-layer structure, double-edged trope, stat benchmarking, punchline closers) without overriding hard laws.
- **Music bed (LAW 1b throttle).** The licensed classical bed runs **constant for the full film**, gain tuned so it sits clearly under VO without competing (typical `music.gain` ~0.12–0.20 depending on recording; default ~0.15), ducked under speech, no leading or mid-film silence; verify bed presence from 0:00 with ebur128/silencedetect.
- **Credits.** Every external asset (photo, clip, music recording, font) gets a row in the project's `assets/assets-credits.csv` with license and source URL — no exceptions, including CC0.
- **Synopsis file (every project, mandatory).** Each project ships `synopsis.txt` — professional package copy written for the video description / press use: title, slug, runtime + format specs, master path, logline, honest summary of what the film reports, editorial-standard note (what is alleged vs established), **contributors** (direction, writing/research, narration method, picture/sound/encoding tooling), and a **source record with links** — primary-source URLs, music/media credit links (`assets/assets-credits.csv` stays the canonical asset manifest). Plain UTF-8 text, no markdown quirks; refresh it whenever the cut, credits or claims change (LAW 2/Law 16: no license text on frames — the description/synopsis carries attribution).

---

## 4 · Environment quirks (this 4 GB sandbox — follow or OOM)

- **Render chunks in a BOUNDED pool (device-scaled), GPU lane first.** The original law — "sequential, never parallel" — was written for the 4 GB beachhead sandbox where 4 concurrent Skia+ffmpeg instances OOM-killed each other. On desktop-class hardware the pool is sized dynamically by `renderPlan()` in `engine/buildlib.mjs`:
  - **GPU lane (preferred):** if `h264_nvenc` exists (`detectGpuEncode()` — RTX 3050 verified), renderChunks defaults to `masterGpu` (NVENC p7, VBR cq 18) and frees the CPU for the Skia canvas thread — the real bottleneck. Default workers = `clamp(1, floor(cores/2) − 1, 6)` (12 threads → 5; verify with RAM). `RENDER_GPU=0|1` forces lane; `RENDER_WORKERS=N` overrides the pool.
  - **CPU lane:** `workers = 2` on ≥8 threads, x264 hard-capped `threads=5` (auto `threads=18` on a 12-thread CPU is ~3× SLOWER — measured). `rc-lookahead ≤ 20` per worker. Cap workers so workers × ~900 MB stays inside free RAM. On a 4 GB sandbox, workers must be 1.
  - **Never** mix codecs inside one concat: a GPU-lane build is all-NVENC parts; `-c copy` concat then works unchanged (LAW 3 probing still applies). First GPU publish gets a still-sweep + file-size sanity check before it is trusted as the master.
- **Detached background processes may be reaped** when the shell exits. Run chunk renders synchronously inside the tool window, or via `setsid` with explicit progress polling.
- **x264 lookahead capped at 20 + `-preset fast`** (`-x264-params rc-lookahead=20`; a bare `lookahead=` is silently ignored by libx264 — only warns, never applies). The default deep lookahead queues ~400 MB at 4K and contributed to OOM kills.
- **4K H.264 decode can be SIGKILLed** for frame extraction QC; verify picture via render-side stills (`bun render.mjs still <t>`) and the browser, audio via `astats`/`silencedetect` on small windows.

## 5 · Commands

```bash
bun render.mjs still <t>          # one QC still at time t (project dir)
bun render.mjs stills t1,t2,...   # contact sheet
bun studio/tools/safearea.mjs --world world.mjs --timings timings.mjs   # LAW 4 sweep (exit 1 on breach)
bun studio/tools/motion-audit.mjs --project .   # LAW 22: still motion gate (MOTION AUDIT OK)
bun studio/tools/reaction-prep.mjs --project .  # LAW 23: trim reaction clips -> frames + audio
bun studio/tools/reaction-audit.mjs --project . # LAW 23: duration/cadence/beat/credits gate
bun studio/tools/pacing-audit.mjs --project .   # retention: refresh gap + mood map (PACING AUDIT OK)
bun render.mjs chunk <start> <end>  # frames [start,end) → out/part_<start>.mp4
bun audio.mjs                     # rebuild mix.wav (VO + SFX + music bed)
bun build.mjs --sheet             # LAW 14: scene sheet → public/film/<slug>/stills/overview-<ver>.png
bun build.mjs --preview           # LAW 14: 30 s scene sampler → out/preview-30s.mp4
bun build.mjs --yes               # concat chunks → mux → publish (needs user confirmation)
bun build.mjs --no-video          # re-publish with existing video-only.mp4
bun run lint                      # must be clean before any "done"
bun run font-check                # LAW 20: language font resolves to real face + renders ink
bun run preflight                 # LAW 21: block project media / big binaries before commit

# YouTube package (flat-icon format)
bun thumbnail.mjs A               # assets/thumbnails/thumb_A.png (bare white roster grid)
bun thumbnail.mjs B               # assets/thumbnails/thumb_B.png (bordered roster card)
bun thumbnail.mjs C               # assets/thumbnails/thumb_C.png (bold double-rim roster)
```

## 6 · Definition of Done (a film is "done" only when ALL hold)

1. `bun run lint` clean; dev.log clean of new errors.
2. **FINAL-FILE LAW** passes on the published MP4 (frames + stream durations).
3. Browser-verified: page loads, film plays, currentTime advances, zero console errors, footer sticks on desktop and mobile, scrub bar fills.
4. Defect sweep: QC stills at every beat, zoom-in crops on characters/underlines (Laws 4/5/6).
4a. **LAW 4 sweep**: `bun studio/tools/safearea.mjs --world … --timings …` reports `SAFE AREA OK` (no ink in the outer 60 design px at any pose).
4b. **LAW 9 source-asset gate**: ≥1 real licensed external asset in-frame, credits-CSV rows present, attribution in the CSV + video description; **zero credit/license/source text on any frame (LAW 16)**.
4c. **LAW 14 preview gate**: scene sheet + 30 s preview were presented and the user explicitly confirmed before the full render ran (a `--yes` build without that confirmation is a process defect). The sheet/preview/final contain **zero placeholder/filler/code-graphic fallback scenes**; every chapter has licensed contextual real stills.
4d. **LAW 17 timing/density gate**: arrival-vs-VO table printed; arrival+1.0 s stills show readable content in every zone; key-pose stills complete (all panels landed); `/=  *` alpha-division grep clean; gutters/clearances (≥20 px cards, ≥40 px text) hold.
4e. **LAW 20 language-font gate**: `bun run font-check` prints OK for the film's language; every text layer (band, notes, end/CTA, thumbnails, SRT) uses that script's font map; scale-4 crops show zero tofu/missing matras.
4f. **LAW 21 push gate**: `bun run preflight` passes; no `studio/projects/` or `public/film/` path, media file or >20 MB binary is staged.
4g. **LAW 15 thumbnail gate**: thumb regenerated from the final cut's real content/title, house paper style, honesty line present; no claim or image the film does not contain.
4h. **Retention gate (LAW 22)**: `bun studio/tools/pacing-audit.mjs --project .` prints `PACING AUDIT OK` — no refresh gap > 4.2 s, every chapter has a valid `mood`, holds readable; `MOTION AUDIT OK` also current for the cut.
4i. **Reaction gate (LAW 23)**: `bun studio/tools/reaction-audit.mjs --project .` prints `REACTION AUDIT OK` — every reaction ≤4.0 s (target 3.0 s), silent→overlay and audio→full-frame in a real VO gap, beat-anchored, occasional/varied, credits rows present, no on-frame credit text; reaction stills show only the source-inherent Vlipsy preview mark (no added overlays), no black cut-back, no narration overlap.
5. LAW 8 sweep: every beat's shot card complete (intent/shot/move/grid/hero/text/cues/assets); no text collisions at pose or at text entry/exit frames; framing matches the grid declared in BEATS.md (bible §9). LAW 10: every transit non-horizontal; profile list logged in the decision log.
5a. Claim ledger green: every factual VO claim traced in SOURCES.md (research-sourcing skill) — no failing rows at render time.
6. Numeric audio QC: mix loudness ≈ VO anchor (−14.5 LUFS area), TP ≤ −0.9 dBTP, bed audibly ducked under speech, **and the bed is audible from second 0** — no leading silence ≥0.3 s at −38 dB (`mixVoWithBus(..., { trimLead: true })` skips bed pre-silence automatically; verify with ebur128/silencedetect).
7. Credits CSV + `synopsis.txt` complete and current (contributors, sources with links, spec block — see §3); zip rebuilt per LAW 7; git commit.
8. **YouTube package delivered** (flat-icon format): one canonical `studio/projects/<slug>/YOUTUBE.md` (clean Markdown, no `//` comments/garbled encoding; chapters match actual timings; no stale/dead-slogan chapters) plus `assets/thumbnails/thumb_A/B/C.png` (1280×720, <1MB, roster-as-thumbnail, same emblems as film), synced `assets/subtitles.en.srt`, and complete `assets/assets-credits.csv`. Publish a single package at `public/film/<slug>/youtube-package/` containing `YOUTUBE.md`, `subtitles.en.srt`, `thumb_A/B/C.png`, `assets-credits.csv`; **no loose duplicate YouTube/thumb/SRT files in `public/film/<slug>/` root**. **Thumbnail design**: pure white | full 2×5 grid of iconified medallions | thick black rims | marker labels | NO title/logo/arrow/bottom/credit text. **Emblem law**: one generated subject image per item, iconified in code and reused in roster/chapter band/thumbnail (`art.mjs` owns `ICON_IMAGES`) — mismatch is a defect.

## 7 · Incident log (do not repeat)

- **Silent concat truncation** — corrupt `part_0244.mp4` (missing moov) shipped 8.1 s of picture under 32.5 s of audio → LAW 3.
- **Floating cow tail** — tail root outside the rump silhouette → LAW 5.
- **Strike-through underline** — the BRAVEST underline dipped onto "IN HISTORY." → LAW 6 (re-timed `underlineF` to land on the last spoken word).
- **Viewport spill** — "WE EVOLVED FOR IT." beheaded at the top edge at t=23.5–26.6 → LAW 4.
- **Zip bloat** — archive reached 146 MB because `studio/models/*` was not excluded → LAW 7.
- **Sandbox wipe (Nov 2026)** — the sandbox reset erased the working tree and git history. Survivors: the user's `upload/` files, including the delivered film itself. The delivered MP4 of project 001 (`001-the-bravest-snack-in-history.mp4`, 976 frames / 32.533 s) is the **canonical artifact**; it was restored from the user's upload. Lesson: publish early, commit often — a file that exists only in the sandbox does not exist.
- **Required source assets (Nov 2026)** — user directive: a film with zero external source material is a failure (002 originally shipped picture with no external asset; fixed with a CC0 Cleveland Museum ink-cake print and a PD Gutenberg Bible leaf; LAW 9 added).
- **Print drop-ins breach LAW 4** — `drawPrint` `drop:` entries travel 340px from above the board and necessarily cross the top safe band; the new `studio/tools/safearea.mjs` flagged them. Fix: prints fade in situ (`alpha:`), never dropped across the band.
- **Silent bed opening** — a 0.2s of leading silence in the CC0 Satie bed left the film opening musically dead; `mixVoWithBus` gained `trimLead: true` to skip bed pre-silence. Verify audibility from 0:00, not just LUFS.
- **Policy change (Nov 2026)** — LAW 1 re-issued: licensed, real (non-AI) stock images/video/clips are now allowed in the timeline (grade-matched plates/B-roll or printed props), not just props. AI-generated media remains banned forever. MUSIC LAW clarified to **open public-domain / openly-licensed classical recordings from public data sources** (Commons/Openverse/Musopen/archive.org/IMSLP/federal archives) with both composition and performance PD/CC0. New **LAW 8** and the binding bible `.agents/skills/cinematic-motion-graphics/SKILL.md` codify per-beat shot cards, thirds/phi framing, animation/VFX/typography law, and zero text collisions.
- **Scene scramble (Nov 2026)** - 003 shipped with scenes out of order: `out/list.txt` was byte-sorted, so the final 244-frame chunk (`part_10004`) played second; concat is order-blind and all duration gates passed. Fixed in `buildlib.mjs` (numeric sort + first-part-0 + list rewrite), verified by frame-diff against `render.mjs stills`. -> LAW 3b.
- **Stale 16:9 parts (Nov 2026)** - re-rendering at a new frame count into `out/16x9/` kept old parts from the previous render; concat swept them in -> +17 phantom frames, caught only by the FINAL-FILE LAW probe. `deliver.mjs` now wipes the out-dir first. -> LAW 3b.
- **Invisible vibe plate + per-frame rebuild freeze (Nov 2026)** - one whole-board Song Nian stretch at alpha 0.09 read as blank paper; the "fix" (tiled feathered plate) rebuilt a 7200x4800 canvas every frame, freezing the LAW 4 sweep past an hour. Fixed by module-load tile construction + viewport culling + alpha ~0.16. -> LAW 11.
- **SRT tool overwrote narration.txt (Nov 2026)** - `srt.mjs <vo-timings.whisper.json> <out.srt>` takes the OUTPUT path as its 2nd arg; following a stale usage guess clobbered `narration.txt`. Recovered from the generated SRT (it was the correct new captions). Arg order is now documented as `bun studio/tools/srt.mjs assets/vo-timings.whisper.json assets/subtitles.en.srt`.
- **Horizontal screensaver camera (Nov 2026)** — 001 and 002 originally rode the board with the same left→right vector through every scene; user directive: transitions must vary (diagonal up/down, arcs). **LAW 10** added: `makeVariedRail()` (deterministic, anti-repeat, sign-alternating) or equivalent hand-keyed diagonals are mandatory; LAW 4 gates the variety.
- **End-card overlap + dead-air void (Nov 2026)** — 002's `IT REMEMBERS.` stamp sat on the ink pool (v10 pass); a ~2.5 s window of blank paper separated zone C's dissolve from the drop. Fix: end cards are laid as banded strata (≥40px gaps, never restack without re-checking bands), zones hand off through **carry-over prints** that fully dissolve into the next hero, and no ≥1.5 s zero-motion/blank window survives the audit — the cinematic bible carries the **end-card stack contract** + **dead-air rule**; templates ship the end-card skeleton.
- **Series card text overlap (Dec 2026)** — `drawSeriesCard` drew a subtitle at y=1000 ("EVERY ABSURD TAX...") that overlapped the roster icons' labels and breached the 60px bottom safe area. Fix: removed the duplicate subtitle; series card now shows only "MORE FILMS FROM THIS SERIES" at y=60 (well within safe area). LAW 4 + LAW 16 enforced.
- **Annotation sticker boxes on flat-icon stage (Dec 2026)** — `drawNote` rendered white sticker boxes with black rims on the black stage. Fix: occasional reactionary/commentary `* ` label (not dry label), bold white on small black backing, bottom-left inside the image; no decorative box/rim/sticker.
- **Ken Burns zoom overrun (Dec 2026)** — `shotZoom` allowed up to 1.42× upscale with pan drift; reference measures ≤5% scale drift over hold (REFERENCE-SPEC §3). Fix: `shotZoom` base 1.0–1.05×; Ken Burns limited to ±2.5% over hold; pan removed.
- **Initials in thumbnail/roster discs (Dec 2026)** — art.mjs loaded icons from wrong path and async load was not awaited; thumbnails rendered with initial-letter fallback circles. Fix: load from `assets/icons/generated/<key>_icon.png`, `await loadIcons()` at top level, never render initials — missing icon is a hard error/warning, not a letter. Thumbnails A/B/C must show the real icon images identical to film emblems.
- **Shape/element animation in content scenes (Dec 2026)** — playing-card/hair-powder scenes used code-drawn graphics/shapes instead of image-based stills. Fix: content scenes are **image-based only** (licensed stills/plates). Shape/element/code-drawn animation is allowed **only in outro/closing cards** (series/CTA/point/end). No drawGraphic/payers/timeline/subscribe-style content graphics.
- **Band emblem/title vertical misalignment and padding (Dec 2026)** — title at y=116 while emblem cy=132; emblem bottom padding ~1px. Fix: title at `TITLE_CY=108` (unchanged), emblem `D=103, CY=111.5, CX=1770` with **40px bottom padding** to band seam (top 60, bottom 163, LAW 4 safe). **Superseded 5 Dec 2026 by the user-confirmed 1.5× emblem standard — see §8.1: D=154.5, rim 14 px, centre (1770,111.5), top 34.25 px (deliberate emblem-only exception).** Verify alignment in QC stills.
- **Dead slogan end card (Dec 2026)** — outro ended with "That's the point" card instead of actionable CTA. Fix: final sequence must end with a clear CTA (subscribe/like/share/follow); never a dead slogan card. Enforced in skills/docs.
- **Image cropped/clipped in stage (Dec 2026)** — stills rendered full-width/cropped by Ken Burns scaling past stage bounds. Fix: contain-fit inside 1920×877, full image always visible, no crop/clip at any frame; Ken Burns capped to stage bounds.
- **Annotation overload + bad placement (Dec 2026)** — every image had a bottom-left note. Fix: annotations occasional only, reactionary/commentary tone, bold `* ` prefix, bottom-left inside the image; no decorative box/rim/sticker.
- **Wrong asset context (Dec 2026)** — 04-window/09 (modern budgeting spreadsheet screenshot) used in Window Tax chapter and synthesis, breaking historical context. Fix: replaced with contextually appropriate window-tax images; added rule that stills must be contextually accurate (no anachronistic/off-topic UI screenshots).
- **Intro roster confusion (Dec 2026)** — all/multiple items highlighted while narration named only specific items. Fix: intro roster is **all-bright by default** (all emblems+labels full alpha). On a word-synced, **exclusive transient pulse**, only the named item stays full alpha while that word/phrase is spoken and all other emblems+labels dim; after the word, everything returns to full alpha. No hold across unrelated narration; no semantic spillover (face→beard only, never hat/hair powder unless named). Synthesis/recap lists may use sequential one-at-a-time handoff when items are named in order.
- **Transition SFX noise / double SFX (Dec 2026)** — per-cut blink/ping soft ticks stacked with page turns, creating noisy/delayed transitions; and page-turn fired even when the underlying asset didn't change (same still, different note/variant), sounding like a misaligned double. Fix: **soft page-turn only on intra-topic image/asset transitions where the displayed asset actually changes** (skip same `dir:still`/asset key), very subtle ambient gain ~0.04–0.06, short/dry/no harsh tail; **soft bell/ping only on scene/topic transitions** (chapter-to-chapter, e.g. beard→hat), no page-turn stacked on that boundary; **no blink/ping/soft tick on every cut**. Dedupe SFX by timestamp+kind; no delay between transition sounds.
- **Unreadable short holds (Dec 2026)** — annotated visuals flashed too quickly to read. Fix: annotated/commentary visuals target **>=3.0s** (2.4s floor in tight chapters); other still/graphic/roster visuals target **>=2.5s** (2.0s floor in tight chapters). Allocate holds within VO timeline.
- **Broken YOUTUBE.md markup (Dec 2026)** — YOUTUBE.md had `//` comments, garbled encoding, stale chapters, and markdown heading issues. Fix: YOUTUBE.md must be clean Markdown (no `//` comments, no garbled encoding/control chars, no leading backslashes, valid heading syntax e.g. no `#Hashtag` without space used as heading, balanced fences). Chapters must match actual timings/end cards. Run a syntax/markup sanity check before packaging.
- **CTA icons unsuitable (Dec 2026)** — random heart/home/star icons on subscribe card. Fix: CTA uses proper YouTube-oriented icons (**thumbs up Like, subscribe bell, share arrow**) with a **YouTube red accent** (#E53935) on subscribe pill/bell; no random/unsuitable icons.
- **Devanagari tofu in thumbnails (Dec 2026)** — 009's thumbnail tool imported the English `FONT` map (`display: 'sans-serif'`) while drawing Hindi labels, so every thumbnail shipped error boxes even though the film's band titles were correct. Fix: thumbnail imports the project's script map (`art.mjs → FONT = FONT_HI`, Mukta ExtraBold), `font-check` gate added, and the rule is codified as **LAW 20**. Any tool that renders text must resolve the language's font map.
- **Missing reaction cards in a full render (Dec 2026)** — every chunk worker shares one `ReactionClipStore`; `prepare()` used to unload any clip outside the *calling* chunk's window, evicting clips a slower worker was still drawing. World stills at the same time were correct, so the defect only appeared in the published master (sparse reactions missing). Fix: render windows are ref-counted — `prepare()` returns `release()`, and a clip unloads only when no live window needs it (`engine/reactions.mjs`); `buildlib`/`compose` call the release after each chunk. Re-render any reaction film built before this fix.
- **Project media pushed to the template repo (Dec 2026)** — masters, stills and project sources are large/local-only. `.gitignore` now excludes `studio/projects/` and `public/film/`, and `bun run preflight` blocks staged project paths, media/archive/model binaries and >20 MB files (**LAW 21**).
- **Padded Vlipsy previews read as card frames (Dec 2026)** — 21 of 009's 52 reaction sources were 4:3 or 2.39:1 clips padded to a 16:9 canvas with baked black bars; inside the borderless rounded cards the bars looked like the banned frame/rim. The mark sits in the padding, so cropping would cut it. Fix: reject padded sources at selection and swap in native 16:9 clips (frame scan, edge padding ≤ 8 px); LAW 23 + REACTIONS.md + reaction-sourcing now require native 16:9.

---

## 8 · Format profiles & browser sourcing (user directive, 30 Nov 2026)

### 8.1 Flat-icon explainer profile (close to, not a copy of, `abc explainer`)

The user reviewed YouTube `Z80UbCmLZq4` and the wider `abc explainer` catalog (235 videos; 233 titles begin with "Every", 231 say "Explained", median runtime ≈16 min) and directed: adopt that **format**, not that channel's religion niche, wording, icons or watermarked stock. Projects declaring `format: flat-icon-explainer` in `PROJECT.md` use this profile; the binding craft manual is `.agents/skills/flat-explainer-format/SKILL.md`.

**List-collection rule (binding).** Titles of the form **"Every [adjective] [category] You've Never Heard Of Explained"** are **list collections** of ~8–12 distinct items, each with its own chapter title and emblem — not single-topic essays. The reference uses ten named topics; our episode 004 is rebuilt as ten alphabets/scripts. The opener is a 2×5 icon grid of the items; each chapter's band title names its item and carries an item-specific emblem; every item serves one larger question; a synthesis/end card closes the collection. Hard cuts between items; no paper rail.

Geometry (**author at 1920×1080**; 1280×720 measurements scale ×1.5). Full measurement record: `studio/REFERENCE-SPEC.md`; craft manual: `.agents/skills/flat-explainer-format/SKILL.md`.
- Top white band **18.75% of frame height (203 px at 1080)**: one line, centred, marker font ≈108 px, chapter title naming the item + one flat circular **item-specific** emblem. **Confirmed emblem standard (user directive, 5 Dec 2026): disc D=154.5 at centre (1770,111.5)** — y 34.25–188.75 (top clearance 34.25 px; bottom 14.25 px above the band seam), **14 px black ring** (same absolute rim as the 2×5 roster/thumbnail emblems), bright flat fill, 2–5 stroke original glyph. The tight top is a deliberate **emblem-only exception** to the 60 px text band, confirmed after the 2×/1.5× tests; 2× (D=206) is banned — it spills the stage and clips the rim; do not shrink back to 103. Title at `TITLE_CY=108`; keep its right edge ≤1650 at 108 px (≥40 px to the disc at 1692.75).
- Stage below (y 203–1080, **877 px**) is pure black and **image-led**: one licensed still at a time, scaled to **fill the full stage height** (`h=877`, `w=877×aspect`, centred; cap 92% W), flush to the bottom edge, no border/shadow, deterministic Ken Burns ≤5%. This is the measured reference rule; the old 44%/61% width figures were artefacts.
- **Multiple stills per chapter, not one.** A chapter runs 7–9 stills of **8–14 s** each, hard-cut on VO units; the band title/emblem stay fixed while the stage changes. Roster card (2×5) reappears for **1.5–2.2 s** at each chapter start with the current item highlighted.
- captions delivered as SRT/CC sidecar (not burned in). Stage carries band, still, and **occasional annotations only** (not every image): **reactionary/commentary** (opinion reaction to the narration, Gen-Z/meme tone, not dry labels) — bold `* ` prefix, white on small black backing, **bottom-left inside the image**. No caption block/box/rim/sticker.
- **Full-image contain-fit, never cropped**: every still/asset renders fully inside the 1920×877 stage. No cropping, no clipping, no overflow; Ken Burns/animation must keep the full image visible at every frame. Letterbox as needed.
- **Asset contextual accuracy (no anachronistic/off-topic stills)**: every still must be visually relevant to the beat (e.g. no modern spreadsheet/OS/UI screenshots in historical chapters unless intentionally used as explicit commentary — and even then avoid). Verify image content matches the subject; reject off-topic assets even if licensed.
- Opener: full-white 2×5 grid of flat circular icon cards with marker-font labels naming the items — also the thumbnail grammar. The VO hook is a curiosity question about the larger pattern — never the title restated; the title lives in the thumbnail and metadata. Hard cuts between chapters; **no continuous paper rail, no grain/vignette, no watermarked stock** (the source-inherent Vlipsy mark on licensed reaction previews is the only exception), **no on-frame credits**.
- End card: title + one question only, with one short synthesis line tying the items back to the larger question (LAW 16).

**Thumbnail (measured, user directive Dec 2026).** The episode thumbnail IS the roster: a pure-white **2×5 grid of the collection's own emblems** — the same iconified medallions used in the intro roster and beside every chapter title — discs ≈15.5–17% of frame width (~198 px at 1280) with thick black rims (~7% of D), marker labels underneath (≤2 lines), **no title text, no logo, no arrow, no bottom text, no credits**. Ship **exactly three variants**: A bare grid, B bordered roster card on off-white, C bold double-rim. See `studio/REFERENCE-SPEC.md` and the flat-explainer skill §14–15.

**Reaction / pop-culture layer (user directive Dec 2026 — supersedes the flat-card rule).** Narration may use pop-culture analogies and reaction beats; when a reaction is shown it is a **real licensed clip**, never a drawn card (LAW 23). Default trusted source: **Vlipsy** (search → clip page → public preview file → trim ≤3 s). `memes.co.in` is discovery-only — its terms forbid copying or commercial reuse. Reactions are **rounded muted overlay cards** (~560×340, **no border/frame/rim**, soft shadow, ~0.32 s ease in/out), always muted — a clip with source audio is fine, its audio is stripped at prep; **full-frame** is only for a clip whose dialogue is the point, inside a real VO gap with the narration paused. **4.0 s hard maximum, 3.0 s target.** Per-image cadence: opener hook within ~4 s, then one per still/image beat where it fits with ≥6 s between starts, never the same clip twice, never two in a row on the same side; always on a narration/visual beat, never on victims; none on recap/end/CTA cards. Credits rows in `assets/assets-credits.csv`; no license text on any frame (LAW 16).

**Generated icon art exception (user directive 30 Nov 2026; pipeline fixed Dec 2026).** LAW 1's ban on AI-generated media is **narrowly lifted for original flat icon/glyph artwork generated locally with SDXS-512 Q8_0** (model `concedo/sdxs-512-tinySDdistilled_Q8_0.gguf`). Use the repo-local inference tool: `python studio/tools/icon-gen/generate.py --check`. **Default behavior:** local backend — if model is missing in `models/sdxs-512/`, download it automatically; run local inference via `sd-cli` (stable-diffusion.cpp). ComfyUI is **only** used when explicitly requested (`--backend comfyui --comfyui-url <url>`); if ComfyUI is requested, ask the user for the ComfyUI location/URL. Same settings: steps 1, cfg 1, 512x512, seed, no negative prompt. The model must be asked for a **plain centred picture of the subject only** — never for a "flat icon"/"line art"/circle; iconification (circular cover-crop → flat item-colour field → inner shadow → thick black rim) happens in code (`art.mjs drawEmblem`, tuning in `assets/icons/icons.json`). One asset per item, reused byte-for-byte in the roster, chapter band and thumbnail; a code glyph in one place and a generated image in another is the 006 defect. Log every generated file in the credits CSV; no generated likeness of a real person and no generated "evidence" image. All other AI-media bans remain.

All hard laws otherwise remain binding: LAW 9 (≥1 real licensed asset + credits CSV rows), LAW 16 (no on-frame credit/license text), LAW 2 (VO-driven length, 12–20 min), LAW 14 (sheet + preview + explicit confirmation), LAW 17 (land before the word). LAW 10's "varied transit" rule applies only to films that actually use camera transits; cut-based chapters have no transit to vary. LAW 4 and LAW 8 are enforced at the declared format's resolution.

### 8.2 Browser-first image sourcing

The user directed that agents may now use the in-app `browser` tool to search Google Images, Pinterest and other popular image sites for assets, then follow the same verification/credit workflow. See the updated `.agents/skills/get-image/SKILL.md`: **search-result thumbnails and Pinterest pins are discovery only** — trace to the original source page, verify a licence permitting our use, download the licensed original, grade-match, add the credits-CSV row, attribute off-frame (LAW 16). An unverifiable licence means reject the asset. This does not loosen LAW 9 (licensed real asset mandatory); the only LAW 1 exception is the narrow locally-generated flat icon-art carve-out in §8.1.

### 8.3 Explainer concept & content

`explainerBible.md` carries the format concept, episode structure, visual system, and production template for flat-icon explainer videos; `studio/PROJECTS.md` carries the idea backlog; each project's `CONTENT-STRATEGY.md` traces the originality check. This repo is a **template/skill/codebase for agents** to create original explainer videos in this format — not a channel brand. Content must be original (no substantive existing YouTube video on the same topic), evidence-led, and witty without mocking subjects.
