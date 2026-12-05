# Explainer Bible — Flat-Icon Explainer Template

**Document type:** Reusable concept + production bible for agents creating flat-icon explainer videos.  
**Status:** Binding format/template reference (use with `AGENTS.md` hard laws and `.agents/skills/*`).  
**Not a channel bible.** This is a format concept/template any agent can use to create original explainer videos in this style.

> **Rule:** Borrow the visual grammar and production discipline. Do **not** copy another creator's scripts, wording, icons, identities, thumbnails, watermarked assets, or exact topics. Every episode must be original, evidence-led, and legally sourced.

---

## 1. What this format is

A **flat-icon explainer** is a 1920×1080, 30fps, image-led essay:

- **White top band** (18.75% height, 203px): chapter title (Permanent Marker, ~108px, black, centered) + one flat circular item emblem on the right.
- **Pure black stage** (877px below band): one licensed still at a time, **contain-fit, full image always visible** (no crop/clip/overflow). Gentle Ken Burns only when it keeps the full image inside stage bounds.
- **Hard cuts** on VO units. No continuous paper rail, no grain/vignette, no watermarked stock, no on-frame credit/license text.
- **SRT/CC sidecar captions** for accessibility; no baked narration captions.
- **Occasional reactionary annotations only** (not every image): bold `* ` prefix, white text on small black backing, **bottom-left inside the image**. Commentary/reaction to narration, never dry labels, never decorative box/rim/sticker.

Author at 1920×1080. Never upscale from 1280×720.

## 2. Episode concept

### List-collection rule (binding for "Every..." titles)
Titles like **"Every [adjective] [category] You've Never Heard Of Explained"** are **list collections** of ~8–12 distinct named items, not single-topic essays.

Each item gets:
- its own chapter title and emblem in the band;
- 7–9 stills (8–14s holds), hard-cut on VO units;
- its own claim-ledger rows and credits-CSV rows;
- a place in the opener roster and chapter recaps.

All items serve **one larger question** stated in framing and answered in synthesis.

### Runtime
12–20 minutes, default 14–17. Runtime follows final VO (LAW 2). Never pad; never cut necessary context.

### Structure
1. **Icon-grid opener** — 2×5 roster on white, flat circular icon cards with marker labels. All items are **full alpha by default**. The VO hook asks a curiosity question about the larger pattern — it never restates the title; the title lives in the packaging. Word-synced **exclusive transient pulses**: when narrator names an item, that item stays full alpha and all other emblems+labels dim for that word/phrase; after the word, everything returns to full alpha. No hold across unrelated narration; no semantic spillover (e.g. "face"→beard only).
2. **8–12 chapters** — roster recap (1.5–2.2s, current item bright, others 22–30%) then 7–9 stills. Band stable; stage changes.
3. **Synthesis** — ties items back to the larger question; recap can use sequential one-at-a-time handoff when items are named in order.
4. **Clean end card** — title + one question/synthesis line + optional honesty line. No sources/credit text on frame (LAW 16). Actionable CTA allowed in closing card (subscribe/like/share/follow); no dead slogan card.

## 3. Visual system

### Band/emblem (standard)
- Band: 0–203px, white, hard seam to black stage.
- Title: centered x=960, `TITLE_CY=108`, Permanent Marker, black, <=32 chars / <=2 lines, names the item.
- Emblem: flat circular disc, item-specific glyph, unique flat color, thick black ring, reused byte-for-byte in roster/chapter band/thumbnails.
- **Standard emblem geometry (confirmed Dec 2026):** `EMBLEM_D=154.5`, `EMBLEM_RING_W=14`, `EMBLEM_CX=1770`, `EMBLEM_CY=111.5` — top 34.25 (deliberate emblem-only exception inside the 60 px text band), bottom 188.75 (14.25 px above the 203 px seam). Do not shrink back to 103; do not grow to 206 (stage spill + clipped rim).

### Stage stills
- One image at a time, contain-fit inside 1920×877. Full image visible every frame.
- Ken Burns: subtle, capped so image remains fully inside stage bounds; never reveal black edges or hide content.
- 7–9 stills per chapter, 8–14s each, hard-cut on VO units.
- Contextual accuracy required: no anachronistic/off-topic stills (e.g. modern UI spreadsheet in historical chapter unless explicitly commentary).

### Annotations
- Occasional only (not every image).
- Reactionary/commentary to narration (Gen-Z/meme tone ok, intelligent; never mean to subjects/victims).
- Bold `* ` prefix, white text on small black backing, bottom-left inside image.
- No dry labels, no caption block, no decorative box/rim/sticker.
- Max one short annotation when needed; never a credit/license/source string.

