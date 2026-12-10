---
name: opuscar-video-studio
description: Create, fix, render, QC, and publish Opuscar Studio films (Bun + @napi-rs/canvas + ffmpeg). Use when working in studio/projects/* or studio/engine/*, making a new film, re-timing/syncing VO to picture/SFX, fixing framing/overlap/safe-area/underline issues, sourcing licensed web media as props or grade-matched plates/B-roll (Wikimedia/Pexels/Mixkit via clips tool + get-image/agent-browser), rendering chunks, verifying FINAL-FILE LAW, or preparing multi-project git commits. Pair with .agents/skills/cinematic-motion-graphics for framing/animation/typography craft (LAW 8).
---

# Opuscar Video Studio

Follow repo `AGENTS.md` first (hard laws win).

## Layout
- `studio/engine/` topic-agnostic toolchain (never imports projects).
- `.agents/skills/cinematic-motion-graphics/` the cinematographer/motion-director bible (LAW 8) — load it whenever framing, animating text, compositing stock, or writing BEATS.md.
- `studio/projects/<NNN-slug>/` one film: `PROJECT.md`, `BEATS.md`, `timings.mjs` (single clock `T`), `world.mjs` (art), `sfx-plan.mjs` (SFX/music, reads `T`), `render.mjs`, `audio.mjs`, `build.mjs`, `assets/`.
- `studio/templates/project/` + `bash studio/new.sh <slug> "Title"` scaffold next film.
- `public/film/<slug>/<slug>.mp4` published artifact (one dir per film); `src/lib/films.ts` film manifest.

## Hard laws checklist
- **LAW 1**: no AI-generated media, ever. Licensed, **real** (non-AI) stock images/video/clips ARE allowed: as printed props, as grade-matched full-frame plates/B-roll (ffmpeg frame extraction → `drawImage`, bible §4), or documented assets — every one with `assets/assets-credits.csv` rows (license, author, source URL, modification). Never raw/ungraded stock to the timeline.
- **LAW 1b MUSIC**: real classical recordings from open public-domain/openly-licensed sources only (Wikimedia Commons, Openverse, Musopen, archive.org, IMSLP, NASA/US federal archives — verify BOTH composition and performance PD/CC0, or CC-BY + attribution). Never MIDI/synth. `assets/music/` + credits; trim/fade/sidechain-duck under VO (−6…−8 dB, anchor ≈−14.5 LUFS, TP ≤ −0.9 dBTP); **never two beds** (classical asset retires drone). `mixVoWithBus(...,{path,trimTo:T.DUR,gain,fadeIn,fadeOut,trimLead:true})` — the bed must be **audible from second 0** (trimLead skips leading silence; verify no ≥0.3 s run at −38 dB at open).
- **LAW 2**: duration = VO duration (`T.FRAMES = round(T.DUR*FPS)`).
- **LAW 3b concat order & stale parts**: concat lists sort chunks NUMERICALLY (never lexicographic — `part_10004` after `part_0244`), dedupe, first part at frame 0; `concatParts` enforces this. Before re-rendering a re-timed film (new FRAMES) WIPE the out-dir (`rmSync` chunks first) — stale parts are swept into the new concat silently (+17-frame phantom-master incident). `deliver.mjs` does this.
- **LAW 3 FINAL-FILE LAW** (after every build/publish): probe every `out/part_*.mp4` before concat (ffmpeg `-c copy` fails silently on corrupt/moov-missing parts — delete+re-render); verify published MP4 numerically: `nb_read_frames == T.FRAMES±1`, video duration == audio duration.
  ```bash
  ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames,duration -of default=noprint_wrappers=1 public/film/<slug>.mp4
  ffprobe -v error -select_streams a:0 -show_entries stream=duration -of default=noprint_wrappers=1 public/film/<slug>.mp4
  ```
- **LAW 4 safe area**: no text/element clips viewport on any beat/camera pose; sweep every 0.25 s: `bun studio/tools/safearea.mjs --world studio/projects/<slug>/world.mjs --timings studio/projects/<slug>/timings.mjs` (exit 1 on breach); supplement with `bun render.mjs still <t> --scale 4` per beat. Prints must **fade in situ** — drop-in entries cross the top safe band.
- **LAW 12/13 thumbnail grammar**: every scene's key pose must hold up as a thumbnail (key art is the density bar). Hero asset **≥35–45% of frame width** or headline **≥18% of frame height**; name the **web hero layout** per beat (split-hero / centered hero / two-up / 3-up grid / full-width band); prints at **full opacity at hold**, never under text, captions ≤24px below print bottom with ≥20px clearance; **frame-edge-calibrated fade helpers** (alpha 0 only inside the outer 60px band, 1.0 by ~200 canvas-px inside — world-offset constants ghost assets at zoom<1); **transit budget ≤3.2s**, arrival ≥1.2s before the beat's first VO word; no quarter-frame empty >1.5s in a hold. Episode 2026-11: 003 S01 shipped type under the palace print, assets ghosted at zoom 0.92–0.97, 19s empty S04 window, 4.5–4.8s transits — all fixed; the law exists.
- **LAW 17 timing & density contract**: print the `camAt` arrival-vs-VO table before timing text; first readable content ≤1.0s after arrival; every named element fully landed before its VO word; no >1.5s VO-over-blank; key pose complete (≤2s after last element start — all panels/cards present); ≥40px text clearance / ≥20px card gutters; **never `ctx.globalAlpha /= x`** (x=0 → NaN blanks the whole block — 003 S03 shipped invisible art for 10s). Five-check audit (table → arrival+1s stills → key-pose stills → `/=` grep → LAW 4) before every `--sheet`. Bible §5.13.
- **LAW 5 nothing floats**: attached parts root inside silhouette, joint covered.
- **LAW 6 no stroke crosses type**: underline/circle below last line, >=40px clearance, timed after text stamps in; retime stroke, not text.
- **LAW 7 publish hygiene**: zip hand-off excludes models/caches/chunks/.env; rebuild after source changes; `public/film/<slug>/<slug>.mp4` is canonical.
- **synopsis.txt (mandatory, every film)**: professional package copy next to PROJECT.md — title/slug/runtime/format specs/master path, logline, honest summary, editorial-standard note (alleged vs established), **contributors** (direction, writing/research, narration method, picture/sound/encoding tooling), and **sources with links** (primary URLs, music/media links; `assets/assets-credits.csv` stays canonical). Refresh whenever the cut/credits/claims change; the video description is built from it (LAW 16: attribution never on frames).
- **LAW 8 craft**: every BEATS.md row is a complete shot card (intent/shot/move/grid/hero/text-clearance/cues/assets); thirds/phi framing; no text collisions at any frame/pose; still sweep + `--scale 4` crops per beat; binding manual `.agents/skills/cinematic-motion-graphics/SKILL.md`.
- **LAW 11 scene-fill & visible plates**: every beat carries ≥1 licensed real asset (in-situ fade helpers, never `drop:` across the band); background vibe plate must be verified **visible** in a still — multiply α≈0.15–0.20, TILED ~7000-px feathered-edge tiles built ONCE at module load (never rebuilt per frame; draw only viewport-intersecting tiles). Epoch: 003 shipped a blank-looking plate at α 0.09 and a >1h LAW 4 sweep before both were fixed. Honest-absence card when no licensed photo exists (003: redacted PRESS FILE / NOT PICTURED) — never a fabricated likeness.
- **LAW 10 camera variety**: every zone-to-zone transit carries a non-horizontal vector (diagonal up/down, arc) — never a dead straight horizontal ride. Use `makeVariedRail(keys, seed)` (engine/camera.mjs) instead of `makeRail`: any span with |Δx| ≥ 650 px is auto-split and nudged by a deterministic anti-repeat bank; record `T.rail.variety` in PROJECT.md. Hand-keyed rails need the same diagonal discipline. LAW 4 still gates — re-seed or shrink `dyScale` on breach.
- **Production targets**: 001/002 are test reels. Production films are **5–6 min** or **10–12 min** illustrated essays (VO-driven, one zone per ~20–40 s, long boards, many varied transits, mandatory QC still sweeps, SRT + 16:9 alternate + key stills on publish).
- **LAW 9 external source law**: every film MUST contain ≥1 real, licensed external asset in-frame (photo/clip/archival; human author; PD/CC0/CC-BY-with-attribution or free-stock licenses) — a film with zero source material FAILS. Name it in the beat's Assets cell; credits-CSV row mandatory; grade-match/composite so the paper world stays the house identity. **No credit/license/source text on any frame — ever (LAW 16)**: attribution lives in the CSV + video description only.
- **LAW 16 no on-frame credits** (user directive, Nov 2026): never render license names (CC0/CC BY/PD/©), archive/museum/stock credits, source URLs, creator strings, or end-card credit paragraphs — on any frame, still, sheet or thumbnail. Attribution = `assets/assets-credits.csv` row + published video **description credit block**; end cards stay clean (title/question/honesty line only). One short misinformation-guard line is the only exception (e.g. "illustration — no public memo exists"). Grep the world for `CC0|CC BY|PD|Museum|Archiv|Stock|CREDITS` before rendering.
- **Flat-icon explainer overrides (Dec 2026)** — when `format: flat-icon-explainer`:
  - **Annotations (occasional only)**: not on every image. **Reactionary/commentary** (opinion reaction to narration, Gen-Z/meme tone; not dry labels). Bold `* ` prefix, white text on small black backing, **bottom-left inside the image**. No decorative box/rim/sticker/caption block.
  - **Full image visible, no crop (LAW 22)**: every still/asset contain-fit inside 1920×877 stage. **Never cropped/clipped** at any frame, `scale ≤ 1.0` always. Motion is planned from structure via `buildStillTimeline(T.chapters)` + `shotState()` (`engine/motion.mjs`): one rotating signature reveal per chapter (`curtain→wipe→tear→tilt→iris`), one `rack`, `push`/`drift` alternating, `settle` close. Intra-chapter cuts are hard (outgoing holds full to cut, incoming opaque on frame 1) — no fade-to-black, no cross-fade double exposure. Gate: `bun studio/tools/motion-audit.mjs --project .` = `MOTION AUDIT OK`.
  - **Refresh + mood (LAW 22)**: `buildStillTimeline()` stamps refresh beats so no hold is visually identical for >3.8 s (1 % breath + nudge, scale ≤1.0); every chapter declares `mood` (`engine/presets.mjs → MOODS`) for the cached plate grade + annotation accent. Gate: `bun studio/tools/pacing-audit.mjs --project .` = `PACING AUDIT OK`.
  - **Reactions (LAW 23, per-image cadence, Dec 2026)**: real licensed Vlipsy clips only, **rounded overlay card ~560×340, r≈22, no border/frame/ring/keyline** (soft shadow + subtle inner vignette only), always muted (audio stripped at prep), ~0.32 s smooth fade/scale in and out; full-frame is only for a clip whose dialogue is the point, inside a real VO gap. Per-image cadence: opener ~4 s, then one overlay per still/image beat where it fits, **≥6 s between starts**, 1.2–4.0 s each (3.0 s target), never the same clip twice, alternate side/lane, no reaction in the last 20 s or on recap/end/CTA. Plan in `REACTIONS.md` + `reactions.mjs`, sources in `assets/reactions/`, credits-CSV rows, `reaction-audit` green. Vlipsy's source previews carry its inherent bottom-left mark — accept and disclose it, never crop or paint over it. Never self-drawn reaction cards, text stickers or AI faces.
  - **Emblem–title alignment (confirmed 5 Dec 2026)**: `TITLE_CY=108`; emblem centre (1770,111.5), `D=154.5`, 14 px rim (top 34.25, bottom 188.75); title right edge ≤1650 at 108 px (≥40 px to the disc).
  - **Series card**: shows only "MORE FILMS FROM THIS SERIES" at y=60. **No duplicate subtitle** ("EVERY ABSURD TAX...") — that overlapped the roster and breached the 60px bottom safe area.
  - **safearea.mjs flat mode**: band-only sweep (top/left/right of white band); black stage frames are skipped (intentional full-bleed). The tool logs `[safearea] flat mode: skipping dark-pixel check` and passes clean.
  - **Roster recap**: the 2×5 grid reappears at every chapter start for 1.5–2.2 s (current item highlighted, others 22–30%). This is mandatory format behaviour, not optional.
- **LAW 14 preview gate**: never render end-to-end unseen. `bun build.mjs --sheet` (scene sheet of every beat) + `bun build.mjs --preview` (30 s sampler from `T.preview` windows, video+audio) — **NO placeholders/fillers/code-graphic fallbacks in any sheet/preview cell; every chapter must have sufficient licensed contextual real stills before sheet/preview, else gate fails** → present both → **wait for explicit user confirmation** → only then `bun build.mjs --yes` (build refuses without `--yes`/`FILM_CONFIRM=1`). Any world/camera revamp invalidates the preview; re-run the gate.
- **LAW 15 thumbnail fidelity**: the thumb must depict the film's real title/content/house style (licensed in-film prints only, honesty line present). After every revamp regenerate `thumbnail.mjs` → `public/film/<slug>/<slug>-thumb.png` and compare against the cut — no headline or image the film does not deliver.
- **LAW 19/22 image motion**: every still/plate is animated and structurally planned. Image-led formats use `engine/motion.mjs` v2: `buildStillTimeline(T.chapters)` + `shotState()` (preset bank `settle/push/drift/iris/wipe/curtain/tear/tilt/rack`, subject-first reveals, hard cuts, no black dip, scale ≤ 1.0, slack-clamped drift). Paper-world projects keep the frozen `stillMotion()` API. No static stills, no hand-rolled alpha math, no cross-fade double exposure. Full grammar: `studio/MOTION-GRAMMAR.md`.
- **LAW 20 language fonts**: a non-English film uses a real registered script face for EVERY text layer (band, notes, end/CTA, thumbnails, cards, SRT). Hindi = `FONT_HI` (Mukta ExtraBold display/text, Mukta sans, Tiro Devanagari Hindi serif). Thumbnail/render tools import the project script map (`art.mjs → FONT`), **never the English `FONT` from engine/style.mjs** (009 thumbnails shipped Devanagari tofu this way). Add new scripts as `FONT_*` maps + `FONT_BY_LANG`; gate with `bun run font-check --lang <code>` (must print OK) and scale-4 still crops.
- **LAW 21 push hygiene**: this is a TEMPLATE repo. `studio/projects/` and `public/film/` stay local/gitignored; never push project sources, masters, stills, zips, models or any file >20 MB. Run `bun run preflight` before every commit (blocks staged project paths, media/archive/model binaries, >20 MB files).

## Workflow (new/fix film)
1. Brief + beat table: `PROJECT.md`, `BEATS.md` — every BEATS row is a full **shot card** (LAW 8); load `.agents/skills/cinematic-motion-graphics/SKILL.md` for craft rules (framing grids, shot sizes, easing, typography, color script, QC loop).
2. VO canonical: `assets/vo.m4a` + `assets/timings.json` (or Supertonic 3 + timestamps if none supplied). VO without supplied narration: **Supertonic 3** is the house engine — 31 languages incl. Hindi, 44.1 kHz, voices M1–M5/F1–F5 (default M2). Global quality/speed: Hindi `--steps 11 --speed 1.10`; other languages `--steps 11 --speed 1.0` unless specified. Single line: `python studio/tools/tts/supertonic_tts.py --text "…" --out assets/vo.m4a --lang en --voice M2 --steps 11 --speed 1.0`. Batch per segment: `--segments assets/script.json --out-dir assets/vo-parts --lang hi --voice M2 --steps 11 --speed 1.10` → joined vo.wav + `segment-times.json`. Weights in `models/supertonic-3/`, venv `models/supertonic-venv/` (OpenRAIL-M model; Kokoro retired as default). ASR/STT verify/fallback (word-level): `node studio/tools/asr/transcribe.mjs assets/vo.m4a --model Xenova/whisper-small --language hi --out assets/vo-timings.whisper.json` (JS: @huggingface/transformers + onnx; resamples to 16 kHz first; models auto-download to `models/whisper/`).
3. `timings.mjs`: single clock `T` (scenes, fades, camera Catmull-Rom rail — use `makeVariedRail(keys, seed)` so zone transits vary diagonally, LAW 10). Picture+SFX import `T`.
4. `world.mjs`: draw zones on 20kpx paper board with engine props/cast/ink/text; zone dim-backs; `globalAlpha` multiplied. Use `drawPrint(loadImage(...))` for sourced props — prints **fade in situ** (`alpha: clamp((t - t0)/0.6, 0, 1)`), never `drop:` entries that cross the top safe band. Optional but encouraged: a constant **background vibe plate** (`drawBackgroundPlate(ctx, img, {x, y, w, h, alpha: 0.15})`) multiply-blended into the paper for atmospheric depth — one constant plate per film, credits-CSV row mandatory (LAW 9). Cast presets & thirds/phi anchors: `engine/presets.mjs` (CAST_PRESETS, THIRDS, PHI_GRID).
5. `sfx-plan.mjs`: events at `T` times; `musicBed()` returns PD/CC0 bed or `null`. Default SFX: very subtle, short/dry soft **page-turn only on intra-topic image/asset transitions where the displayed asset actually changes** (skip same asset key), ambient gain ~0.04–0.06; soft **bell/ping only on scene/topic/chapter transitions**; dedupe by timestamp+kind; no per-cut blink/ping stacks, no transition delay. Music bed gain tuned under VO, non-competing (typ. 0.12–0.20, default ~0.15).
6. QC stills at every beat + transitions, at pose and at text entry/exit frames: `bun render.mjs stills 0.5,... --scale 4` (LAW 4/5/6/8/12) **plus the LAW 4 sweep** `bun studio/tools/safearea.mjs --world world.mjs --timings timings.mjs` (must report `SAFE AREA OK`) **plus the dead-air scan** (list every ≥1.5 s window with no hero/text on screen — bridge it with in-situ fading carry-over prints, or retime the next hero — never ship blank paper). **Thumbnail test per beat:** every hold still must pass the hero-scale test and the web-hero layout named in its shot card — no small props on empty paper., at pose and at text entry/exit frames: `bun render.mjs stills 0.5,... --scale 4` (LAW 4/5/6/8) **plus the LAW 4 sweep** `bun studio/tools/safearea.mjs --world world.mjs --timings timings.mjs` (must report `SAFE AREA OK`) **plus the dead-air scan** (list every ≥1.5 s window with no hero/text on screen — bridge it with in-situ fading carry-over prints, or retime the next hero — never ship blank paper).
6b. **End-card gate** (LAW 8): render stills at `t_end−1.0`, `t_end−0.3`, `t_end` and inspect the banded stack (bible §5.8) — mask-ups / artifact print / pool|falling prop / terminal stamp must never overlap (no credits band — LAW 16); also verify the deepest **pull-back view** doesn't clip the ghost reprisals (bible §5.9.6), and that nothing enters across the top safe band before the camera clears a dip transit (§5.9.5).
7. **LAW 14 gate first**: `bun build.mjs --sheet` + `bun build.mjs --preview` → show the user the contact sheet + 30 s sampler → get explicit confirmation → then `bun build.mjs --yes` (concat → mux → publish; `renderChunks` auto-picks the GPU/NVENC lane and sizes the worker pool — `RENDER_GPU`/`RENDER_WORKERS` override). Probe parts (LAW 3), `bun audio.mjs`. Confirm `FINAL-FILE LAW ok` + file-size sanity.
8. Audio QC: LUFS ~ -14.5 area, TP <= -0.9 dBTP, bed ducked **and audible from 0:00 (no leading silence ≥0.3 s at −38 dB; verify with ebur128/silencedetect)**. Credits CSV complete (≥1 external asset row — LAW 9). Update `studio/PROJECTS.md` and `src/lib/films.ts` (film manifest). Commit.

## Internet clip sourcing (LAW 1)
- `studio/ASSETS-AND-CLIPS.md` and `studio/engine/clips.mjs`:
  - `bun studio/engine/clips.mjs search commons "<query>" --limit 5`
  - `bun studio/engine/clips.mjs fetch commons <File|url> --project <slug> --id N [--as name]`
  - `fetch url <direct> --project <slug> --license "..." --source "..."` (Mixkit/Coverr/Videvo/manual). Pexels: `search pexels ...` needs `PEXELS_API_KEY`.
- Writes `assets/clips/*` + `manifest.json`; prints `csvRow` — **review license/attribution and append to `assets/assets-credits.csv` manually**.
- No API/complex download pages: use `.agents/skills/get-image/SKILL.md` (the complete open-media catalog — images, video, archives, museums, music, SFX, fonts, 3D, datasets; source/licensing guide) + `agent-browser` skill to navigate/snapshot and obtain the final licensed URL, then `fetch url`.
- Factual claims need a ledger: `.agents/skills/research-sourcing/SKILL.md` — `SOURCES.md` per project, ≥2 primaries for contested numbers, pre-render fact-check gate; templates/project ships the ledger.
- Tracing a licensed plate into house ink: `.agents/skills/rotoscope/SKILL.md` — `trace.py` → engine `trace.mjs` draw-on polylines (verified).
- Real geography for a beat (routes, coastlines, satellite, choropleth): `.agents/skills/leafmap/SKILL.md` — leafmap (MIT, `pip install leafmap`) → HTML/matplotlib plate → grade-match → `drawPrint` or ffmpeg frame extraction (bible §4) → credits row.
- Raw/ungraded stock never reaches the timeline. Grade-match (black/white/gamma/contrast/split-tone), light-wrap/contact shadow/grain, motion per LAW 22 (scale ≤ 1.0, slack-clamped drift, no crop), QC still at entry/mid/exit; attribution-required licenses are satisfied off-frame (credits CSV + video description) — on-frame credit text is banned (LAW 16). See bible §4/§8 for the plate pipeline and §4.6 for plates + camera rail.

## Git hygiene
- This repo is a **template + engine**, not a film archive: `studio/projects/` and `public/film/` are gitignored and must never be pushed (project sources, masters, stills, thumbnails, zips).
- Commit source + docs + templates + small engine assets (fonts/icons). Never commit `node_modules`, `studio/projects/**/out`, `**/frames`, scratch `cmp_*.png`/analysis JSON, `.env`, models/caches, media/archives or any file >20 MB.
- Run `bun run preflight` before every commit/push — it exits 1 on staged project paths, media/archive/model binaries and >20 MB files (LAW 21).
- `bun run lint` at repo root may be unrelated (check `package.json`); report actual lint/typecheck status honestly.

## Env gotchas (Windows / device-scaled rendering)
- **Prefer the GPU lane.** `detectGpuEncode()` in `engine/buildlib.mjs` probes `ffmpeg -encoders` for `h264_nvenc`; when present, chunks encode NVENC (`masterGpu`: p7, VBR `-cq 18`, spatial/temporal AQ — `-multipass q` is invalid on this build, don't add it) and `renderPlan()` sizes the pool from cores/RAM (12 threads → 5 workers). CPU lane keeps workers=2 × `-threads 5`, `rc-lookahead ≤ 20` (a bare `lookahead=` is ignored by libx264 — verified 2026-11). Detached bg renders may be reaped; probe parts before concat (LAW 3). Use `$TEMP` not `/tmp` assumptions. Windows `nul` is reserved.

## Layout system (LAW 13 — mandatory)
Every scene composes through `studio/engine/layouts.mjs` (64 layouts × 5 aspect ratios, safe-area-snapped regions). Record the scene’s layout id in BEATS.md, resolve regions for the target format, and run `bun studio/tools/layout-audit.mjs` (must print `LAYOUT AUDIT OK`) before rendering. Scene QA: stills at entry/hold/exit + `safearea.mjs` sweep + thumbnail test.

## Format profile: flat-icon explainer

When a project declares `format: flat-icon-explainer`, load `.agents/skills/flat-explainer-format/SKILL.md`: it governs framing/typography (1280×720 design space, white band + black stage, centred still, marker titles, baked captions, hard cuts, flat palette) in place of the paper-world conventions above. **AGENTS.md hard laws remain binding** — LAW 1 no AI media, LAW 9 licensed in-frame assets + credits CSV, LAW 16 no on-frame credits, LAW 14 sheet+preview+explicit confirmation, LAW 3 numeric probe. Workflow, clock `T`, audio/music laws, layout-audit and publish steps are unchanged; `world.mjs` uses flat geometry and `filmGrade('flat')` instead of paper/grain.

## Format pointer: flat-icon explainer (binding override — supersedes the note above)

For `format: flat-icon-explainer`, `.agents/skills/flat-explainer-format/SKILL.md` governs framing/typography/cut rhythm in **1920×1080** (1280×720 only as scaled proportions: white band + image-led black stage, centred still, marker titles, hard cuts, flat palette), superseding the 1280×720 / baked-caption summary above. **"Every …" titles are list collections** of ~8–12 items (episode 004 = ten alphabets/scripts): 2×5 opener grid of the items, one item-specific emblem + item-naming band title per chapter, all serving one larger question, closed by a synthesis/end card. **No baked narration captions on stage** — captions are an **SRT/CC sidecar only** (generate `assets/subtitles.en.srt` from `assets/vo-timings.whisper.json`). AGENTS.md hard laws remain binding (LAW 1/9/14/16, plus 2/3/4/8/17); workflow, clock `T`, audio/music laws, layout-audit and publish steps are unchanged.

## YouTube deliverables pipeline (mandatory for all films)

After FINAL-FILE LAW passes, produce one clean YouTube package. **No redundancy**: one canonical project source + one published package.

### Canonical files
| File | Purpose |
|------|---------|
| `studio/projects/<slug>/YOUTUBE.md` | Canonical metadata: title, description, chapters, sources/music/asset credits, tags, hashtags, checklist |
| `studio/projects/<slug>/assets/thumbnails/thumb_A.png` | Variant A: bare white 2×5 roster grid — 1280×720 |
| `studio/projects/<slug>/assets/thumbnails/thumb_B.png` | Variant B: bordered roster card on off-white — 1280×720 |
| `studio/projects/<slug>/assets/thumbnails/thumb_C.png` | Variant C: bold double-rim roster — 1280×720 |
| `studio/projects/<slug>/assets/subtitles.en.srt` | Sidecar captions (from `vo-timings.whisper.json`) |
| `studio/projects/<slug>/assets/assets-credits.csv` | Every still, icon and music recording (LAW 9/16) |

### Published package (single location)
`public/film/<slug>/youtube-package/` contains only: `YOUTUBE.md`, `subtitles.en.srt`, `thumb_A.png`, `thumb_B.png`, `thumb_C.png`, `assets-credits.csv`.  
**Do not** leave loose duplicate `YOUTUBE.md`/thumb/SRT files in `public/film/<slug>/` root.

### YOUTUBE.md quality rules (prevent broken markup)
- Clean Markdown only — **no `//` comments**, no HTML/script debris, no garbled encoding.
- Chapters must match **actual timings** (compute from `timings.mjs` / final cut), include real end cards; **no stale/dead-slogan chapters**.
- Facts only: verify runtime, credits, music, asset counts, tool names before writing.
- No on-frame credit/license text in the film; description/CSV carry attribution.

