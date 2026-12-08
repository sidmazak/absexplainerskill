#!/usr/bin/env python3
"""Supertonic 3 TTS integration for Opuscar Studio.

Default engine for narration: 99M-param on-device ONNX TTS, 31 languages
(Hindi = `hi`), 44.1 kHz output. Model weights download once to the
Hugging Face cache (~400 MB).

Usage (single line):
  python studio/tools/tts/supertonic_tts.py --text "नमस्ते" --out out.wav --lang hi

Batch (project segment file; JSON list of {id, text, tts?}):
  python studio/tools/tts/supertonic_tts.py --segments assets/script.json \
      --out-dir assets/vo-parts --voice M2 --steps 12 --speed 1.0
  -> writes <id>.wav per segment + segment-times.json + vo.wav (joined)

Normalize a script in place (numbers -> words, symbols -> punctuation):
  python studio/tools/tts/supertonic_tts.py --segments assets/script.json --normalize-only --write

Top quality: --steps 12 (the model's maximum), --speed 1.0.

HARD RULE (AGENTS.md LAW 1c): the text sent to TTS is fully verbalised.
No digits, no Latin letters in non-Latin scripts, no symbols beyond
sentence punctuation. 1980 -> "उन्नीस सौ अस्सी", 306 -> "तीन सौ छह",
DSM -> "डीएसएम", em dash/colon -> comma. Non-English is a hard fail.
"""
import argparse
import json
import os
import re
import sys
import time
import wave
from pathlib import Path

# Devanagari on a Windows console: cp1252 would crash the normalizer report.
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

# Keep the ~400 MB of ONNX weights inside the repo's single models/ dir
# (override respected by the SDK on every code path).
REPO_ROOT = Path(__file__).resolve().parents[3]
os.environ.setdefault("SUPERTONIC_CACHE_DIR", str(REPO_ROOT / "models" / "supertonic-3"))

from supertonic import TTS  # noqa: E402

SILENCE = 0.28  # seconds between narration segments


def log(msg):
    print(f"[supertonic] {msg}", flush=True)


# ── TTS text normalisation (LAW 1c) ────────────────────────────────────────
# Supertonic reads digits inconsistently across languages (Hindi "1980" can
# come out as "one nine eight zero"). Every number is spelled in the delivery
# language before synthesis; abbreviations are already written in native
# letters; quotes/dashes/colons are replaced with plain sentence punctuation.

HI_0_99 = [
    "शून्य", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ",
    "दस", "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस",
    "बीस", "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस", "सत्ताईस", "अट्ठाईस", "उनतीस",
    "तीस", "इकतीस", "बत्तीस", "तैंतीस", "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस",
    "चालीस", "इकतालीस", "बयालीस", "तैंतालीस", "चवालीस", "पैंतालीस", "छियालीस", "सैंतालीस", "अड़तालीस", "उनचास",
    "पचास", "इक्यावन", "बावन", "तिरपन", "चौवन", "पचपन", "छप्पन", "सत्तावन", "अट्ठावन", "उनसठ",
    "साठ", "इकसठ", "बासठ", "तिरसठ", "चौंसठ", "पैंसठ", "छियासठ", "सड़सठ", "अड़सठ", "उनहत्तर",
    "सत्तर", "इकहत्तर", "बहत्तर", "तिहत्तर", "चौहत्तर", "पचहत्तर", "छिहत्तर", "सतहत्तर", "अठहत्तर", "उन्यासी",
    "अस्सी", "इक्यासी", "बयासी", "तिरासी", "चौरासी", "पचासी", "छियासी", "सत्तासी", "अट्ठासी", "नवासी",
    "नब्बे", "इक्यानवे", "बानवे", "तिरानवे", "चौरानवे", "पचानवे", "छियानवे", "सत्तानवे", "अट्ठानवे", "निन्यानवे",
]


