// PROJECT.md — episode 006: Every Absurd Tax You've Never Heard Of Explained
// 
// This is a 12-chapter list collection (8–12 items) in the flat-icon explainer format.
// Runtime: 12–20 minutes, driven by voiceover duration.
// Format: flat-icon-explainer (studio/REFERENCE-SPEC.md)
// 
// Chapter structure:
// - 12 chapters total (8–12 items)
// - Each chapter: 8–14 seconds stills, hard cuts on narration units
// - Chapter title names the item (e.g., "The Beard Tax")
// - One emblem per item, reused on roster card and chapter disc
// - Roster card appears at chapter starts (2×5 grid, 1.5–2.2s)
// - End card: title + one question + one synthesis line (no credits)
// 
// Production notes:
// - VO: 14:33 (875.3s) at 1.04 speed, am_adam voice
// - Music bed: Kimiko Ishizaka - Open Goldberg Variations (CC0)
// - All stills: licensed Wikimedia Commons assets (CC0/CC-BY), downloaded via studio/engine/clips.mjs
// - Credits: off-frame only (CSV + video description), no on-screen text (LAW 16)
// 
// Production timeline:
// 1. VO recorded (14:33) → narration.txt → narration-segments.json → vo.m4a
// 2. Whisper word timings → assets/vo-timings.whisper.json
// 3. Build audio: mixVoWithBus(vo.m4a, sfxEvents(), {music: musicBed(), out: out/mix.wav})
// 4. Render: bun render.mjs stills t1,t2... → frames/
// 5. Build chunks → out/part_*.mp4 → list.txt → video-only.mp4
// 6. Mux: video-only.mp4 + mix.wav → final.mp4
// 7. FINAL-FILE LAW: ffprobe check (frames + stream durations)
// 8. Publish: muxAndPublish → public/film/006-obsolete-taxes/006-obsolete-taxes.mp4
// 9. Update films.ts, PROJECTS.md, synopsis.txt, synopsis.txt
// 
// All assets sourced from Wikimedia Commons with verified licenses (CC0/CC-BY).
// Decision log — Dec 2026 icon/thumbnail rebuild
// - Emblems: ONE generated subject image per item (SDXS-512, minimal prompt, 4 candidates, best seed in assets/icons/icons.json).
//   The model is never asked for a flat icon/circle; art.mjs drawEmblem does the circular cover-crop, flat colour field and black rim.
//   The same image is used in the intro roster, recap, chapter band and every thumbnail (art.mjs owns ICON_IMAGES — fixes the 006
//   roster-vs-band mismatch).
// - Thumbnails: exactly THREE variants of the reference roster grammar — A bare grid, B bordered card, C bold double-rim.
//   No headline, logo, arrow, bottom text or credits. 1280×720, <1MB.
// - Credits: assets/assets-credits.csv rebuilt (70 stills + 10 icons + music), deduped; attribution off-frame only (LAW 16).
