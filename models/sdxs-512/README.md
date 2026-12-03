# SDXS-512 (flat-icon glyph model)

Local model for the narrow flat-icon glyph carve-out (AGENTS.md §8.1 / LAW 1 exception).

## Model
- **Repo**: `concedo/sdxs-512-tinySDdistilled-GGUF`
- **File**: `sdxs-512-tinySDdistilled_Q8_0.gguf` (683 MB, unified UNET+CLIP+VAE GGUF)
- **Source**: https://huggingface.co/concedo/sdxs-512-tinySDdistilled-GGUF
- **License**: check upstream model card before redistribution/use; treat as local tool asset and record generated outputs in project credits CSV.

## Local placement
Place/download the GGUF here:

```text
models/sdxs-512/sdxs-512-tinySDdistilled_Q8_0.gguf
```

The weights file is gitignored by `/models/*`; this README is tracked.

## Download
Automatic:

```bash
python studio/tools/icon-gen/generate.py --download-model
```

Manual: download the GGUF from the Hugging Face URL above into this folder.

## Settings (same as ComfyUI/SDXS-512 workflow)
- `steps=1`
- `cfg=1.0`
- `width=512 height=512`
- `seed` user-supplied
- no negative prompt
- backend: stable-diffusion.cpp `sd-cli` (local) or ComfyUI `SDXSIconGenerate` node

## Usage
See `studio/tools/icon-gen/README.md` and run `--check` first:

```bash
python studio/tools/icon-gen/generate.py --check
python studio/tools/icon-gen/generate.py --prompt "plain centred subject..." --out icon.png
```

## Constraints
- Flat-icon glyph/subject artwork only. No real-person likeness, no evidence images.
- No text/letters in prompt/output.
- Log generated icon files in the project's `assets/assets-credits.csv`.
- Iconification (circle crop, flat color, rim) happens in code (`art.mjs`), not by asking model for "icon style" in-frame text/logo.