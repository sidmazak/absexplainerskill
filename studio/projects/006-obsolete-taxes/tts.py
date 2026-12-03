#!/usr/bin/env python3
"""Synthesize the episode VO segment-by-segment with local Kokoro, then join.

Writes:
  assets/vo.wav, assets/vo.m4a        full narration (48 kHz mono m4a)
  assets/segment-times.json           [{id,label,start,dur,end}] in seconds

Running per segment gives exact chapter anchors without an ASR round-trip for
the boundaries (Whisper still supplies word-level timings inside segments).
"""
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from kokoro_onnx import Kokoro

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SEGMENTS = HERE / "assets" / "narration-segments.json"
VOICE = "am_adam"
SPEED = 1.0
GAP = 0.42  # seconds of room tone between chapters
SR = 24000

model = ROOT / "models" / "kokoro" / "kokoro-v1.0.onnx"
voices = ROOT / "models" / "kokoro" / "voices-v1.0.bin"
if not model.exists() or not voices.exists():
    sys.exit(f"missing Kokoro weights under {model.parent}")

segs = json.loads(SEGMENTS.read_text(encoding="utf-8"))
kokoro = Kokoro(str(model), str(voices))
print(f"loaded Kokoro; {len(segs)} segments; voice={VOICE} speed={SPEED}")

chunks = []
times = []
cursor = 0.0
gap = np.zeros(int(GAP * SR), dtype=np.float32)
for i, seg in enumerate(segs):
    samples, sr = kokoro.create(seg["text"], voice=VOICE, speed=SPEED, lang="en-us")
    assert sr == SR, f"unexpected sample rate {sr}"
    samples = samples.astype(np.float32)
    if i:
        chunks.append(gap)
        cursor += GAP
    start = cursor
    chunks.append(samples)
    cursor += len(samples) / SR
    times.append({"id": seg["id"], "label": seg["label"], "start": round(start, 3), "dur": round(len(samples) / SR, 3), "end": round(cursor, 3)})
    print(f"  {seg['id']:<4} {seg['label']:<26} {len(samples)/SR:7.2f}s  (start {start:7.2f})")

audio = np.concatenate(chunks)
audio = np.clip(audio, -1.0, 1.0)
pcm = (audio * 32767.0).astype(np.int16)

wav_path = HERE / "assets" / "vo.wav"
with wave.open(str(wav_path), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())

m4a_path = HERE / "assets" / "vo.m4a"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(wav_path), "-ar", "48000", "-ac", "1", "-c:a", "aac", "-b:a", "192k", str(m4a_path)], check=True)

(HERE / "assets" / "segment-times.json").write_text(json.dumps(times, indent=2), encoding="utf-8")
total = cursor
print(f"\nwrote {wav_path.name} + {m4a_path.name}: {total/60:.2f} min ({total:.2f}s)")
