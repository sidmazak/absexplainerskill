# models/ — all model weights, one directory

Every machine-learning weight in this repo lives here, gitignored, single place to cache/re-download. Do not commit (`.gitignore` excludes `/models/`).

```
models/
├── whisper/          ASR/STT word-level timestamps (studio/tools/asr/transcribe.mjs)
│   └── Xenova/…                        @huggingface/transformers cache (tiny.en, small, …)
├── supertonic-3/     Supertonic 3 TTS VO synthesis (ONNX + voice_styles, ~385 MB)
├── supertonic-venv/  Python 3.11 venv running the supertonic package (local only)
└── sdxs-512/         SDXS-512 Q8_0 flat-icon glyph model (sdxs-512-tinySDdistilled_Q8_0.gguf)
```

- **Whisper** (`Xenova/whisper-tiny.en` ~116 MB; `Xenova/whisper-small` ~1 GB): auto-downloads on first `transcribe.mjs` run. The legacy `ggml-tiny.en.bin` (whisper.cpp) was removed — the JS/onnxruntime stack is the only ASR path. Use `--model Xenova/whisper-small --language hi` for Hindi word timings. Force a fresh copy by deleting `models/whisper/Xenova/`.
- **Supertonic 3** (`models/supertonic-3/`, ~385 MB ONNX + voice styles): the house VO engine for every new film without supplied narration — 31 languages incl. Hindi, 44.1 kHz, voices `M1–M5`/`F1–F5` (default `M2`), top quality `--steps 12`. Tool: `python studio/tools/tts/supertonic_tts.py --text "…" --out assets/vo.m4a --lang hi --voice M2 --steps 12` (installed in `models/supertonic-venv/`; model license OpenRAIL-M). The tool pins `SUPERTONIC_CACHE_DIR` to this directory. User-supplied narration remains canonical when provided. Kokoro is retired as default (kept only as legacy fallback).
- **SDXS-512** (`sdxs-512-tinySDdistilled_Q8_0.gguf`, ~683 MB): flat-icon glyph subject generation (LAW 1 narrow carve-out). Default local inference via `python studio/tools/icon-gen/generate.py` (auto-downloads model if missing; ComfyUI only when explicitly requested). See `models/sdxs-512/README.md` and `studio/tools/icon-gen/README.md`.
- All are excluded from any published zip/hand-off (LAW 7) and from the site build. Re-download as documented in `studio/ASSETS-AND-CLIPS.md` / `AGENTS.md` §3.
