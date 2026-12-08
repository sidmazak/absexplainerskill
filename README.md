# Flat-Icon Explainer Template

A reusable **template + skill + codebase** for agents to create original flat-icon explainer videos in a consistent format and style.

This repo is not a channel brand. It is a production-ready explainer format: white band + black stage, image-led chapters, word-synced roster pulses, reactionary annotations, licensed assets, and hard QA laws.

## What this is for

- Create "Every..." list-collection explainers (8–12 distinct items) or other flat-icon explainer episodes.
- Keep visual grammar consistent: 1920×1080, 203px white title band, 877px black stage, contain-fit stills, no on-frame credits.
- Produce evidence-led, original videos with traceable claims and licensed assets.

## Key files

- `AGENTS.md` — hard production laws, workflow, and definition of done.
- `explainerBible.md` — concept/template bible for the format.
- `.agents/skills/flat-explainer-format/SKILL.md` — binding visual craft spec.
- `.agents/skills/opuscar-video-studio/SKILL.md` — studio workflow.
- `.agents/skills/research-sourcing/SKILL.md` — claim ledger / fact-check discipline.
- `.agents/skills/get-image/SKILL.md` — licensed asset discovery.
- `studio/engine/` — reusable rendering/audio/composition engine.
- `studio/projects/` — per-episode projects.
- `studio/tools/` — ASR/TTS/SRT/safearea/delivery helpers.

## Format highlights

- **Band/emblem standard (user-confirmed Dec 2026):** `EMBLEM_D=154.5`, `EMBLEM_RING_W=14`, `EMBLEM_CX=1770`, `EMBLEM_CY=111.5`, `TITLE_CY=108` — top 34.25 px (deliberate emblem-only exception to the 60 px text band), bottom 188.75, 14.25 px above the 203 px seam.
- **Intro roster:** all-bright by default. Word-synced exclusive transient pulses — named item stays full alpha while spoken, all other emblems+labels dim; everything returns to full alpha after the word. No hold across unrelated narration; no semantic spillover.
- **Stills:** contain-fit, full image visible, no crop/clip; Ken Burns capped to stage bounds; **every still animates in and out** (`engine/motion.mjs → stillMotion` — reveal-in, hold push/pan, reveal-out; LAW 19).
- **Annotations:** occasional only, reactionary/commentary, bold `* ` prefix, white on small black backing, bottom-left inside image.
- **Captions:** SRT/CC sidecar only; no baked narration captions.
- **Language fonts:** every non-English film uses a real registered script face for all text layers and thumbnails (Hindi = Mukta ExtraBold / Mukta / Tiro Devanagari Hindi). `bun run font-check --lang <code>` is the gate; never draw Devanagari with the English `FONT` (LAW 20).
- **Rights:** no AI-generated media except the narrow local flat-icon glyph carve-out documented in AGENTS/skills; real licensed assets required; credits in CSV + description; no on-frame credit/license text.

## Quick start (existing project)

```bash
bun install
cd studio/projects/006-obsolete-taxes
bun build.mjs --sheet      # scene sheet / overview
bun build.mjs --preview    # 30s preview
bun build.mjs --yes        # full render (after confirmation)
```

## Verify published output

```bash
ffprobe -v error -count_frames -select_streams v:0 \
  -show_entries stream=nb_read_frames,duration -of default=noprint_wrappers=1 \
  public/film/<slug>/<slug>.mp4
ffprobe -v error -select_streams a:0 \
  -show_entries stream=duration -of default=noprint_wrappers=1 \
  public/film/<slug>/<slug>.mp4
```

## Notes

- Read `AGENTS.md` before making changes. It contains hard laws and incident-learned rules.
- Run `bun run font-check --lang <code>` before sheet/preview/thumbnails/render; run `bun run preflight` before every commit.
- This is a template repo: `studio/projects/` and `public/film/` stay local and gitignored. Never commit project sources, masters, stills, zips, model weights or heavy binaries (LAW 21).
- Use this template to make original explainers, not copies of existing channels/videos.