def hindi_int(n):
    """Hindi cardinal, with the year style Indians actually speak.

    1980 -> उन्नीस सौ अस्सी (not एक हज़ार नौ सौ अस्सी)
    2006 -> दो हज़ार छह
    306  -> तीन सौ छह
    """
    if n < 0:
        return "माइनस " + hindi_int(-n)
    if n < 100:
        return HI_0_99[n]
    if n < 1000:
        h, r = divmod(n, 100)
        return HI_0_99[h] + " सौ" + (" " + HI_0_99[r] if r else "")
    if n < 100000:
        th, r = divmod(n, 1000)
        if th == 1:
            head = "एक हज़ार"
        elif 11 <= th <= 19:
            head = HI_0_99[th] + " हज़ार"   # 14000 -> चौदह हज़ार
        else:
            head = HI_0_99[th] + " हज़ार"
        # 1100-1999: year style (उन्नीस सौ अस्सी), the natural spoken form.
        if 1100 <= n <= 1999:
            hh, rr = divmod(n, 100)
            return HI_0_99[hh] + " सौ" + (" " + HI_0_99[rr] if rr else "")
        return head + (" " + hindi_int(r) if r else "")
    if n < 10000000:
        lakh, r = divmod(n, 100000)
        return hindi_int(lakh) + " लाख" + (" " + hindi_int(r) if r else "")
    crore, r = divmod(n, 10000000)
    return hindi_int(crore) + " करोड़" + (" " + hindi_int(r) if r else "")


# Only these characters may reach the model in a non-English script:
# Devanagari (incl. danda), spaces, comma, full stop, question/exclamation.
_ALLOWED_NON_EN = re.compile(r"^[\u0900-\u097F\s,।.?!]+$")
_ALLOWED_EN = re.compile(r"^[A-Za-z0-9\s,.'’\-?!]+$")
_PUNCT_REPLACEMENTS = {
    "—": ",", "–": ",", ":": ",", ";": ",", "-": " ", "‑": " ",
    "“": "", "”": "", "‘": "", "’": "", '"': "", "'": "",
    "(": "", ")": "", "[": "", "]": "", "{": "", "}": "",
    "/": ",", "\\": ",", "|": ",", "&": " और ", "%": " प्रतिशत",
    "\u00a0": " ",
}


def normalize_for_tts(text, lang):
    """Verbalise numbers and strip symbols that TTS mis-reads (LAW 1c)."""
    t = (text or "").strip()
    for a, b in _PUNCT_REPLACEMENTS.items():
        t = t.replace(a, b)
    t = re.sub(r"\s*,\s*", ", ", t)
    t = re.sub(r",\s*,+", ",", t)
    t = re.sub(r"\s{2,}", " ", t).strip(" ,")

    if lang.startswith("hi"):
        t = re.sub(r"\d+", lambda m: hindi_int(int(m.group(0))), t)
    elif lang.startswith("en"):
        # English is allowed digits for now, but years still read badly:
        # fail loudly rather than silently shipping "one nine eight zero".
        pass
    else:
        if re.search(r"\d", t):
            raise SystemExit(
                f"LAW 1c: digits in a {lang} script cannot be auto-verbalised: {text!r}. "
                "Write the number in words before synthesis."
            )
    return re.sub(r"\s{2,}", " ", t).strip()


def validate_tts_text(text, lang):
    if re.search(r"\d", text):
        raise SystemExit(f"LAW 1c: digit reached TTS in {lang}: {text!r}")
    if not lang.startswith("en"):
        if re.search(r"[A-Za-z]", text):
            raise SystemExit(f"LAW 1c: Latin letters reached {lang} TTS: {text!r}")
        if not _ALLOWED_NON_EN.match(text):
            bad = sorted({c for c in text if not _ALLOWED_NON_EN.match(c)})
            raise SystemExit(f"LAW 1c: symbols {bad!r} reached {lang} TTS: {text!r}")


def read_wav(path):
    with wave.open(path, "rb") as w:
        return w.getnchannels(), w.getsampwidth(), w.getframerate(), w.readframes(w.getnframes())


def write_silence(f, rate, seconds):
    f.writeframes(b"\x00\x00" * int(rate * seconds))


