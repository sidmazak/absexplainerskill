# PROJECT.md — 008 · Every Dead Colour Word You've Never Heard Of Explained

**Format:** `flat-icon-explainer` (1920×1080, white band + black image-led stage, hard cuts, SRT sidecar, no on-frame credits).  
**Title:** Every Dead Colour Word You've Never Heard Of Explained  
**Slug:** `008-dead-colour-words`  
**Duration:** 377.312 s (6:17.3) — LAW 2: duration = VO (370.812 s) + 6.5 s tail.  
**Larger question:** Why do we keep naming colours after things that are gone?

## Concept
A 10-item list collection of obsolete English colour words. Each chapter takes one word, gives its real etymology, and then asks what the name was selling. The spine: a colour name is a trade receipt. When the trade, the place or the story stops paying, the word dies — and many of the stories attached to the surviving words were invented after the fact.

Tone: witty, deadpan, Gen-Z sarcastic. Ridicule the marketing, never the people. Every etymology is sourced; legends are labelled as legends.

## Items (10, VO order)
1. **Murrey** — mulberry red; heraldry's "stain" that barely stains anything.
2. **Watchet** — pale blue from whortleberry, not the Somerset port.
3. **Gridelin** — grey of flax; a word that died with the linen trade.
4. **Filemot** — dead leaf; the most honest colour name in English.
5. **Isabella** — pale fawn; the queen-and-shift legend versus the wardrobe inventory.
6. **Puce** — flea colour; a court fashion with a fake celebrity endorsement.
7. **Mazarine** — deep blue; the cardinal who may never have named it.
8. **Solferino** — aniline red named after the 1859 battlefield.
9. **Mummy brown** — ground mummies; the receipt that became unbearable.
10. **Amaranth** — unfading; a name that promises eternity and fades in the wash.

## Synthesis
Four receipt families: plants (murrey, watchet, gridelin, filemot), animals (puce, isabella), people and events (mazarine, solferino), promises (amaranth) — with mummy brown as the unbearable receipt. Close: "The colour is real. The story is the product."

## Hard laws
LAW 1 (no AI media; narrow local SDXS icon carve-out), LAW 2 (VO length), LAW 3 (final-file probe), LAW 4 (safe area), LAW 9 (real licensed assets in-frame + credits CSV), LAW 14 (sheet + preview before full render), LAW 16 (no on-frame credit text), LAW 17 (land before the word). Flat-icon profile per AGENTS.md §8.1.

## Assets
- **Stills:** 55 licensed Wikimedia Commons images (PD/CC0/CC BY/CC BY-SA), five per chapter, manifest at `assets/stills/manifest.json`, credits in `assets/assets-credits.csv`.
- **Icons:** 10 locally generated SDXS-512 subject images, iconified in `art.mjs` (`drawEmblem`), reused byte-for-byte in roster, band and thumbnail.
- **Music:** Open Goldberg Variations (Bach), Kimiko Ishizaka, CC0 — 400 s excerpt of the 007 bed, trimmed/faded/ducked.
- **VO:** Kokoro `am_michael`, speed 1.08, 69 segments; word timings via Whisper tiny.en.

## Decision log
- **6 Dec 2026 — topic selected.** Rejected `dead-professions` and `phantom-lands` as saturated. Chose dead colour words because the pattern (name = receipt) is visual, checkable and unexploited on YouTube as a ten-item collection.
- **6 Dec 2026 — ten-item list locked.** Murrey, watchet, gridelin, filemot, isabella, puce, mazarine, solferino, mummy brown, amaranth. Each has a distinct receipt family so the synthesis is structural, not decorative.
- **6 Dec 2026 — hook is a curiosity question.** "What if the colour you're wearing right now was named after something that no longer exists?" — names no item, so the opener roster stays all-bright.
- **6 Dec 2026 — pronunciation workarounds in TTS only.** "Gridd-a-lin", "Fill-a-mot", "Sole-fur-EE-no" in the spoken script; real spellings in band titles, SRT and metadata.
- **6 Dec 2026 — myth-bust beats verified.** Watchet = whortleberry (Wiktionary/OED), not the town; isabella legend discounted by the 1600 Elizabeth I wardrobe inventory; mazarine link to Mazarin unproven per OED; mummy brown well documented, Burne-Jones burial hedged as "reportedly".
- **6 Dec 2026 — mummy chapter gained a fifth still.** Added the "Tube of mummy brown in a coffin" photograph (CC BY-SA 4.0) so the chapter's receipt is shown, not just described.
- **6 Dec 2026 — tail extended to 6.5 s.** End card holds 4.3 s and the CTA 5.1 s so the closing question and the subscribe/like/share card are readable after the last VO word.
- **6 Dec 2026 — clock generated from VO.** `_gen_timings.mjs` builds chapters, still windows (min 1.8 s), recap windows (1.1 s at chapter start), CUTS, PREVIEW and `T` from `assets/segment-times.json`.

## Status
In production — sheet and preview gate before the full render.
