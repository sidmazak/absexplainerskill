# PROJECT NNN — <Title>

**Status: BRIEF** — fill this in before drawing.

## The brief (one paragraph)

What is this film? Who is it for? What is the ONE idea? (Edit this.)

## Format

- 3840×1646 (21:9) · 30 fps · duration = VO length (LAW 2)
- **Language:** `en` (change to `hi`, etc.). On-frame text resolves through that language's font map (`fontForLang(lang)` / `FONT_HI`); `bun run font-check --lang <code>` must print OK. Never draw a non-Latin script with the English `FONT` (LAW 20).
- **Audience:** `en-US`, `hi-IN`, etc. Reactions/plates are sourced for this market (LAW 23). Image-led films also declare `format` and a `mood` per chapter (`engine/presets.mjs → MOODS`).
- One continuous camera move across the paper board, **every zone-to-zone transit diagonal/arc (LAW 10)** — `makeVariedRail(keys, seed)` in `timings.mjs`; never a straight right through every scene. Long boards (5–6 / 10–12 min productions) repeat this law dozens of times; the engine's anti-repeat bank exists for that.
- **Every image moves (LAW 19):** stills reveal in, hold with a slow push/pan, reveal out — use `engine/motion.mjs → stillMotion`; every `timings.mjs` visual declares `anim` (+ optional `shake`). No static stills.
- No AI-generated media (LAW 1). **At least one real (licensed) external asset MUST appear in the film** (LAW 9 — images/clips/photos; printed props, grade-matched plates/B-roll, or documented assets — always with `assets-credits.csv` rows). A film with zero external source assets is a failure.

## Checklist before building

- [ ] `assets/vo.m4a` — narration in (user's own voice, or Supertonic 3 per AGENTS.md §3)
- [ ] `assets/timings.json` — scene anchors
- [ ] `SOURCES.md` — every VO claim traced to a primary source (research-sourcing skill)
- [ ] `BEATS.md` — the beat table filled in (creative contract)
- [ ] `assets/assets-credits.csv` — one row per external asset (no exceptions, incl. CC0)
- [ ] **external source asset (REQUIRED ≥1, LAW 9)**: `bun ../../engine/clips.mjs search/fetch ...` → `assets/clips/`, review CSV row. Fetch manifest + CSV rows before building
- [ ] music bed: PD/CC0 classical recording in `assets/music/` (LAW 1b); mix must be **audible from 0:00** — `mixVoWithBus` trims leading silence automatically (`trimLead: true`); verify −38 dB silence run < 0.3 s at open
- [ ] safe-area sweep clean: `bun ../../tools/safearea.mjs --world world.mjs --timings timings.mjs` (LAW 4; exits 1 on breach)
- [ ] language font gate: `bun run font-check --lang <code>` prints OK; thumbnails import `art.mjs`'s script `FONT` (LAW 20)
- [ ] (recommended) background vibe plate: one constant, low-α multiply plate (engine `drawBackgroundPlate`), credits-CSV row; **no credit text on frame** — attribution lives in the CSV + description (LAW 16)

## Decision log

| v | Decision |
|---|----------|
| v1 | scaffolded from templates/project |
