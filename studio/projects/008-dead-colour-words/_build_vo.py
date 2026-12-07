#!/usr/bin/env python3
"""Build 008 VO from assets/script.json.

One Kokoro model load, one WAV per segment, then a single concatenated
assets/vo.m4a with fixed gaps and a 0.30 s lead. Writes segment-times.json
(the single source of timing truth for timings.mjs).
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
MODEL = ROOT / "models" / "kokoro" / "kokoro-v1.0.onnx"
VOICES = ROOT / "models" / "kokoro" / "voices-v1.0.bin"
SR = 24000
LEAD = 0.30
GAP = 0.18
SPEED = 1.08
VOICE = "am_michael"

script = json.loads((HERE / "assets" / "script.json").read_text(encoding="utf-8"))
outdir = HERE / "out" / "vo"
outdir.mkdir(parents=True, exist_ok=True)

from kokoro_onnx import Kokoro

kokoro = Kokoro(str(MODEL), str(VOICES))
available = kokoro.get_voices()
if VOICE not in available:
    sys.exit(f"voice {VOICE} not available: {available}")

def wav_write(path, samples):
    pcm = np.clip(samples, -1.0, 1.0)
    pcm = (pcm * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())

times = []
cursor = LEAD
all_samples = [np.zeros(int(SR * LEAD), dtype=np.float32)]
for i, seg in enumerate(script):
    text = seg.get("tts") or seg["text"]
    wav_path = outdir / f"{seg['id']}.wav"
    if not wav_path.exists():
        samples, sr = kokoro.create(text, voice=VOICE, speed=SPEED, lang="en-us")
        assert sr == SR, f"unexpected sr {sr}"
        wav_write(wav_path, samples)
    else:
        with wave.open(str(wav_path), "rb") as w:
            raw = w.readframes(w.getnframes())
            samples = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32767.0
    dur = len(samples) / SR
    times.append({
        "id": seg["id"],
        "chapter": seg["chapter"],
        "label": seg["text"],
        "start": round(cursor, 3),
        "dur": round(dur, 3),
        "end": round(cursor + dur, 3),
    })
    all_samples.append(samples.astype(np.float32))
    cursor += dur
    if i != len(script) - 1:
        all_samples.append(np.zeros(int(SR * GAP), dtype=np.float32))
        cursor += GAP
    if (i + 1) % 10 == 0 or i == len(script) - 1:
        print(f"[vo] {i+1}/{len(script)} {seg['id']} {dur:.2f}s cursor={cursor:.2f}s")

full = np.concatenate(all_samples)
wav_path = HERE / "out" / "vo_full.wav"
wav_write(wav_path, full)
subprocess.run([
    "ffmpeg", "-y", "-v", "error", "-i", str(wav_path),
    "-ar", "48000", "-ac", "1", "-c:a", "aac", "-b:a", "192k",
    str(HERE / "assets" / "vo.m4a"),
], check=True)

(HERE / "assets" / "segment-times.json").write_text(
    json.dumps(times, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
)
print(f"[vo] wrote assets/vo.m4a ({cursor:.3f}s), assets/segment-times.json ({len(times)} segments)")
