# Local flat-icon artwork (SDXS-512)

Local, offline image generation for original flat icon/glyph artwork. This is the narrow
LAW 1 carve-out in `AGENTS.md` §8.1 — generated icon art is studio artwork, logged in the
project's `assets/assets-credits.csv`; no generated likeness of a real person and no
generated "evidence" image.

## Default (repo-local, no ComfyUI required)

Use the repo inference tool by default — it auto-downloads the model to `models/sdxs-512/` if missing and runs local `sd-cli` inference:

```bash
python studio/tools/icon-gen/generate.py --check
python studio/tools/icon-gen/generate.py --prompt "plain centred subject..." --out studio/assets/generated/my_icon.png
```

Same settings as ComfyUI workflow: steps 1, cfg 1, 512x512, seed, no negative prompt.
ComfyUI is **only** used when explicitly requested (`--backend comfyui --comfyui-url <url>`); ask user for ComfyUI location.

See `studio/tools/icon-gen/README.md` for full tool docs.

## What is installed

| Item | Path |
|---|---|
| GGUF checkpoint (single unified file: UNET + CLIP-L + VAE) | `D:\ComfyUI_windows_portable\ComfyUI\models\checkpoints\sdxs-512-tinySDdistilled_Q8_0.gguf` (682,847,200 bytes) |
| Same file hard-linked for ComfyUI UNET folder | `D:\ComfyUI_windows_portable\ComfyUI\models\unet\sdxs-512-tinySDdistilled_Q8_0.gguf` |
| ComfyUI-GGUF custom node | `D:\ComfyUI_windows_portable\ComfyUI\custom_nodes\ComfyUI-GGUF` (git clone, deps `gguf`, `sentencepiece`, `protobuf` installed into embedded python) |
| CLIP-L extracted from GGUF → safetensors | `D:\ComfyUI_windows_portable\ComfyUI\models\clip\sdxs_clip_l_extracted.safetensors` |
| Standard SD1.5 VAE (diffusers) | `D:\ComfyUI_windows_portable\ComfyUI\models\vae\sd-vae-ft-mse-diffusers.safetensors` |
| The GGUF's own VAE extracted → safetensors | `D:\ComfyUI_windows_portable\ComfyUI\models\vae\sdxs_vae_extracted.safetensors` (custom tiny architecture; ComfyUI cannot load it — reference only) |
| stable-diffusion.cpp CPU runtime (working backend) | `D:\ComfyUI_windows_portable\ComfyUI\custom_nodes\ComfyUI-SDXS\sdcpp\` (`sd-cli.exe` + DLLs, release `master-1158-b3319c0`) |
| ComfyUI wrapper node (working API path) | `D:\ComfyUI_windows_portable\ComfyUI\custom_nodes\ComfyUI-SDXS\__init__.py` → node `SDXSIconGenerate` |

The HF repo `concedo/sdxs-512-tinySDdistilled-GGUF` contains **only one file** besides
`.gitattributes`/`README.md`: the unified `sdxs-512-tinySDdistilled_Q8_0.gguf`. There are no
separate text-encoder or VAE files to download.

## Start ComfyUI (headless)

```powershell
& "D:\ComfyUI_windows_portable\python_embeded\python.exe" -s `
  "D:\ComfyUI_windows_portable\ComfyUI\main.py" `
  --listen 127.0.0.1 --port 8188 --disable-auto-launch `
  --disable-partner-nodes --disable-assets
```

Verify: `Invoke-WebRequest http://127.0.0.1:8188/system_stats` (or `/object_info/SDXSIconGenerate`).
On this machine the first cold start took ~5 minutes while Windows paged in scipy/PyAV DLLs;
warm restarts take ~1 minute. GPU is `cuda:0 NVIDIA GeForce RTX 3050 6GB` but generation uses
the sd.cpp **CPU** backend (stable, no VRAM pressure, one step ≈ 20–25 s).

## IMPORTANT: `UnetLoaderGGUF` does NOT work with this model

`UnetLoaderGGUF` / `CLIPLoaderGGUF` are installed and visible in `/object_info`, but the SDXS
UNET is a custom "tiny" variant that neither ComfyUI-GGUF's `detect_arch` nor ComfyUI's
`model_detection` can represent:

- only **2** downsampling levels (`input_blocks` 0,1,3,4,6,7 — gaps at 2 and 5);
- middle block is **two attention-only layers** (`up_blocks.0.attentions.0/1`) with **no** middle resnets;
- input has 1 resblock per level, output has 2 resblocks per level (asymmetric).

Result: `ValueError: This model is not currently supported - (Unknown model architecture!)`.
The model's intended backend is **stable-diffusion.cpp / KoboldCpp**, which detects it correctly
(`Detected model family: SDXS (512-DS)`). Do not spend time re-trying the GGUF loader nodes.

## Working path A — direct CLI (fastest)

