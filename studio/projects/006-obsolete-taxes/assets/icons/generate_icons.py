#!/usr/bin/env python3
"""
generate_icons.py — per-item emblem art for a flat-icon-explainer film.

PIPELINE LAW (learned on 006):
  A 1-step distilled 512 model (SDXS-512) CANNOT draw a finished "flat icon".
  Asking it for "flat vector icon, black line art, vibrant fill, no gradients"
  gives abstract mush and baked-in frames/rings that fight the circular mask.
  What it CAN do is a clean, centred, naturally-lit picture of one object.

  So: prompt ONLY for the subject ("an ornate ace of spades playing card,
  centred, plain white background"), generate candidates, pick the best, then
  iconify in code (art.mjs drawEmblem): circular cover-crop -> flat coloured
  field -> thick black rim. The icon is the SAME image in the roster, the
  chapter band and the thumbnail — one asset per item, everywhere.

Usage:
  python generate_icons.py                 # 4 candidates per item -> candidates/
  python generate_icons.py --final         # regenerate chosen seeds -> generated/
  python generate_icons.py --only cards    # one item
"""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SDCLI = r"D:\ComfyUI_windows_portable\ComfyUI\custom_nodes\ComfyUI-SDXS\sdcpp\sd-cli.exe"
MODEL = r"D:\ComfyUI_windows_portable\ComfyUI\models\checkpoints\sdxs-512-tinySDdistilled_Q8_0.gguf"
CAND = os.path.join(HERE, "candidates")
FINAL = os.path.join(HERE, "generated")
SEEDS = [42, 137, 256, 512]

BASE_NEG = ("text, letters, words, watermark, signature, logo, blurry, low quality, "
            "extra objects, clutter, frame, border, circle, ring, matte, collage")

# Minimal, concrete subject prompts. No style words, no "icon", no colour recipe:
# the colour lives in the code-drawn disc + rim, not in the model's imagination.
ITEMS = [
    {"id": "beard", "prompt": "a close portrait of a stern man with a thick dark beard and moustache, plain white background",
     "neg": "text, watermark, blurry, low quality, multiple people, cartoon, frame"},
    {"id": "hat", "prompt": "a black tricorne hat, centred, plain white background",
     "neg": BASE_NEG + ", person, people, hands, head"},
    {"id": "powder", "prompt": "an eighteenth century powdered white wig on a wooden stand, centred, plain white background",
     "neg": BASE_NEG + ", person, face, hands"},
    {"id": "window", "prompt": "a georgian sash window bricked up with red bricks, centred, plain white wall",
     "neg": BASE_NEG},
    {"id": "hearth", "prompt": "a lit fireplace with a white stone mantel, centred, plain white wall",
     "neg": BASE_NEG},
    {"id": "brick", "prompt": "a neat stack of red bricks, centred, plain white background",
     "neg": BASE_NEG + ", wall, building, window"},
    {"id": "wallpaper", "prompt": "a roll of red damask wallpaper, centred, plain white background",
     "neg": BASE_NEG + ", room, wall, person"},
    {"id": "cards", "prompt": "an ornate ace of spades playing card, centred, plain white background",
     "neg": BASE_NEG + ", deck, hand, person"},
    {"id": "soap", "prompt": "a rectangular bar of pale blue soap, centred, plain white background",
     "neg": BASE_NEG + ", person, hands, water"},
    {"id": "salt", "prompt": "a small mound of coarse salt in a dark wooden bowl, centred",
     "neg": BASE_NEG},
]

CHOSEN_PATH = os.path.join(HERE, "icons.json")


def run_one(item, seed, out_path):
    cmd = [SDCLI, "-m", MODEL,
           "-p", item["prompt"], "-n", item.get("neg", BASE_NEG),
           "--steps", "1", "--cfg-scale", "1.0",
           "-W", "512", "-H", "512", "-s", str(seed), "-o", out_path]
    print(f"  {item['id']} seed={seed} -> {os.path.basename(out_path)}", flush=True)
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    return r.returncode == 0 and os.path.exists(out_path)


def main():
    os.makedirs(CAND, exist_ok=True)
    os.makedirs(FINAL, exist_ok=True)
    only = None
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1]
    final = "--final" in sys.argv

    chosen = json.load(open(CHOSEN_PATH)) if os.path.exists(CHOSEN_PATH) else {}
    items = [i for i in ITEMS if only is None or i["id"] == only]

    ok = 0
    for item in items:
        if final:
            rec = chosen.get(item["id"])
            if not rec:
                print(f"  !! no chosen seed for {item['id']} in icons.json")
                continue
            seeds = [rec["seed"]]
        else:
            seeds = SEEDS
        for seed in seeds:
            out = (os.path.join(FINAL, f"{item['id']}_icon.png") if final
                   else os.path.join(CAND, f"{item['id']}_{seed}.png"))
            if run_one(item, seed, out):
                ok += 1
    print(f"\ndone: {ok} image(s)")


if __name__ == "__main__":
    main()