### Generation
```bash
bun thumbnail.mjs A
bun thumbnail.mjs B
bun thumbnail.mjs C
```

### Thumbnail design system (per `.agents/skills/flat-explainer-format/SKILL.md` §14–15)
**Canvas**: 1280×720 | **Background**: pure white (#FFFFFF); off-white only in card variant.  
**Content**: full 2×5 grid of episode's own iconified emblems — no headline, subtitle, arrow, badge, logo or credit text.  
**Exactly three variants**: A bare grid, B bordered card, C bold double-rim.

### Emblem law (006 defect)
One generated subject image per item, iconified in code and reused byte-for-byte in intro roster, chapter recap, band emblem and every thumbnail. `art.mjs` owns `ICON_IMAGES`; never declare a second icon map in `world.mjs` or `thumbnail.mjs`.

### Definition of Done addition
After FINAL-FILE LAW passes:
1. Generate 3 thumbnails → verify 1280×720, <1MB, emblems match film.
2. Write/update canonical `YOUTUBE.md` (clean markdown, correct chapters/times).
3. Verify `assets/subtitles.en.srt` exists and parses.
4. Verify `assets/assets-credits.csv` covers stills + icons + music.
5. Copy package files into `public/film/<slug>/youtube-package/`; remove loose duplicate YouTube/thumb/SRT files from `public/film/<slug>/` root.