### Thumbnails
- 1280×720, <1MB, three variants: A bare white 2×5 roster grid, B bordered roster card, C bold double-rim roster.
- Use real generated/approved icon emblems identical to film roster/band emblems.
- No title, no logo, no arrow, no bottom text, no credit text.
- Never use initials/letter fallback for missing icons; missing icon is a defect.

## 4. Narration & writing

- **Voice:** witty, dry, Gen-Z-aware, intelligent; never mean-spirited to victims/subjects. Allegations stay alleged.
- **Script:** written for speech; short sentences; claims traceable. No filler, no fake certainty.
- **Factual discipline:** every factual claim gets a source in the claim ledger (`SOURCES.md` / claim ledger). Unverifiable claims are cut, hedged, or flagged — never shipped as fact.
- **Captions:** SRT sidecar from VO timings; <=2 lines, <=42 chars/line, <=15 chars/s. No credit/licence text in captions.

## 5. Sourcing & rights (hard)

- **No AI-generated media** except the narrow local flat-icon glyph carve-out documented in AGENTS/skills (original subject glyphs only, no real-person likeness, no evidence images). All other AI media banned.
- **At least one real licensed external asset in-frame** per film (LAW 9). Prefer PD/CC0/CC-BY with clear license.
- **Every asset gets credits CSV row**: `assets/assets-credits.csv` (license, author, source URL, modification). Music/fonts/images/video all included.
- **No on-frame credit/license/source text** (LAW 16). Attribution lives in CSV + video description.
- **Browser-first discovery allowed** (Google Images/Pinterest/etc.) but search thumbnails/pins are discovery only: trace to original source, verify license, download licensed original, record CSV row.
- **Contextual accuracy:** assets must match beat context; reject anachronistic/off-topic images even if licensed.

## 6. Production workflow

1. **Concept/originality gate** — clear larger question, distinct items/angle, no substantive duplicate, title matches content.
2. **Research + claim ledger** — source claims before scripting; primary/authoritative sources first.
3. **Script + VO** — write for speech; generate/record VO; get word timings.
4. **Shot plan/timings** — word-anchored visuals; intro roster pulses; recap/synthesis behavior defined.
5. **Asset sourcing** — licensed originals, contextual, credited in CSV.
6. **Build preview** — `bun build.mjs --sheet` and `bun build.mjs --preview`; get confirmation before full render.
7. **Full render + QC** — `bun build.mjs --yes`; verify FINAL-FILE LAW, safe-area, no on-frame credits, no text collisions, captions sync, thumbnail fidelity.
8. **Package** — SRT, 3 thumbnails, credits CSV, synopsis/YT package as needed, description credit block.

## 7. QA gates

- **FINAL-FILE LAW:** video frames/duration match audio; probe published mp4.
- **LAW 4 safe area:** no important text/emblem bleed outside safe bounds.
- **LAW 9:** >=1 real licensed external asset in-frame.
- **LAW 16:** zero on-frame credit/license/source text.
- **Roster/intro:** all-bright by default; word-synced exclusive pulses dim other emblems+labels while named item stays full alpha; everything returns to full alpha after word; no unrelated hold; no semantic spillover.
- **Stills:** contain-fit, no crop, contextually accurate.
- **Annotations:** occasional, reactionary/commentary, `* ` prefix, bottom-left inside image.
- **Thumbnails:** 3 variants, real emblems, no title/logo/arrow/credit text.
- **Captions:** SRT sidecar present, synced, no baked narration.
- **Originality/claims:** no substantive duplicate; claims sourced or hedged/cut.

## 8. Repo map (template)

- `AGENTS.md` — hard laws, incidents, DoD.
- `explainerBible.md` — this concept/template bible.
- `.agents/skills/flat-explainer-format/SKILL.md` — binding visual craft spec.
- `.agents/skills/opuscar-video-studio/SKILL.md` — studio workflow.
- `.agents/skills/research-sourcing/SKILL.md` — claim ledger / fact-check.
- `.agents/skills/get-image/SKILL.md` — licensed asset discovery.
- `studio/engine/` — reusable engine.
- `studio/projects/<slug>/` — per-episode project.
- `studio/tools/` — ASR/TTS/SRT/safearea/deliver helpers.

## 9. North star

Make an explainer that feels sharp, visual, and trustworthy: **one clear question, a real collection of evidence, clean flat-icon craft, honest claims, and zero legal/attribution mess on screen.**
