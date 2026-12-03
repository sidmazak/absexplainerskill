# Icon Generation (SDXS-512) — Local + ComfyUI

Local inference tool for the flat-icon glyph carve-out. It generates a plain centred subject image; iconification (circle crop, flat fill, black rim) is done in project code (`art.mjs`).

## Files
- `generate.py` — CLI inference/download/check tool.
- `models/sdxs-512/sdxs-512-tinySDdistilled_Q8_0.gguf` — repo-local model weight (gitignored, downloadable).
- `models/sdxs-512/README.md` — model card/placement/download.

## Quick start

```bash
# 1) Check what backends are available
python studio/tools/icon-gen/generate.py --check

# 2) Download model into repo models dir (if missing)
python studio/tools/icon-gen/generate.py --download-model

# 3) Generate an icon subject
python studio/tools/icon-gen/generate.py \
  --prompt "plain centred subject of a bearded face, simple bold shapes, high contrast" \
  --seed 12345 \
  --out studio/assets/generated/beard_subject.png
```

## Backends

| Backend | When used | Requires |
|---|---|---|
| `local` | Default when repo/local model + `sd-cli` available | GGUF model + stable-diffusion.cpp `sd-cli` |
| `comfyui` | If ComfyUI is running and selected | ComfyUI at `COMFYUI_URL` (default `http://127.0.0.1:8188`) with `SDXSIconGenerate` |
| `auto` | Default | **Local only**: uses repo model `models/sdxs-512/`, auto-downloads model if missing, runs local `sd-cli`. ComfyUI API is never used automatically. |

Force backend:

```bash
python studio/tools/icon-gen/generate.py --backend local --prompt "..." --out out.png
python studio/tools/icon-gen/generate.py --backend comfyui --prompt "..." --out out.png
```

## Same settings as ComfyUI workflow
These defaults match the verified ComfyUI/SDXS-512 setup:

- `--steps 1`
- `--cfg 1.0`
- `--width 512 --height 512`
- `--seed <int>`
- no negative prompt
- distilled one-step SDXS model (`sdxs-512-tinySDdistilled_Q8_0.gguf`)

## Model resolution order
1. `--model <path>`
2. `models/sdxs-512/sdxs-512-tinySDdistilled_Q8_0.gguf` (repo-local)
3. `D:\ComfyUI_windows_portable\ComfyUI\models\checkpoints\...gguf`
4. `D:\ComfyUI_windows_portable\ComfyUI\models\unet\...gguf`

## sd-cli resolution order
1. `--sd-cli <path>`
2. `studio/tools/icon-gen/sdcpp/sd-cli.exe` (optional local copy, gitignored if binary)
3. `D:\ComfyUI_windows_portable\ComfyUI\custom_nodes\ComfyUI-SDXS\sdcpp\sd-cli.exe`
4. `sd-cli` / `sd-cli.exe` on PATH

## ComfyUI API path (explicit only)
Only when `--backend comfyui` is explicitly requested. The script posts the same `SDXSIconGenerate` + `SaveImage` workflow documented in `studio/assets/generated/README.md`, polls `/history/<prompt_id>`, and copies the output image to `--out`. If ComfyUI is requested, ask the user for ComfyUI location/URL (`--comfyui-url http://<host>:<port>`). Default workflow never calls ComfyUI.

## Prompting rule
Ask for a **plain centred picture of the subject only**. Do not ask for "icon", "logo", "sticker", "text", or circular badge in-model; iconification happens in code. Avoid real-person likenesses and evidence images.

## Troubleshooting
- **Model missing**: `python studio/tools/icon-gen/generate.py --download-model`
- **sd-cli missing**: install stable-diffusion.cpp sd-cli, place it in PATH, or use ComfyUI sdcpp path.
- **ComfyUI not running**: default local backend does not need ComfyUI. If you explicitly want ComfyUI, start it and pass `--backend comfyui --comfyui-url <url>`.
- **Slow first run**: CPU backend loads tensors; subsequent runs are faster.

## Provenance
Generated icon subjects are studio artwork under the narrow LAW 1 carve-out. Record them in the project's `assets/assets-credits.csv` with tool/model, prompt/seed summary as appropriate, and keep them out of "evidence" use.