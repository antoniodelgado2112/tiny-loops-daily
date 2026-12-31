#!/usr/bin/env python3
"""Narration + exact word timings.   python3 tools/voice.py videos/<slug> [--rate +14%]
Reads script.txt (one line = one scene), speaks it with a free Microsoft neural voice (meta.json "lang": "pt" by default, or "en") and writes
work/voice.flac and work/timing.json {lang, duration, frames, lines: [{text, words: [{w, t0, t1}]}]}."""
import argparse, asyncio, json, os, re, subprocess, sys, unicodedata
import edge_tts
import numpy as np

MAX_PAUSE = 0.42  # seconds: the service leaves ~0.8 s between sentences, too slow for a Short
SR = 48000
VOICES = {"pt": ("pt-BR-AntonioNeural", "+14%"), "en": ("en-US-AndrewNeural", "+10%")}  # voice, speed


def letters(s):
    return re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFKD", s.lower()))


async def speak(text, out, voice, rate):
    bounds = []
    with open(out, "wb") as f:
        async for c in edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary").stream():
            if c["type"] == "audio":
                f.write(c["data"])
            elif c["type"] == "WordBoundary":
                bounds.append((c["text"], c["offset"] / 1e7, (c["offset"] + c["duration"]) / 1e7))
    return bounds


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("video"); ap.add_argument("--rate", default=None); a = ap.parse_args()
    meta = os.path.join(a.video, "meta.json")
    lang = json.load(open(meta, encoding="utf-8-sig")).get("lang", "pt") if os.path.exists(meta) else "pt"
    if lang not in VOICES:
        sys.exit(f'meta.json: unknown "lang" {lang!r}, use one of {sorted(VOICES)}')
    voice, rate = VOICES[lang]; rate = a.rate or rate
    lines = [l.strip() for l in open(os.path.join(a.video, "script.txt"), encoding="utf-8-sig") if l.strip()]
    bad = [l for l in lines if re.search(r"\d", l)]
    if bad:
        sys.exit("Write numbers as words in script.txt (the voice and the captions need it): " + " | ".join(bad))
    work = os.path.join(a.video, "work"); os.makedirs(work, exist_ok=True); mp3 = os.path.join(work, "voice.mp3")
    for attempt in range(4):
        try:
            bounds = asyncio.run(speak(" ".join(lines), mp3, voice, rate))
            if bounds:
                break
        except Exception as e:
            if attempt == 3:
                raise
            print("voice service error, retrying:", e)
    # align by letters: robust to punctuation and to tokens the service joins or splits
    stream = []
    for w, t0, t1 in bounds:
        n = len(letters(w)) or 1
        stream += [(t0 + (t1 - t0) * k / n, t0 + (t1 - t0) * (k + 1) / n) for k in range(len(letters(w)))]
    want = sum(len(letters(l)) for l in lines)
    if want != len(stream):
        sys.exit(f"voice/script mismatch ({len(stream)} spoken letters vs {want} written): remove symbols or abbreviations from script.txt")
    pos, out = 0, []
    for l in lines:
        ws = []
        for w in l.split():
            n = len(letters(w))
            if n == 0:  # stray dash: attach it to the previous word
                if ws:
                    ws[-1]["w"] += " " + w
                continue
            ws.append({"w": w, "t0": round(stream[pos][0], 3), "t1": round(stream[pos + n - 1][1], 3)}); pos += n
        out.append({"text": l, "words": ws})
    # shorten long pauses (cut from the middle of the silence) and shift the timings with them
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", mp3, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32); words = [w for l in out for w in l["words"]]; parts, cur, cut, fade = [], 0.0, 0.0, int(0.01 * SR)
    ramp = np.linspace(0, 1, fade, dtype=np.float32)
    def keep(t0, t1):
        seg = x[int(t0 * SR):int(t1 * SR)].copy()
        if len(seg) > 2 * fade:
            seg[:fade] *= ramp; seg[-fade:] *= ramp[::-1]
        parts.append(seg)
    lead = max(0.0, words[0]["t0"] - 0.05)  # the first word starts at once: no dead air in the hook
    cur = cut = lead; prev = 0.0
    for w in words:
        t0, t1 = w["t0"], w["t1"]; gap = t0 - prev
        if prev and gap > MAX_PAUSE:
            keep(cur, prev + MAX_PAUSE * 0.6); cur = t0 - MAX_PAUSE * 0.4; cut += gap - MAX_PAUSE
        w["t0"], w["t1"] = round(t0 - cut, 3), round(t1 - cut, 3); prev = t1
    keep(cur, min(len(x) / SR, prev + 0.5)); y = np.concatenate(parts); dur = len(y) / SR
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", os.path.join(work, "voice.flac")], input=y.tobytes(), check=True); os.remove(mp3)
    json.dump({"lang": lang, "duration": dur, "fps": 30, "frames": round(dur * 30), "lines": out}, open(os.path.join(work, "timing.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{dur:.1f} s, {sum(len(l['words']) for l in out)} words, {len(out)} scenes, {voice}")
    for i, l in enumerate(out, 1):
        print(f"  {i:2d}  {l['words'][0]['t0']:5.1f}s  {l['text']}")
    if not 29 <= dur <= 37:
        print(f"WARNING: aim for 30-35 s ({'lengthen' if dur < 29 else 'shorten'} the script)")


main()
