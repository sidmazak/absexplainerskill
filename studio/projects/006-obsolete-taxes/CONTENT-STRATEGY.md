// CONTENT-STRATEGY.md — episode 006 content strategy
//
// This is a list collection (8–12 items) in the flat-icon explainer format.
// Content must be original (no substantive existing video), evidence-led, and witty without mocking subjects.
// 
// Content pillars:
// 1. Originality: Each item is a real historical tax with no substantive overlap with existing content.
// 2. Evidence: All claims traceable to primary sources (statutes, Hansard, museum records).
// 3. Tone: witty, Gen-Z sarcastic, comedic, evidence-led — never mocking victims.
// 4. Format: flat-icon-explainer — 12 chapters, 7–9 stills per chapter, 8–14s holds.
// 5. Visuals: Licensed stills (Wikimedia Commons), grade-matched, no watermarks.
// 6. Audio: VO (14:33) + SFX (paper slap, thud, whoosh) + music bed (Goldberg Variations).
// 
// This episode differs from existing content by:
// - Using a list collection format (not single-topic essays)
// - Focusing on taxes as design briefs (not general history)
// - Using flat-icon art (no paper texture, no grain, no watermark)
// - Using a flat palette with one accent per item (no gradients, no split-tone)
// 
// Production workflow:
// 1. VO recorded → narration.txt → narration-segments.json → vo.m4a
// 2. Whisper word timings → assets/vo-timings.whisper.json
// 3. Build audio: mixVoWithBus(vo.m4a, sfxEvents(), {music: musicBed(), out: out/mix.wav})
// 3. Render: bun render.mjs stills t1,t2... → frames/
// 4. Build chunks → out/part_*.mp4 → list.txt → video-only.mp4
// 4. Mux: video-only.mp4 + mix.wav → final.mp4
// 5. FINAL-FILE LAW: ffprobe check (frames + stream durations)
// 6. Publish: muxAndPublish → public/film/006-obsolete-taxes/006-obsolete-taxes.mp4
// 
// All assets sourced from Wikimedia Commons with verified licenses (CC0/CC-BY).