def synth_one(tts, style, text, lang, steps, speed, out_path):
    wav, _duration = tts.synthesize(
        text,
        voice_style=style,
        total_steps=steps,
        speed=speed,
        lang=lang,
        silence_duration=0.0,
    )
    tts.save_audio(wav, out_path)
    with wave.open(out_path, "rb") as w:
        return w.getnframes() / w.getframerate()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--text", help="single line to synthesize")
    ap.add_argument("--segments", help="JSON list of {id,text,tts?} to synthesize in order")
    ap.add_argument("--out", help="output wav for --text")
    ap.add_argument("--out-dir", help="output dir for --segments")
    ap.add_argument("--voice", default="M2", help="built-in voice M1-M5 / F1-F5")
    ap.add_argument("--lang", default="hi")
    ap.add_argument("--steps", type=int, default=12, help="denoising steps (5-12; 12 = top quality)")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--jobs", type=int, default=1, help="reserved (ONNX session is serialized)")
    ap.add_argument("--normalize-only", action="store_true",
                    help="rewrite the segment file's tts text (numbers->words) and exit")
    ap.add_argument("--write", action="store_true",
                    help="with --normalize-only: write the normalized tts fields back to --segments")
    args = ap.parse_args()

    if args.normalize_only:
        if not args.segments:
            ap.error("--normalize-only needs --segments")
        segs = json.load(open(args.segments, encoding="utf-8"))
        changed = 0
        for seg in segs:
            raw = (seg.get("tts") or seg.get("text") or "").strip()
            norm = normalize_for_tts(raw, args.lang)
            validate_tts_text(norm, args.lang)
            if norm != raw:
                changed += 1
                log(f"{seg.get('id', '?')} normalized")
            seg["tts"] = norm
        log(f"normalized {changed}/{len(segs)} segment(s)")
        print("\n".join(s["tts"] for s in segs))
        if args.write:
            json.dump(segs, open(args.segments, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
            log(f"wrote normalized tts back to {args.segments}")
        return

    t0 = time.time()
    tts = TTS(auto_download=True)
    style = tts.get_voice_style(voice_name=args.voice)
    log(f"voice={args.voice} lang={args.lang} steps={args.steps} speed={args.speed}")

    if args.text:
        text = normalize_for_tts(args.text, args.lang)
        validate_tts_text(text, args.lang)
        if text != args.text.strip():
            log(f"normalized: {text}")
        out = args.out or "supertonic.wav"
        d = synth_one(tts, style, text, args.lang, args.steps, args.speed, out)
        log(f"wrote {out} ({d:.2f}s) in {time.time() - t0:.1f}s")
        return

    if not args.segments or not args.out_dir:
        ap.error("need --text/--out or --segments/--out-dir")

    os.makedirs(args.out_dir, exist_ok=True)
    segs = json.load(open(args.segments, encoding="utf-8"))
    # LAW 1c gate: every segment is verbalised and validated BEFORE synthesis.
    for seg in segs:
        raw = (seg.get("tts") or seg.get("text") or "").strip()
        seg["_tts"] = normalize_for_tts(raw, args.lang)
        validate_tts_text(seg["_tts"], args.lang)
    json.dump([{k: v for k, v in s.items() if k != "_tts"} | {"tts": s["_tts"]} for s in segs],
              open(os.path.join(args.out_dir, "script.normalized.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=2)
    times = []
    joined = os.path.join(args.out_dir, "vo.wav")
    out_w = wave.open(joined, "wb")
    out_w.setnchannels(1)
    out_w.setsampwidth(2)
    out_w.setframerate(44100)
    first = True
    cursor = 0.0
    for i, seg in enumerate(segs):
        text = seg["_tts"]
        if not text:
            continue
        part = os.path.join(args.out_dir, f"{seg['id']}.wav")
        if os.path.exists(part) and os.path.getsize(part) > 44:
            with wave.open(part, "rb") as w:
                d = w.getnframes() / w.getframerate()
        else:
            d = synth_one(tts, style, text, args.lang, args.steps, args.speed, part)
        nch, sw, rate, frames = read_wav(part)
        if rate != 44100 or nch != 1 or sw != 2:
            raise SystemExit(f"{part}: expected 44.1k mono 16-bit, got {rate}Hz {nch}ch {sw*8}bit")
        if not first:
            write_silence(out_w, 44100, SILENCE)
            cursor += SILENCE
        out_w.writeframes(frames)
        times.append({"id": seg["id"], "start": round(cursor, 3), "end": round(cursor + d, 3), "text": text})
        cursor += d
        first = False
        log(f"{i + 1}/{len(segs)} {seg['id']} {d:.2f}s (total {cursor:.2f}s)")
    out_w.close()
    json.dump(times, open(os.path.join(args.out_dir, "segment-times.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    log(f"wrote {joined} ({cursor:.2f}s) + segment-times.json in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    main()
