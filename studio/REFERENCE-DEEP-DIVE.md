# Reference deep dive — measured, 30 Nov 2026

> **SUPERSEDED (1 Dec 2026):** the still-sizing figure in §2 (61% width) was a measurement artefact caused by dark pixels inside photos being read as background. The authoritative measurements are in `studio/REFERENCE-SPEC.md`: band 18.75% (135/720), still scaled to **full stage height** (585/720), 7–9 stills per chapter, roster card at chapter starts. Read the spec, not this file, for geometry and rhythm. This file remains useful for the thumbnail grammar and palette notes.

Sources: frame-by-frame captures of YouTube `Z80UbCmLZq4` ("Every Pre-Apocalypse Religion You've Never Heard Of Explained", abc explainer, 18:14) and its channel thumbnails, especially `Z1ALAhDj4U4` ("Every Esoteric LAW…", 16:08). Measurements below come from opening the actual frames in the in-app browser and sampling them with PIL/visual inspection — not from guessing.

## 1. Thumbnail grammar (exact)

Downloaded `maxresdefault.jpg` for `Z1ALAhDj4U4`: **1280×720, pure white (#fff) background**.

- Layout: **2 rows × 5 columns** of large circular icons, tightly packed with ~20–30 px gaps; no title text, no logo, no channel branding.
- Circle diameter: ~220 px (= **17.2% of frame width**), with a **~10 px pure-black rim**.
- Fill: one flat saturated colour per icon (yellow #FFD400, red #E1261C, black, pink #EC407A, blue #0B3D91, green #7ED321, purple #512BD4, orange #C65F1A, etc.). No gradient, shadow or texture.
- Inside each circle: **intricate black line-art glyph** (serpent in triangle, tarot cards, stag head, sigil, coin-knot, winged bull, fish, triskelion) drawn with fine hand-drawn strokes. The detail level is the signature — not simple geometric shapes.
- Labels: below each circle, **bold rounded marker font**, black, 1–2 lines, centred; long names wrap naturally. Approx 28–34 px at 1280 width. No micro-text.
- The YouTube duration badge sits bottom-right in the platform UI; it is not part of our artwork.

**Rule for us:** when the episode has 8–12 items, render the thumbnail as this pure white icon grid using the episode's own item icons. No headline band. This overrides any older thumbnail guidance that put a title strip on the thumb.

## 2. Chapter frame (exact)

Sampled video element at t=8 s: **1016×572** browser capture of the 1280×720 source.

- Top strip: pure white, rows y=0–108 of 572 → **18.9% of frame height** (≈204 px at 1080). It ends with a hard horizontal edge; no gradient.
- Strip content: chapter title centred in a rounded marker font, dark ink; one small circular emblem at the far right; both stable while the stage image changes.
- Stage: pure black from y≈110 to the bottom; **81% of frame**.
- Centred still: measured bounding box x=196–814, y=172–526 → **61% of frame width, 62% of frame height**. Larger than earlier 44% estimates. Original aspect ratio preserved (`contain`), no frame, no shadow. Negative space stays black.
- Captions: platform CC overlay, white sans on translucent black, bottom-left, 1–2 short lines. They are **not burned into the video**; our version uses an SRT/CC sidecar and keeps the stage image-led.
- Image changes several times within a chapter (server room → painting → brain render → machine, etc.), following narration units rather than one still per 60 s beat.

## 3. Palette and type

- Flat, saturated primaries; black line art; white ground. No grain, vignette, split-tone, paper texture or contact shadows.
- Marker/handwritten display face for titles and labels; plain sans for optional captions. Two families maximum.
- One idea per frame. One hero image. No collage unless the comparison is the content.

## 4. What is copied vs adapted

Copy only the **interface grammar**: 2×5 icon-grid thumbnail, white ~19% band, black stage, centred `contain` still, item-specific emblem, hard cuts, flat palette, marker type.

Never copy: the reference's religion-only niche, exact titles, exact glyphs, icons, images, watermarked stock, or any of its script. Our icons and glyph art must be original (code-drawn or generated with our own ComfyUI model), and every third-party image must carry a verified licence row.

## 5. Reaction / meme layer (new, user directive 30 Nov 2026)

Pop-culture analogies and reaction beats belong in the **narration**, and may be shown as original flat reaction cards (e.g., a wide-eyed icon, a "receipt" stamp, a two-panel compare) in the house marker/flat style. Meme *formats* may be referenced, but do not scrape or embed third-party copyrighted meme images from sites such as memes.co.in. Discover there if useful, then redraw the composition as original artwork with our own icons/assets and credit the format only if required.

## 6. Asset generation (new, user directive 30 Nov 2026)

For intricate flat line-art icons where licensed source art is unavailable, generate original artwork locally with ComfyUI + `sdxs-512-tinySDdistilled_Q8_0.gguf` (one-step, 512×512). See `studio/assets/generated/README.md` for the model path and API workflow. Generated art is original studio artwork, logged in the credits CSV with `AI-generated icon art (ComfyUI SDXS-512)` as the modification/source note. No generated likeness of a real person and no generated "evidence" image is allowed — diagrams and icons only.
