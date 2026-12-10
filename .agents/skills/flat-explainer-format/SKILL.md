---
name: flat-explainer-format
description: Binding craft spec for the "flat-icon explainer" format — 1920×1080 design space, white title band (18.75% height) + pure-black image-led stage, stills full-image contain-fit (never cropped), marker-font chapter titles naming each list item, a flat circular item emblem, 7–9 hard-cut stills per chapter, a recurring 2×5 roster card, occasional * bold reactionary commentary annotations (bottom-left, inside the image), and SRT/CC sidecar captions (never burned in). For "Every …" titles, a list collection of ~8–12 items. Derived by direct pixel measurement of YouTube video Z80UbCmLZq4 ("abc explainer") and specified in studio/REFERENCE-SPEC.md. Use when a project declares `format: flat-icon-explainer`; AGENTS.md hard laws still win. Close-but-not-copy: never the reference's niche, wording, icons or watermarked imagery — only the visual grammar.
---

# Flat-Icon Explainer — Format Profile (binding)

**Provenance.** Every number below is a direct measurement of YouTube `Z80UbCmLZq4` (*Every Pre-Apocalypse Religion You've Never Heard Of Explained*, abc explainer, 1094 s, 10 chapters) captured at native 1280×720 in the in-app browser and measured on canvas. The measurement record is `studio/REFERENCE-SPEC.md`. Earlier "44% width" and "61% width" still figures in this skill were artefacts and are retired.

## 0 · Authority & non-copying guard (read first)

1. **AGENTS.md hard laws always win**, in particular: **LAW 1** (narrow SDXS-512 flat-icon carve-out; default local tool `python studio/tools/icon-gen/generate.py` auto-downloads model and runs local inference; ComfyUI only when explicitly requested), **LAW 9** (≥1 real licensed external asset in-frame + `assets/assets-credits.csv` row), **LAW 16** (zero on-frame credit/license/source text), **LAW 14** (scene sheet + 30 s preview + explicit user confirmation before any full render). LAW 2, LAW 3, LAW 4 and LAW 8 apply unchanged.
2. **Do not copy the reference's niche, wording, phrases, icons, glyph set, compositions or any watermarked imagery.** Write original house-voice VO; source our own licensed stills; draw our own glyphs. Every factual claim goes through `research-sourcing` (`SOURCES.md`).
3. This profile **replaces** the paper-world conventions (texture, boil, Catmull-Rom rail, vignette/grain) for projects that declare it. It does **not** replace shot-card, QC, asset, audio or publish discipline.
4. Declare it in `PROJECT.md`, `BEATS.md` and the project clock (`T.format = 'flat-icon-explainer'`). Sections §0a, §0b and §1 are binding.

## 0a · List-collection grammar (binding)

Episodes titled **"Every [adjective] [category] You've Never Heard Of Explained"** are **list collections**, not single-topic essays:

1. **Item count 8–12**, one chapter per item. A ten-item episode opens with exactly **2 rows × 5 columns** in VO order (§3).
2. **The band title names the item** ("The Window Tax"), marker font, never "Chapter 3".
3. **The emblem is item-specific**: unique original glyph + unique flat colour, reused on the roster card and the chapter disc under the same `icon id`.
4. **Every chapter carries its own licensed stills** (7–9, §6); no photo is reused across two items unless it is the same artefact shown in a different crop, and that reuse is logged.
5. **All items serve one larger question**, stated in the framing chapter and answered in the synthesis.
6. **A synthesis / end card closes the collection** (§9): title + one question, one short synthesis line, then a clear CTA card (subscribe / like / share / follow). No credits block. **Never end on a dead slogan card - final frame must be an actionable CTA (subscribe/like/share/follow) with proper YouTube-oriented icons (thumbs up, subscribe bell, share arrow) and YouTube red accent (#E53935); no random/unsuitable icons.
7. **Hard cuts only.** No rails, so LAW 10's transit rule does not apply; its anti-monotone intent is honoured at cut level (§6).

A beat whose shot card does not name its item, `icon id`, still and the larger question is not renderable (LAW 8).

## 0b · Image-led stage (binding; captions are sidecar-only)

The stage carries only:

1. the white band (item title + emblem),
2. **one image at a time**, and
3. **occasional annotations only** (not every image) — a short **reactionary/commentary** label (opinion reaction to the narration, Gen-Z/meme tone; not a dry informational label). Format: `* ` prefix, bold white text on small black backing, **bottom-left inside the image**. Never a caption block, never decorative box/rim/sticker.

**No baked narration captions — ever.** Subtitles ship only as `assets/subtitles.en.srt`, timed from `assets/vo-timings.whisper.json`. Do not draw spoken words into frames, stills, sheets or thumbnails.

LAW 9 is satisfied by the licensed stills; LAW 16 still bans credit text; LAW 8's collision test applies to band title vs emblem vs occasional annotation only.

## 1 · Design space & geometry (author in 1920×1080)

All coordinates are **1920×1080 design px**. The 1280×720 measurements convert by `s = 1.5`.

| Element | 1920×1080 design px | 1280×720 measured | Rule |
|---|---|---|---|
| Frame | 1920 × 1080 | 1280 × 720 | 16:9 master |
| White band | `bandH = 0.1875·H = 203` | 135 | pure `#ffffff`, hard seam |
| Chapter title | font ≈ 108, cap height ≈ 96, bbox y 72–168, centred x=960 | cap 64, bbox y 48–112 | marker font, black |
| Emblem | `D = 182`, centre (1811, 108) | 121, centre (1207, 72) | 14 px black ring, flat fill, glyph |
| Black stage | y ∈ [203, 1080], `h = 877` | 135–720 (585) | pure `#000000` |
| Still | contain-fit inside 1920×877 stage | — | **full image visible, never cropped/clipped**; letterbox as needed |
| Roster card | 2×5 grid on white, `D = min(0.18·W, (W−180−4g)/5)` | grid at 0 s / 110 s / 211 s | 1.5–2.2 s at chapter starts |
| Annotation | bold sans, 1 line, `* ` reactionary commentary | — | bottom-left inside the image; occasional only; not a dry label |
| Captions | **sidecar only** | — | §5 |

**Safe-area reconciliation (binding, Dec 2026; updated 5 Dec 2026).** The reference's 182 px emblem breaches LAW 4. House standard (user-confirmed after the 2×/1.5× tests): **D=154.5 at centre (1770,111.5)**, 14 px black ring (same absolute rim as the 2×5 roster/thumbnail emblems) → x 1692.75–1847.25 (right margin 72.75 px), y 34.25–188.75. The **34.25 px top clearance** (25.75 px inside the 60 px text band) and **14.25 px bottom padding** to the 203 px seam are a deliberate **emblem-only exception** — do not shrink back to 103 and do not grow to 206 (2× spills the stage and clips the rim). Title at `TITLE_CY=108`; keep the title's right edge ≤1650 at 108 px (≥40 px to the disc at 1692.75).

- Title must not collide with the emblem: keep the title's right edge ≤ 1650 at 108 px (≥40 px clearance to the disc's left edge at 1692.75); shrink to 96 px or wrap to ≤ 2 lines if longer.
- The entire still must be visible inside the stage (1920×877). Contain-fit, centered; never cropped/clipped. If aspect leaves gutters, gutters are black stage.
- No caption box exists.

## 2 · Frame anatomy (draw order)

1. Fill `#ffffff`; fill stage `#000000` from y=203. Hard seam.
2. Draw the item title centred at x=960, cap-box y 72–168, marker font, black.
3. Draw the emblem: white backing disc → flat fill → **14 px black ring** → original glyph; `D=154.5` at (1770,111.5), 14.25 px bottom padding to the 203 px band seam.
4. Draw **one** still contain-fit inside the stage so the **full image is visible** (no crop, no clip). Center it. **LAW 22:** the shot's planned preset supplies the entry reveal (settle / push / drift / iris / wipe / curtain / tear / tilt / rack), a continuous hold move, then a **hard cut** — the outgoing plate holds full to the cut, never fades to black. Never static, never cropped, never a cross-fade between two plates. Motion is planned from chapter structure (`buildStillTimeline` → `shotState`), never improvised per still.
5. Occasional annotation only: **reactionary/commentary** (opinion reaction to narration), bold `* ` prefix, white on small black backing, bottom-left inside the image. No dry labels, no caption block, no decorative box/rim/sticker.
6. Nothing else. No grain, vignette, paper, boil, watermark, credit text.

For a **two-up** comparison inside one chapter (allowed at most once per chapter), split the still box into two stage-height images with a 40 px black gutter; never place text between them.

## 3 · Roster card (opening and chapter recap)

- Entire frame white; no band, no stage.
- **2 rows × 5 columns** of circular icon cards in VO order: flat bright disc, thick black ring, original item glyph, marker label directly below.
- `D ≈ 0.18·W ≈ 346`, capped so the grid clears the 60 px band: `D = min(0.18·W, (W−180−4g)/5)` with `g ≥ 36`.
- Labels 40–46 px, centred, ≥ 28 px below the disc, ≤ 2 lines.
- **Opening (hook):** word-synced, **exclusive transient pulses**. The roster is **all-bright by default** (all emblems+labels full alpha). When the narrator names an item, that item stays full alpha and **all other emblems+labels dim** for the word/phrase (short fade in/out, ~0.35–0.7s pulse), then **everything returns to full alpha**. No hold across unrelated narration. No semantic spillover (e.g. "face" highlights beard only — never hat/hair powder unless those words are spoken). Map every highlight to an actual VO word timestamp.
- **Hook question:** the opening VO is a curiosity question about the collection's larger pattern — **never the episode title or a flat restatement of it** (the title lives in the thumbnail and metadata). The question must make the viewer need the answer; the list follows immediately. If the question names items, pulse them word-synced; if it names none, keep the roster all-bright.
- **Chapter recap:** the same grid reappears for **1.5–2.2 s** at each chapter start, with the current item at full opacity and the other nine at 22–30%; then hard cut to the chapter's first still. This is measured reference behaviour (white-pixel share ≈0.56 at 0 s, 110 s, 211 s) and is part of the format, not an optional flourish. Recap/synthesis lists may use sequential one-at-a-time handoff when items are named in order.

## 4 · Chapter beat grammar

- **One item per chapter**, 7–9 stills, one emblem, one title. The band is stable across the chapter's cuts; only the stage changes.
- Chapter title ≤ 32 characters, ≤ 2 lines, names the item.
- Emblem glyph: 2–5 strokes, unique, no logo, no religious symbol, no traced reference icon.
- Holds: annotated/commentary visuals target **>=3.0s** (2.4s floor in tight chapters), other still/graphic/roster visuals target **>=2.5s** (2.0s floor in tight chapters). Typical 8–14s where VO allows; cuts land on VO units. No unreadable flash holds.
- No dissolve, wipe, zoom-through or rail **between shots/chapters** — cuts stay hard. (Each still's own reveal-in/out inside its window is required by LAW 19 and is not a transition between shots.)

## 5 · Captions: sidecar only

- `assets/subtitles.en.srt`, ≤ 2 lines, ≤ 42 chars/line, ≤ 15 chars/s.
- Timing from our `vo-timings.whisper.json`; cues enter on the first word ±2 frames.
- Generate: `bun studio/tools/srt.mjs assets/vo-timings.whisper.json assets/subtitles.en.srt` (output path is the **2nd** arg).
- No credit/licence text in the sidecar (LAW 16).

## 6 · Cut rhythm & anti-monotone

- Hard cuts on VO sentence boundaries ±100 ms.
- 7–9 stills per chapter; 8–14 s holds.
- **Motion is planned from structure (LAW 22).** `STILLS = buildStillTimeline(T.chapters)` assigns every still a preset: one rotating signature at the chapter opener (`curtain → wipe → tear → tilt → iris`), one `rack` on the chapter's portrait/artifact, `push`/`drift` alternating in between, `settle` to close. Adjacent stills never repeat a preset; signature density ≤30 %. Run `bun studio/tools/motion-audit.mjs --project .` and get `MOTION AUDIT OK`.
- **Full-image, no black-dip grammar (LAW 22):** contain-fit, `scale ≤ 1.0`, drift clamped to letterbox slack; reveals are subject-first and complete within 0.9 s; intra-chapter cuts are hard (outgoing holds full to the cut, incoming opaque on first frame). No cross-fades, no fade-to-black between stills. If contain-fit leaves no slack, that axis simply does not move — never zoom past 1.0.
- **Refresh beats (LAW 22, binding):** no hold is one unbroken move. `buildStillTimeline()` stamps `plan.beats` so refresh events (still starts + beats) are never more than **3.8 s** apart; each beat is a 1.15 s breath (1 % pull-back + 5 px nudge toward the subject, clamped to slack, never above scale 1.0). Run `bun studio/tools/pacing-audit.mjs --project .` → `PACING AUDIT OK` (fails a gap >4.2 s, a missing `mood`, or a dead-air window).
- **SFX:** soft natural **page-turn only on intra-topic image/asset transitions where the displayed asset actually changes** (skip same still/asset key), very subtle ambient gain ~0.04–0.06, short/dry/no harsh click/tail; soft **bell/ping only on scene/topic transitions** (chapter-to-chapter); no blink/ping/soft tick on every cut; dedupe by timestamp+kind; no stacked/delayed transition sounds. Music bed never stops; bed gain tuned under VO, non-competing (typ. 0.12–0.20, default ~0.15).

## 7 · Palette (flat, locked)

`#ffffff` white · `#000000` black · accents `#4DD0E1` `#0B3D91` `#FFC107` `#D32F2F` `#D81B60` `#FBC02D` `#6D4C41` `#2E7D32` `#7B1FA2` `#EF6C00`.

One accent per item (roster disc + emblem share it); adjacent items alternate hue families. No gradients, shadows, split-tone.

## 8 · Typography (max two families)

1. **Titles / labels:** OFL **Permanent Marker**, black; 108 px chapter titles; 40–46 px roster labels.
2. **Annotation / SRT:** plain sans (Archivo/Inter). Annotation is bold `* ` reactionary/commentary label on small black backing, bottom-left inside image; occasional only. SRT is sidecar only.
3. No third family, no faux bold, no stroke-on-text, no per-letter animation.
4. **Non-English scripts (LAW 20, binding):** a Hindi/Devanagari film does **not** use Permanent Marker. It resolves every text layer through `FONT_HI` — **Mukta ExtraBold** display/text, **Mukta** sans, **Tiro Devanagari Hindi** serif — registered from `studio/assets/fonts/` in `engine/style.mjs`. Band, roster labels, notes, end card, CTA and thumbnails all import the same map (`art.mjs` re-exports `FONT = FONT_HI`). Thumbnail scripts must **not** import the English `FONT` — that exact mistake shipped 009 with tofu thumbnails. Add new scripts as a `FONT_*` map + `FONT_BY_LANG` entry and gate with `bun run font-check --lang <code>` (prints OK + proof PNG). Scale-4 crops must show zero boxes/missing matras.

## 9 · End card

Title + one question + one synthesis line. Black-on-white or white-on-black, flat. **No item list, no credits, no sources, no licence text.**

## 10 · Per-beat shot card (mandatory in BEATS.md)

```
| Beat id / time | S03 · 42.0–58.5 s |
| Intent | the one thing the viewer must learn |
| List item | item 3 of 10 — "The Window Tax" (larger question: "…") |
| Layout id | 02-centered-hero (opening: flat-roster; end: 64-chapter-end) |
| Chapter title | "The Window Tax" — 108 px marker, ≤32 chars |
| Icon id | tax-window — fill #0B3D91, glyph: 3 strokes |
| Stills | 7 files · credits rows #07–#13 · holds 8–14 s |
| Cut signature | push-in / portrait / annotation "* 1696" |
| Larger question | stated in S01, answered in S12 |
| QC times | 42.0 cut · 43.0 readable · 50.0 pose · 58.0 exit |
```

## 11 · Engine integration

- Compose through `layouts.mjs` (LAW 13): chapter beats → `02-centered-hero`; roster → a registered 2×5 grid; end → `64-chapter-end` with `credits` empty. `bun studio/tools/layout-audit.mjs` must print `LAYOUT AUDIT OK`.
- Register Permanent Marker in `studio/engine/style.mjs` (`FONT.marker`), OFL row in credits.
- Render with a flat preset: zero vignette, zero grain, zero split-tone.
- Stills via `studio/engine/clips.mjs` / `get-image`; browser search is discovery only — trace, verify, download, credit.
- Gate: `--sheet` → `--preview` → explicit confirmation → `--yes` → LAW 3 probe.

## 12 · QC checklist (before `--sheet`)

1. `SAFE AREA OK`; band 203±2; title centred ±4 and clear of the emblem.
2. Emblem `D=154.5` at (1770,111.5), 14 px rim: top 34.25 px (confirmed emblem-only exception), bottom 188.75, right margin 72.75; glyph legible at 25%.
3. Every still is contain-fit inside 1920×877 stage, full image visible, no cropping/clipping at any frame; annotation occasional, bold `* ` reactionary commentary, bottom-left inside image.
4. 7–9 stills per chapter; holds 8–14 s; cut signatures alternate; roster recap present at chapter starts and 1.5–2.2 s.
5. **Motion (LAW 22):** `MOTION AUDIT OK`; every still planned and animated; reveals subject-first and complete by 0.9 s; hard cuts with no black frame; scale never >1.0; full image visible every frame; no adjacent preset repeats.
6. SRT parsed, timed, ≤2 lines, no credit text; zero baked captions.
7. Credits CSV row per still/font/music; ≥1 licensed external asset; no AI media.
8. Zero credit strings (grep `CC0|CC BY|PD|Museum|Archiv|Stock|CREDITS|SOURCES`).
9. LAW 14 sheet + preview approved before any full render.

## 13 · Kill list (instant fail)

**No placeholder/filler/code-graphic fallback in sheet/preview/final (LAW 11/14 gate fail; every chapter needs sufficient licensed contextual real stills before sheet/preview)** — Wrong band height or still fit · image cropped/clipped · missing roster recap · <6 or >10 stills in a chapter · baked narration text or caption box · annotation on every image · wrong annotation placement/style · missing `* ` prefix/bold style · credits on frame · emblem off-standard (not D=154.5 / rim 14 / centre 1770,111.5) · reused emblem · third font · grain/vignette/paper/boil · dissolve or rail · copied reference icon/wording/niche/watermarked image · uncredited asset · full render without LAW 14 confirmation · roster/band/thumbnail emblem mismatch · more or fewer than three thumbnails · zoom past 1.0 or a reveal that crops the plate · **static still / fade-to-black between stills / cross-fade double exposure / adjacent preset repeat (LAW 22)** · digits/Latin/symbols in TTS text (LAW 1c).

## 14 · Thumbnail & emblem rules

### 14.1 The thumbnail IS the roster (binding, user directive Dec 2026)
- Thumbnail: pure white **2×5 grid of the episode's own emblems** — the same ten medallions the film uses in the intro roster and beside every chapter title. No headline, no logo, no arrow, no bottom text, no credits.
- Exactly **three variants** (`thumb_A.png`, `thumb_B.png`, `thumb_C.png`) — three renditions of the same grammar, never five, never ten, never a headline poster.
- Geometry at 1280×720: disc D ≈ 198 px (15.5–17% of frame width), black rim ≈ 7% of D, marker label underneath (≤2 lines, shrunk to fit), ≥40 px side margin, ≥60 px bottom margin.
- Every medallion must be the **same asset** as the film's emblem. A thumbnail that shows something the cut does not show fails LAW 15.

### 14.2 Emblem/icon pipeline — one image per item, iconified in code
A 512-class distilled model cannot draw a finished flat icon; asking for "flat vector icon / line art / circle" produces mush and baked-in frames. The working pipeline:
1. **Prompt the subject only** — a natural, centred picture of ONE object or person ("a black tricorne hat, centred, plain white background"). No style words, no colour recipe, no "icon".
2. **Generate candidates** (4 seeds), inspect a contact sheet, pick the best, record the seed + prompt in `assets/icons/icons.json`.
3. **Iconify in code** (`art.mjs → drawEmblem`): circular cover-crop → flat item-colour field → soft inner shadow → thick black rim. Per-item `zoom`/`dy` tuning lives in `icons.json`.
4. **One asset everywhere** — intro roster, chapter recap, band emblem and every thumbnail. `art.mjs` owns `ICON_IMAGES`; never re-declare an icon map in `world.mjs` or a thumbnail script. A code glyph in one place and a generated image in another is the 006 defect.
5. Icon art is studio artwork (LAW 1 exception, AGENTS §8.1); log every file in `assets/assets-credits.csv`.

### 14.3 Reaction beats

Reactions are **real licensed clips**, never drawn cards (LAW 23). Source from
Vlipsy by default; `memes.co.in` is discovery-only. Per-image cadence: opener
~4 s, then one overlay per still/image beat where it fits, **>=6 s between
starts**, alternating side/lane. The overlay is a **rounded card ~560x340,
r~22, with no border/frame/ring** (soft shadow + subtle inner vignette only)
and is **always muted** (any clip, once its audio is stripped, while the VO
runs); **full-frame** is only for a clip whose dialogue is the point, inside a
real VO gap with narration paused. **Hard cap 4.0 s, target 3.0 s.** Vlipsy's
previews carry its inherent bottom-left mark - accept and disclose it (credits
CSV + description), never crop or paint over it; third-party watermarks/logos
remain rejects. Full workflow: `.agents/skills/reaction-sourcing/SKILL.md`; schema:
`studio/REACTIONS.md`; gate: `bun studio/tools/reaction-audit.mjs --project .`.

## 15 · YouTube deliverables (mandatory per project)

Every flat-icon-explainer episode ships a **YouTube package** alongside the MP4:

### 15.1 Required files in `studio/projects/<slug>/`
- `YOUTUBE.md` — complete metadata (title, description, chapters, sources, tags, hashtags, playlist recs, pinned comment)
- `assets/thumbnails/thumb_A.png` — bare white roster grid (reference grammar 1:1)
- `assets/thumbnails/thumb_B.png` — roster inside a white bordered card on off-white
- `assets/thumbnails/thumb_C.png` — bold double-rim roster, largest mobile legibility
- `assets/subtitles.en.srt` — sidecar captions (generated from `vo-timings.whisper.json`)
- `assets/assets-credits.csv` — every still, icon and music recording (LAW 9 / LAW 16)

### 15.2 Thumbnail design system (brand-consistent)
- **Canvas**: 1280×720; background pure white (#FFFFFF), or off-white only in the card variant
- **Emblems**: the film's own iconified medallions (`drawEmblem`), thick black rim, label in Permanent Marker
- **No** headline, subtitle, arrow, badge, logo, watermark, channel branding or credit text
- **No** stock photo pasted over the grid — the roster is the promise, the film is the proof

### 15.3 The three variants (one grammar, three renditions)
| Variant | Treatment | Use |
|---------|-----------|-----|
| **A: Bare grid** | Pure white, 198 px discs, marker labels | Default; highest small-size legibility |
| **B: Bordered card** | White rounded card + black keyline on #F1F1EE | Reads as a collection / textbook plate |
| **C: Bold double-rim** | 204 px discs, thin outer ring, heavier labels | Strongest at mobile feed size |

### 15.4 Thumbnail kill list (instant fail)
Headline or subtitle on the thumb · arrows of any kind · a hero still replacing part of the grid · fewer or more than 10 items · missing labels · a medallion that differs from the film's emblem · credit/license text · logo/watermark · disc touching the frame edge · **annotation on every image / wrong annotation placement/style**.

### 15.5 Generation Pipeline
```bash
# In project dir (icons in assets/icons/generated/, emblems via art.mjs)
bun thumbnail.mjs A   # → assets/thumbnails/thumb_A.png
bun thumbnail.mjs B   # → assets/thumbnails/thumb_B.png
bun thumbnail.mjs C   # → assets/thumbnails/thumb_C.png
```
**Font gate before thumbnails:** `bun run font-check --lang <code>` must pass, and the thumbnail tool must import the project's script font map (`art.mjs → FONT = FONT_HI` for Hindi), never `engine/style.mjs` `FONT`. Open all three PNGs and confirm real script labels — tofu/error boxes are an instant fail (LAW 20).

### 15.6 Metadata Standards (YOUTUBE.md)
- **Title**: ≤100 chars, front-loaded keywords, format `Every [Adjective] [Category] You've Never Heard Of Explained | Item1, Item2 & More`
- **Description**: chapters with timestamps, full source list with links, music credits, production credits, pinned comment template
- **Tags**: ≤500 chars, comma-separated, specific + broad
- **Hashtags**: 3–5 in description, 10+ in community post
- **Playlists**: series playlist (`Every [X] You've Never Heard Of Explained`) + 3–4 topic playlists per episode
- **A/B Test**: A→B→C rotation; start with A for the first 24 h

### 15.7 Definition of Done Addition (LAW 3 + YouTube)
After FINAL-FILE LAW passes:
1. Generate all 3 thumbnails → verify 1280×720, <1MB each, every disc matches the film emblem
2. Write/update `YOUTUBE.md` with episode-specific data
3. Verify `assets/subtitles.en.srt` exists and parses
4. Verify `assets/assets-credits.csv` has a row for every still, icon and recording
5. Copy `YOUTUBE.md`, `thumb_A/B/C.png`, `subtitles.en.srt`, `assets-credits.csv` to `public/film/<slug>/youtube-package/`
