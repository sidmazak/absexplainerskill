#!/usr/bin/env python3
"""Generate VO segments using Phonon TTS (xn-ptts) and concatenate."""
import json
import subprocess
import os
import sys
from pathlib import Path

PTTS_BIN = r"D:\YOUTUBE\xyz explainer\studio\tools\tts\ptts-bin\ptts-0.8.0-x86_64-pc-windows-msvc\ptts.exe"
VOICE_ID = "xO8xQo3BrB8FuI6J"  # Vyrmathrax the Ancient
MODEL = "hf://gradium/phonon-31m-en"
LANG = "en"

SEGMENTS_FILE = r"D:\YOUTUBE\xyz explainer\studio\projects\006-obsolete-taxes\assets\narration-segments.json"
OUTPUT_DIR = r"D:\YOUTUBE\xyz explainer\studio\projects\006-obsolete-taxes\assets\vo_segments"
FINAL_VO = r"D:\YOUTUBE\xyz explainer\studio\projects\006-obsolete-taxes\assets\vo.m4a"

def main():
    with open(SEGMENTS_FILE, 'r', encoding='utf-8') as f:
        segments = json.load(f)
    
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    segment_files = []
    total_chars = 0
    
    for i, text in enumerate(segments):
        total_chars += len(text)
        seg_file = os.path.join(OUTPUT_DIR, f"seg_{i:03d}.wav")
        segment_files.append(seg_file)
        
        print(f"[{i+1}/{len(segments)}] Generating segment {i} ({len(text)} chars)...")
        
        cmd = [
            PTTS_BIN,
            "--lang", LANG,
            "--voice", VOICE_ID,
            "--model", MODEL,
            text,
            "-o", seg_file
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
        if result.returncode != 0:
            print(f"  ERROR: {result.stderr}")
            sys.exit(1)
        
        # Check duration
        probe = subprocess.run([
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", seg_file
        ], capture_output=True, text=True)
        dur = float(probe.stdout.strip())
        print(f"  OK: {dur:.2f}s")
    
    print(f"\nTotal segments: {len(segments)}, Total chars: {total_chars}")
    print("Concatenating...")
    
    # Create concat list
    list_file = os.path.join(OUTPUT_DIR, "concat_list.txt")
    with open(list_file, 'w') as f:
        for sf in segment_files:
            f.write(f"file '{sf}'\n")
    
    # Concatenate with ffmpeg (re-encode to AAC for m4a container)
    result = subprocess.run([
        "ffmpeg", "-y", "-f", "concat", "-safe", "0",
        "-i", list_file,
        "-c:a", "aac", "-b:a", "128k", FINAL_VO
    ], capture_output=True, text=True)
    
    if result.returncode != 0:
        print(f"Concat ERROR: {result.stderr}")
        sys.exit(1)
    
    # Verify final duration
    probe = subprocess.run([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", FINAL_VO
    ], capture_output=True, text=True)
    dur = float(probe.stdout.strip())
    print(f"\nFinal VO: {FINAL_VO} ({dur:.2f}s)")
    print("Done!")

if __name__ == "__main__":
    main()