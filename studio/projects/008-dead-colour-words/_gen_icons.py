#!/usr/bin/env python3
"""Batch-generate the 008 item emblems with SDXS-512 (local sd-cli).

One plain centred subject per item; iconification (circle crop, flat fill,
rim) happens in art.mjs. LAW 1 carve-out: flat icon artwork only.
"""
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUT = HERE / "assets" / "icons" / "generated"
OUT.mkdir(parents=True, exist_ok=True)

ITEMS = [
    ("murrey", 8101,
     "plain centred picture of a single dark mulberry fruit with two green leaves, simple bold shapes, flat colours, high contrast, plain white background"),
    ("watchet", 8102,
     "plain centred picture of a small cluster of blue whortleberries on a sprig with green leaves, simple bold shapes, flat colours, high contrast, plain white background"),
    ("gridelin", 8103,
     "plain centred picture of a flax plant with pale blue flowers and thin green stems, simple bold shapes, flat colours, high contrast, plain white background"),
    ("filemot", 8104,
     "plain centred picture of a single curled dry brown autumn leaf, simple bold shapes, flat colours, high contrast, plain white background"),
    ("isabella", 8105,
     "plain centred picture of the head of a pale cream horse with a dark brown mane, simple bold shapes, flat colours, high contrast, plain white background"),
    ("puce", 8106,
     "plain centred picture of a single flea seen from the side, dark reddish brown, simple bold shapes, high contrast, plain white background"),
    ("mazarine", 8107,
     "plain centred picture of a red cardinal hat with a wide brim and hanging tassels, simple bold shapes, flat colours, high contrast, plain white background"),
    ("solferino", 8108,
     "plain centred picture of an old bronze cannon on a wooden carriage, simple bold shapes, flat colours, high contrast, plain white background"),
    ("mummy", 8109,
     "plain centred picture of an ancient Egyptian mummy mask, gold and blue stripes, simple bold shapes, high contrast, plain white background"),
    ("amaranth", 8110,
     "plain centred picture of a deep red amaranth flower plume with green leaves, simple bold shapes, flat colours, high contrast, plain white background"),
]

tool = ROOT / "studio" / "tools" / "icon-gen" / "generate.py"
for key, seed, prompt in ITEMS:
    out = OUT / f"{key}_icon.png"
    if out.exists():
        print(f"[skip] {key}")
        continue
    print(f"[gen] {key} seed={seed}", flush=True)
    r = subprocess.run(
        [sys.executable, str(tool), "--prompt", prompt, "--seed", str(seed), "--out", str(out)],
        capture_output=True, text=True, encoding="utf-8", errors="replace",
    )
    if not out.exists():
        print(r.stdout[-1500:])
        print(r.stderr[-1500:])
        sys.exit(f"failed: {key}")
    print(f"[ok] {key} {out.stat().st_size} bytes", flush=True)

print("[done]", len(list(OUT.glob("*_icon.png"))), "icons")
