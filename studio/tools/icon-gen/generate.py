#!/usr/bin/env python3
"""
Flat-icon SDXS-512 local/ComfyUI inference.

Purpose
- Generate original flat icon/glyph subject artwork for the flat-icon explainer format.
- Same model/settings as the ComfyUI SDXS-512 workflow, but runnable without ComfyUI.

Model
- GGUF: concedo/sdxs-512-tinySDdistilled-GGUF / sdxs-512-tinySDdistilled_Q8_0.gguf
- One-step distilled 512x512 model. Settings match ComfyUI/SDXS-512 defaults:
  steps=1, cfg=1.0, width=512, height=512, seed user-supplied, no negative prompt.

Backends
- local: stable-diffusion.cpp `sd-cli` with the GGUF model (no ComfyUI required).
- comfyui: POST /prompt to ComfyUI node `SDXSIconGenerate`, poll history, save image.
- auto (default): prefer repo local model + sd-cli; then ComfyUI API if running; then
  ComfyUI model files + sd-cli; otherwise print setup/download instructions.

Examples
  python studio/tools/icon-gen/generate.py --prompt "..." --out out.png
  python studio/tools/icon-gen/generate.py --prompt "..." --out out.png --backend local
  python studio/tools/icon-gen/generate.py --download-model
  python studio/tools/icon-gen/generate.py --check

LAW/format notes
- This is the narrow flat-icon glyph carve-out only. No real-person likeness, no evidence
  images, no on-frame text. Log generated assets in assets/assets-credits.csv.
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

MODEL_NAME = "sdxs-512-tinySDdistilled_Q8_0.gguf"
MODEL_REPO = "concedo/sdxs-512-tinySDdistilled-GGUF"
MODEL_URL = (
    "https://huggingface.co/concedo/sdxs-512-tinySDdistilled-GGUF/resolve/main/"
    "sdxs-512-tinySDdistilled_Q8_0.gguf"
)

REPO_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_MODEL_DIR = REPO_ROOT / "models" / "sdxs-512"
DEFAULT_MODEL = DEFAULT_MODEL_DIR / MODEL_NAME

COMFYUI_ROOT = Path(r"D:\ComfyUI_windows_portable\ComfyUI")
COMFYUI_MODEL = COMFYUI_ROOT / "models" / "checkpoints" / MODEL_NAME
COMFYUI_SDCLI = COMFYUI_ROOT / "custom_nodes" / "ComfyUI-SDXS" / "sdcpp" / "sd-cli.exe"
COMFYUI_OUTPUT = COMFYUI_ROOT / "output"
COMFYUI_URL = os.environ.get("COMFYUI_URL", "http://127.0.0.1:8188")

DEFAULT_PROMPT_SUFFIX = (
    ", bold marker-style illustration, perfectly flat colors, crisp clean edges, "
    "no gradient, no shading, no 3D, no text, no letters"
)


def eprint(*args: object) -> None:
    print(*args, file=sys.stderr)


def find_model(explicit: str | None) -> Path | None:
    candidates = []
    if explicit:
        candidates.append(Path(explicit))
    candidates += [
        DEFAULT_MODEL,
        COMFYUI_MODEL,
        COMFYUI_ROOT / "models" / "unet" / MODEL_NAME,
    ]
    for c in candidates:
        if c.exists() and c.is_file():
            return c
    return None


def find_sdcli(explicit: str | None) -> Path | None:
    candidates = []
    if explicit:
        candidates.append(Path(explicit))
    candidates += [
        REPO_ROOT / "studio" / "tools" / "icon-gen" / "sdcpp" / "sd-cli.exe",
        COMFYUI_SDCLI,
    ]
    which = shutil.which("sd-cli") or shutil.which("sd-cli.exe")
    if which:
        candidates.append(Path(which))
    for c in candidates:
        if c.exists() and c.is_file():
            return c
    return None


def comfyui_running(url: str = COMFYUI_URL, timeout: float = 2.0) -> bool:
    try:
        req = urllib.request.Request(url.rstrip("/") + "/system_stats")
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status == 200
    except Exception:
        return False


def download_model(dest: Path = DEFAULT_MODEL) -> Path:
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(dest.suffix + ".part")
    eprint(f"[model] downloading {MODEL_URL}")
    eprint(f"[model] -> {dest}")
    with urllib.request.urlopen(MODEL_URL) as r, open(tmp, "wb") as f:
        total = int(r.headers.get("Content-Length", "0") or "0")
        read = 0
        chunk = 1024 * 1024
        while True:
            buf = r.read(chunk)
            if not buf:
                break
            f.write(buf)
            read += len(buf)
            if total:
                pct = read * 100 / total
                eprint(f"\r[model] {read/1e6:.1f}/{total/1e6:.1f} MB ({pct:.1f}%)", end="")
        eprint()
    tmp.replace(dest)
    eprint(f"[model] saved {dest} ({dest.stat().st_size} bytes)")
    return dest


def run_local(args: argparse.Namespace, model: Path, sdcli: Path) -> Path:
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    # sd-cli may append extension behavior; use explicit -o.
    cmd = [
        str(sdcli),
        "-m", str(model),
        "-p", args.prompt,
        "--steps", str(args.steps),
        "--cfg-scale", str(args.cfg),
        "-W", str(args.width),
        "-H", str(args.height),
        "-s", str(args.seed),
        "-o", str(out),
    ]
    eprint("[local]", " ".join(cmd))
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.stdout:
        eprint(proc.stdout.rstrip())
    if proc.stderr:
        eprint(proc.stderr.rstrip())
    if proc.returncode != 0:
        raise SystemExit(f"sd-cli failed with exit code {proc.returncode}")
    if not out.exists():
        # Some builds write with an added extension; look nearby.
        candidates = sorted(out.parent.glob(out.stem + "*"))
        if candidates:
            out = candidates[-1]
        else:
            raise SystemExit(f"sd-cli reported success but output not found: {out}")
    eprint(f"[local] wrote {out} ({out.stat().st_size} bytes)")
    return out


def run_comfyui(args: argparse.Namespace) -> Path:
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    base = getattr(args, "comfyui_url", COMFYUI_URL).rstrip("/")
    prompt = {
        "prompt": {
            "1": {
                "class_type": "SDXSIconGenerate",
                "inputs": {
                    "prompt": args.prompt,
                    "seed": int(args.seed),
                    "steps": int(args.steps),
                    "cfg": float(args.cfg),
                    "width": int(args.width),
                    "height": int(args.height),
                },
            },
            "2": {
                "class_type": "SaveImage",
                "inputs": {"images": ["1", 0], "filename_prefix": out.stem},
            },
        },
        "client_id": "icon_gen_local_tool",
    }
    data = json.dumps(prompt).encode("utf-8")
    req = urllib.request.Request(
        base + "/prompt",
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        res = json.loads(r.read().decode("utf-8"))
    prompt_id = res.get("prompt_id")
    if not prompt_id:
        raise SystemExit(f"ComfyUI /prompt did not return prompt_id: {res}")
    eprint(f"[comfyui] prompt_id={prompt_id}")
    deadline = time.time() + 300
    while time.time() < deadline:
        time.sleep(2)
        hreq = urllib.request.Request(base + f"/history/{prompt_id}")
        with urllib.request.urlopen(hreq, timeout=30) as r:
            hist = json.loads(r.read().decode("utf-8"))
        item = hist.get(prompt_id)
        if not item:
            continue
        status = (item.get("status") or {}).get("status_str")
        if status == "error":
            raise SystemExit(f"ComfyUI generation error: {json.dumps(item.get('status'), indent=2)}")
        outputs = item.get("outputs") or {}
        for node_out in outputs.values():
            images = node_out.get("images") or []
            if images:
                image_name = images[0].get("filename")
                sub = images[0].get("subfolder", "")
                src = COMFYUI_OUTPUT / sub / image_name if sub else COMFYUI_OUTPUT / image_name
                if src.exists():
                    shutil.copy2(src, out)
                    eprint(f"[comfyui] wrote {out} ({out.stat().st_size} bytes)")
                    return out
        if status == "success":
            break
    raise SystemExit(f"ComfyUI did not produce an image for prompt_id={prompt_id}")


def check(args: argparse.Namespace) -> int:
    model = find_model(args.model)
    sdcli = find_sdcli(args.sdcli)
    comfy = comfyui_running()
    print(f"repo_root: {REPO_ROOT}")
    print(f"model: {model if model else 'MISSING'}")
    print(f"sdcli: {sdcli if sdcli else 'MISSING'}")
    print(f"comfyui_running: {comfy} ({COMFYUI_URL})")
    print(f"comfyui_model: {COMFYUI_MODEL.exists()} {COMFYUI_MODEL}")
    print(f"comfyui_sdcli: {COMFYUI_SDCLI.exists()} {COMFYUI_SDCLI}")
    if not model:
        print("next: run --download-model or place model in models/sdxs-512/")
    if not sdcli:
        print("next: install sd-cli (stable-diffusion.cpp) or use ComfyUI sdcpp path")
    if model and sdcli:
        print("status: local backend ready")
    elif comfy:
        print("status: ComfyUI backend available")
    else:
        print("status: no ready backend")
    return 0


def resolve_backend(args: argparse.Namespace, model: Path | None, sdcli: Path | None) -> str:
    if args.backend != "auto":
        return args.backend
    # Default: local. Download model automatically if missing.
    # ComfyUI API is used only when explicitly requested (--backend comfyui).
    if not model:
        eprint("[auto] local model missing; downloading to models/sdxs-512/ ...")
        model = download_model(DEFAULT_MODEL)
        args._resolved_model = model
    if not sdcli:
        # sd-cli may live in ComfyUI portable bundle; using the binary is local inference.
        sdcli = find_sdcli(args.sdcli)
        args._resolved_sdcli = sdcli
    if model and sdcli:
        return "local"
    if model and not sdcli:
        eprint("[auto] model ready but sd-cli not found.")
        eprint("Install stable-diffusion.cpp sd-cli, place it on PATH, pass --sd-cli,")
        eprint("or place it at studio/tools/icon-gen/sdcpp/sd-cli.exe.")
        eprint("If you explicitly want ComfyUI API backend, rerun with --backend comfyui --comfyui-url http://127.0.0.1:8188")
        raise SystemExit(2)
    raise SystemExit("No available local backend. Use --check for details.")


def main() -> int:
    p = argparse.ArgumentParser(description="Generate flat-icon subject image via SDXS-512")
    p.add_argument("--prompt", help="Image prompt. For icons, ask for plain centred subject only.")
    p.add_argument("--out", default="icon.png", help="Output PNG path")
    p.add_argument("--seed", type=int, default=42)
    p.add_argument("--steps", type=int, default=1)
    p.add_argument("--cfg", type=float, default=1.0)
    p.add_argument("--width", type=int, default=512)
    p.add_argument("--height", type=int, default=512)
    p.add_argument("--model", help="Path to GGUF model")
    p.add_argument("--sd-cli", dest="sdcli", help="Path to sd-cli executable")
    p.add_argument("--backend", choices=["auto", "local", "comfyui"], default="auto")
    p.add_argument("--comfyui-url", default=COMFYUI_URL, help="ComfyUI base URL (only used when --backend comfyui)")
    p.add_argument("--download-model", action="store_true", help="Download GGUF into models/sdxs-512/")
    p.add_argument("--check", action="store_true", help="Print backend/model status and exit")
    p.add_argument("--append-flat-suffix", action="store_true", help="Append default flat-icon style suffix")
    args = p.parse_args()
    args._resolved_model = None
    args._resolved_sdcli = None

    if args.check:
        return check(args)

    if args.download_model:
        download_model(DEFAULT_MODEL)
        if not args.prompt:
            return 0

    if not args.prompt:
        p.error("--prompt is required unless --check or --download-model is used")

    if args.append_flat_suffix and DEFAULT_PROMPT_SUFFIX not in args.prompt:
        args.prompt = args.prompt.rstrip() + DEFAULT_PROMPT_SUFFIX

    model = find_model(args.model)
    sdcli = find_sdcli(args.sdcli)
    backend = resolve_backend(args, model, sdcli)
    model = args._resolved_model or model or find_model(args.model)
    sdcli = args._resolved_sdcli or sdcli or find_sdcli(args.sdcli)
    eprint(f"[backend] {backend}")

    if backend == "local":
        if not model:
            eprint("Model missing; downloading...")
            model = download_model(DEFAULT_MODEL)
        if not sdcli:
            eprint("sd-cli missing. Install stable-diffusion.cpp sd-cli, pass --sd-cli,")
            eprint("or place it at studio/tools/icon-gen/sdcpp/sd-cli.exe.")
            eprint("ComfyUI API is only used when explicitly requested: --backend comfyui --comfyui-url <url>")
            raise SystemExit(2)
        run_local(args, model, sdcli)
        return 0

    if backend == "comfyui":
        url = args.comfyui_url
        if not comfyui_running(url):
            eprint(f"ComfyUI API not reachable at {url}")
            eprint("ComfyUI backend is used only when explicitly requested.")
            eprint("Provide the ComfyUI location with --comfyui-url http://<host>:<port>")
            eprint("Or use default local backend (no --backend comfyui) to download/run locally.")
            raise SystemExit(2)
        run_comfyui(args)
        return 0

    raise SystemExit(f"Unknown backend: {backend}")


if __name__ == "__main__":
    raise SystemExit(main())
