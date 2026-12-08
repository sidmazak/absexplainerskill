# REFERENCE-SPEC — measured grammar of the reference format

**Authority:** this file supersedes `REFERENCE-DEEP-DIVE.md` wherever the two disagree.
**Source:** direct frame measurement of YouTube `Z80UbCmLZq4` — *Every Pre-Apocalypse Religion You've Never Heard Of Explained* (abc explainer, 1094 s, 10 chapters), sampled in the in-app browser at native 1280×720 and measured pixel-by-pixel on canvas. Downloaded at 2026-12-01. Storyboard tiles (111 frames at 10 s) and the auto-caption track were used for rhythm and wording only.
**Scope:** the *interface grammar* only. Not the reference's niche, wording, icons, imagery or certainty.

---

## 1. Frame geometry (1280×720 measurements → 1920×1080 authoring)

| Element | 1280×720 | Share | 1920×1080 |
|---|---|---|---|
| White title band | y 0–134 (135 px) | 18.75% H | 0–203 (203 px) |
| Black stage | y 135–720 (585 px) | 81.25% H | 203–1080 (877 px) |
| Chapter title bbox | x 323–957, y 48–112 | centred at x=640 | centred at x=960 |
| Title cap height | ≈64 px | 8.9% H | ≈96 px cap (font ≈108 px) |
| Emblem | x 1147–1268, y 12–132 (121×120) | 9.45% W | 182 px diameter |
| Emblem centre | (1207, 72) | 94.3% W, 10% H | (1811, 108) |
| Stage still (16:9 example) | 1040×585 | 81.3% W, 81.25% H | 1559×877 |

**The decisive measurement:** a 16:9 still is **1040×585** — exactly stage height × aspect. The still is scaled to **fill the full stage height** (`contain`), width follows the source aspect, and it is centred. Portrait stills are ~330×585; a 4:3 still is 780×585. The old "44% width" and "61% width" figures were both measurement artefacts (dark pixels inside a photo were being read as background). Use **stage-height fit**, capped at 92% frame width for ultra-wide plates.

**Safe-area note (reconciled Dec 2026; emblem standard confirmed 5 Dec 2026):** the reference's 182 px emblem at (1207,72) breaches LAW 4's 60 px outer band on both axes. House standard: **D=154.5 at centre (1770,111.5)**, 14 px rim (same absolute rim as the 2×5 roster/thumbnail emblems) → x 1692.75–1847.25 (right margin 72.75 px), y 34.25–188.75. The 34.25 px top clearance is a confirmed **emblem-only exception** to the 60 px text band; bottom padding 14.25 px to the 203 px seam. Title at `TITLE_CY=108`; keep title right edge ≤1650 (≥40 px to the disc).

## 2. Chapter band

- Pure white (#fff), hard edge, no gradient, no rule, no shadow.
- One line, centred, marker/handwritten display face, near-black ink.
- One flat circular emblem at the right: thick black ring (~10 px at 1280), saturated flat fill, intricate black line glyph, no gradient or shadow.
- The band is **stable for the whole chapter** — the title and emblem do not animate between cuts; only the stage changes.

## 3. Stage

- Pure black (#000) to the frame edge.
- One image at a time, **full-image contain-fit inside the stage** (1920×877). The **entire image must be visible** — never cropped, never clipped, never overflowing stage bounds. Letterbox/pillarbox as needed; no border/frame/shadow/rounded corners.
- Gentle Ken Burns allowed only when it **keeps the full image inside the stage** (no crop/clip). If contain-fit leaves no room, hold static. Motion must never reveal black edges or hide any part of the image.
- No narration captions/logos/credits burned into the stage. Narration is delivered as an SRT/CC sidecar.
- Hard cuts only. No dissolves, wipes, grain, vignette or paper texture.

## 4. Cut rhythm (measured by 1 s frame differencing)

- A chapter runs 106–122 s and contains **≈7–9 stills**, each held **8–14 s**.
- Cuts land on narration units (a new claim, a new example), never on a metronome.
- Two large luminance spikes per chapter boundary; no fade to black.
- **Roster recap:** the white 2×5 icon grid reappears at the start of chapters and holds for ~2 s before the first still (white-pixel share jumps to ≈0.56 at 0 s, 110 s, 211 s). It is a "where we are in the list" card, not only an opener.

## 5. Opener and end card

- **Opener:** the 2×5 roster on white — ten flat circular icons with marker labels, no title text on the grid itself. This is also the thumbnail grammar: exactly three variants of the full roster (bare grid / bordered card / bold double-rim), no headline or logo.
- **End card:** clean; title + one question; no sources block, no credits (LAW 16).
- No channel branding, no subscribe animation, no logo sting inside the measured window.

## 6. Typography and palette

- Title/labels: one marker/handwritten display face (Permanent Marker is the house stand-in — OFL).
- **Non-English scripts (LAW 20):** keep the same rhythm but use a real face for the script. Hindi/Devanagari = **Mukta ExtraBold** display/text, **Mukta** sans, **Tiro Devanagari Hindi** serif; every text layer and thumbnail resolves through `FONT_HI` (`art.mjs → FONT`), never the English `FONT`. Gate with `bun run font-check --lang hi`.
- Everything else: plain sans, or nothing. Two families maximum on screen.
- Flat saturated primaries on white; black line art; no gradients, no texture, no photo filters.
- Colour is a *system*: one fill colour per item, repeated on its emblem and its roster card.

## 7. What we copy, what we never copy

**Copy:** band share, stage height fit, centred contain image, emblem geometry, marker type, flat palette, hard cuts, roster recap, 8–14 s holds.

**Never copy:** the religion-only niche; exact titles; glyph designs; icon designs; wording; watermarked stock; the reference's imagery; its certainty about contested claims.

## 8. Our additions (house, allowed)

- Original code-drawn emblem glyphs and reaction cards in the same flat grammar.
- Occasional annotations only (not every image): **reactionary/commentary** short bold label (opinion/reaction to narration, Gen-Z/meme tone; not a dry label), `* ` prefix, white text on small black backing, **bottom-left inside the image**. Never a caption block, never decorative box/rim/sticker.
- SRT sidecar captions; no burned text.
- Licensed stills only; credits off-frame (CSV + description). Stills must be contextually accurate to the beat (no anachronistic modern UI/spreadsheet screenshots).

## 9. QC checklist derived from this spec

1. Band height 203 ±2 px at 1920×1080; hard edge; pure white.
2. Title centred ±4 px, cap height 96 ±4 px, no wrap on any chapter.
3. Emblem 182 ±4 px diameter, right edge ≤1830, ring ≥14 px, glyph legible at 25% scale.
4. Stage pure black; full image visible inside 1920×877 stage (contain-fit), centred. **No cropping/clipping** at any frame, including during Ken Burns.
5. Annotations occasional only: reactionary/commentary bold `* ` label, white on small black backing, bottom-left inside the image. Zero credit/licence strings (grep).
6. Holds 8–14 s; cuts land on VO units; no dissolve, no fade, no grain.
7. Roster card present at chapter starts, current item highlighted, 1.5–2.2 s.
8. SRT exists; captions never burned.