```powershell
& "D:\ComfyUI_windows_portable\ComfyUI\custom_nodes\ComfyUI-SDXS\sdcpp\sd-cli.exe" `
  -m "D:\ComfyUI_windows_portable\ComfyUI\models\checkpoints\sdxs-512-tinySDdistilled_Q8_0.gguf" `
  -p "flat 2D vector icon, a single solid bright cyan circle centered on pure white background, thick uniform black outline ring, intricate symmetrical black line-art glyph of a compass rose, bold marker-style illustration, perfectly flat colors, crisp clean edges, no gradient, no shading, no 3D, no text, no letters" `
  --steps 1 --cfg-scale 1 -W 512 -H 512 -s 77123 `
  -o "D:\YOUTUBE\xyz explainer\studio\assets\generated\my_icon.png"
```

Options used: `--steps 1`, `--cfg-scale 1` (distilled one-step model; the negative prompt is
ignored at CFG 1), sampler defaults to `euler_a` with `discrete` scheduler, 512×512, CPU backend.

## Working path B — ComfyUI API prompt (exact JSON)

Node `SDXSIconGenerate` wraps the CLI above and returns an `IMAGE`, so ordinary ComfyUI API
prompts work. This is the **verified** workflow (status `success`, image saved):

```json
{
  "prompt": {
    "1": {
      "class_type": "SDXSIconGenerate",
      "inputs": {
        "prompt": "flat 2D vector icon, a single solid bright magenta circle centered on pure white background, thick uniform black outline ring, intricate symmetrical black line-art glyph of a stylized sun with fine radiating strokes, bold marker-style illustration, perfectly flat colors, crisp clean edges, no gradient, no shading, no 3D, no text, no letters",
        "seed": 424242,
        "steps": 1,
        "cfg": 1.0,
        "width": 512,
        "height": 512
      }
    },
    "2": {
      "class_type": "SaveImage",
      "inputs": {"images": ["1", 0], "filename_prefix": "icon_test_03_api_sun"}
    }
  },
  "client_id": "code_mode_client"
}
```

POST to `http://127.0.0.1:8188/prompt`, then poll `http://127.0.0.1:8188/history/<prompt_id>`.
Images land in `D:\ComfyUI_windows_portable\ComfyUI\output\` and can be copied into this folder.

For reference, this is the **GGUF-loader** prompt that was attempted and **fails** at node `1`
(`UnetLoaderGGUF`, `Unknown model architecture!`); keep it only as documentation of the attempt:

```json
{
  "prompt": {
    "1": {"class_type": "UnetLoaderGGUF", "inputs": {"unet_name": "sdxs-512-tinySDdistilled_Q8_0.gguf"}},
    "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": "sdxs_clip_l_extracted.safetensors", "type": "stable_diffusion"}},
    "3": {"class_type": "VAELoader", "inputs": {"vae_name": "sd-vae-ft-mse-diffusers.safetensors"}},
    "4": {"class_type": "EmptyLatentImage", "inputs": {"width": 512, "height": 512, "batch_size": 1}},
    "5": {"class_type": "CLIPTextEncode", "inputs": {"text": "flat vector icon...", "clip": ["2", 0]}},
    "6": {"class_type": "CLIPTextEncode", "inputs": {"text": "", "clip": ["2", 0]}},
    "7": {"class_type": "KSampler", "inputs": {"model": ["1", 0], "seed": 12345, "steps": 1, "cfg": 1.0, "sampler_name": "euler", "scheduler": "simple", "positive": ["5", 0], "negative": ["6", 0], "latent_image": ["4", 0], "denoise": 1.0}},
    "8": {"class_type": "VAEDecode", "inputs": {"samples": ["7", 0], "vae": ["3", 0]}},
    "9": {"class_type": "SaveImage", "inputs": {"images": ["8", 0], "filename_prefix": "icon_test"}}
  }
}
```

## Test images generated (3 total — no more without a new request)

- `icon_test_01_eye_sdcpp.png` — CLI, one-step, yellow/black concentric eye.
- `icon_test_02_compass_flat.png` — CLI, refined "flat vector" prompt, compass rose with cyan accents.
- `icon_test_03_api_sun_00001_.png` — ComfyUI API (`SDXSIconGenerate` → `SaveImage`), sun/magenta.

## Limitations / craft notes

- The model is a **distilled one-step** 512 px model. It obeys subject/colour words but still
  renders **glossy, shaded, near-symmetric mandala-like shapes**, not crisp pure-flat vector art.
  Treat outputs as raw glyph material: redraw/trace to house ink style, or use them as the icon
  emblem after checking they meet the flat-icon profile.
- Text/letterforms in prompts are unreliable (and banned on-frame by LAW 16 anyway); never ask
  the model to render words.
- Strict "no gradient / no shading / no 3D" phrasing helps but does not fully remove shading.
- Do not use `--negative-prompt ""` on the CLI (empty string makes the argument parser print
  help and exit); just omit `-n`.
- Artwork generated here must still satisfy LAW 9 (≥1 real licensed external asset per film) and
  LAW 16 (no on-frame credit/license text). Credits live in `assets/assets-credits.csv` only.
