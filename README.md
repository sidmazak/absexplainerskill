# absexplainerskill

Opuscar Studio — a code-drawn, topic-agnostic film studio for producing flat-icon explainer videos with Bun + @napi-rs/canvas + ffmpeg.

## What’s inside

- `studio/engine/` — reusable rendering/audio/composition engine
- `studio/projects/` — per-project film sources (timings, world, audio, build, assets)
- `studio/tools/` — ASR/TTS/safearea/delivery helpers
- `.agents/skills/` — agent skills and format/studio rules
- `AGENTS.md` — hard production laws and workflow

## Quick start

```bash
bun install
cd studio/projects/006-obsolete-taxes
bun build.mjs --sheet
bun build.mjs --preview
bun build.mjs --yes
```

## Notes

- No AI-generated media in films (see `AGENTS.md` LAW 1). Licensed real stock/plates are allowed with credits.
- Large local models/caches, generated out/frames, and published MP4 binaries are gitignored.
