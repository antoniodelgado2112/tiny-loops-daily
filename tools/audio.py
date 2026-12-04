#!/usr/bin/env python3
"""Music + SFX stems, synthesized from scratch.   python3 tools/audio.py videos/<slug>
Cues and music settings come from work/cues.json (written by render.mjs from story.js: sfx, music). mix.py sets the levels."""
import json, os, struct, sys
import numpy as np

SR = 48000
FPS = 30
rng = np.random.default_rng(7)
WATER_AMBIENCE = False
MUSIC = {"bpm": 112, "key": 48, "start": 0}
CUES = []

# =====================================================================================================
# synths (keep)
# =====================================================================================================
def t_(dur):
    return np.arange(int(dur * SR)) / SR


def env(n, a=0.005, d=0.2, curve=4.0):
    """attack then exponential-ish decay over n samples"""
    t = np.arange(n) / SR
    e = np.minimum(1.0, t / max(a, 1e-4)) * np.exp(-curve * np.maximum(0, t - a) / max(d, 1e-4))
    return e


def fft_filter(x, lo=0.0, hi=None, order=2):
    """static band filter in the frequency domain, Butterworth-like magnitude (order 2 = 12 dB/oct)"""
    n = len(x)
    if n == 0:
        return x
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, 1 / SR) + 1e-3
    g = np.ones_like(f)
    if lo > 0:
        g *= 1 / np.sqrt(1 + (lo / f) ** (2 * order))
    if hi:
        g *= 1 / np.sqrt(1 + (f / hi) ** (2 * order))
    return np.fft.irfft(X * g, n)


def sweep(x, f0, f1, q=1.5, chunk=2048):
    """band-pass whose centre glides f0 -> f1 (overlap-add STFT)"""
    n, hop = len(x), chunk // 2
    out = np.zeros(n + chunk)
    win = np.hanning(chunk)
    xp = np.concatenate([x, np.zeros(chunk)])
    for i in range(0, n, hop):
        fc = f0 * (f1 / f0) ** (i / max(1, n))
        seg = xp[i:i + chunk] * win
        S = np.fft.rfft(seg)
        f = np.fft.rfftfreq(chunk, 1 / SR) + 1e-3
        g = np.exp(-0.5 * (np.log(f / fc) * q * 2) ** 2)
        out[i:i + chunk] += np.fft.irfft(S * g, chunk)
    return out[:n]


def noise(dur):
    return rng.standard_normal(int(dur * SR))


def brown(dur):
    b = np.cumsum(noise(dur)); b -= np.linspace(b[0], b[-1], len(b)); return b / (np.abs(b).max() + 1e-9)


def norm(x, peak=1.0):
    m = np.abs(x).max() if len(x) else 0
    return x * (peak / m) if m > 0 else x


def whoosh(dur=0.6, up=False):
    x = sweep(noise(dur), 300 if up else 2500, 2500 if up else 300, q=1.2)
    t = np.linspace(0, 1, len(x))
    return norm(x * np.sin(np.pi * t) ** 1.5, 0.8)


def thunk(pitch=1.0):
    t = t_(0.45)
    f = 95 * pitch * (1 + 1.5 * np.exp(-t * 40))
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 0.12)
    click = fft_filter(noise(0.45), 800, 5000) * env(len(t), 0.0005, 0.01) * 0.5
    return norm(body + click, 0.9)


def rumble(dur=1.5):
    x = fft_filter(brown(dur), 20, 160)
    t = np.linspace(0, 1, len(x))
    return norm(x * np.minimum(1, t * 8) * (1 - t) ** 0.7, 0.8)


def crash(dur=1.2):
    t = t_(dur)
    x = fft_filter(noise(dur), 200, 7000) * env(len(t), 0.002, 0.35)
    for k in range(4):
        o = int(SR * 0.06 * k * (1 + rng.random()))
        h = thunk(0.6 + 0.4 * rng.random()); h = h[: max(0, len(x) - o)]
        x[o:o + len(h)] += 0.6 * h
    return norm(x + 0.6 * np.pad(rumble(dur), (0, 0))[: len(x)], 0.95)


def scrape(dur=0.6):
    t = t_(dur)
    x = sweep(noise(dur), 1800, 3500, q=4)
    for fr in (1310, 2290, 3170):
        x += 0.3 * np.sin(2 * np.pi * fr * t + 3 * np.sin(2 * np.pi * 7 * t)) * (0.5 + 0.5 * np.sin(2 * np.pi * 13 * t))
    return norm(x * np.sin(np.pi * np.linspace(0, 1, len(t))) ** 0.6, 0.6)


def ting(pitch=1.0):
    t = t_(1.6)
    parts = [(1.0, 1.0), (2.76, 0.5), (5.4, 0.25), (8.93, 0.12)]
    x = sum(a * np.sin(2 * np.pi * 1320 * pitch * r * t) * np.exp(-t * (3 + 2 * r)) for r, a in parts)
    return norm(x, 0.6)


def sting():
    t = t_(2.2)
    low = np.sin(2 * np.pi * 48 * t) * env(len(t), 0.004, 0.8, 3)
    stab = sum(np.sign(np.sin(2 * np.pi * f * t)) * 0.2 for f in (155.6, 164.8, 233.1)) * env(len(t), 0.01, 0.35, 5)
    return norm(low + fft_filter(stab, 80, 1800) + 0.4 * rumble(2.2), 1.0)


def creak(dur=0.5):
    t = t_(dur)
    f = 110 + 40 * np.sin(2 * np.pi * 3 * t) + 25 * rng.standard_normal(len(t)).cumsum() / SR * 30
    saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    x = sweep(saw, 700, 1200, q=3)
    return norm(x * np.sin(np.pi * np.linspace(0, 1, len(t))), 0.5)


def snap():
    t = t_(0.25)
    return norm(fft_filter(noise(0.25), 1500, 9000) * env(len(t), 0.0003, 0.02) + 0.5 * thunk(1.8)[: len(t)], 0.9)


def splash(dur=1.0):
    t = t_(dur)
    x = fft_filter(noise(dur), 300, 6000) * env(len(t), 0.005, 0.35, 3)
    for k in range(10):
        o = int(SR * (0.1 + 0.8 * rng.random()) * dur); bt = t_(0.06)
        b = np.sin(2 * np.pi * (600 + 900 * rng.random()) * bt * (1 + 3 * bt)) * env(len(bt), 0.002, 0.03)
        x[o:o + len(b)] += 0.25 * b[: len(x) - o]
    return norm(x, 0.8)


def snore(dur=2.0):
    t = t_(dur)
    breath = np.sin(np.pi * (t % 1.0)) ** 2
    x = fft_filter(noise(dur), 60, 500) * breath + 0.4 * np.sin(2 * np.pi * 70 * t) * breath * (np.sin(2 * np.pi * 31 * t) > 0)
    return norm(x, 0.5)


def leaves(dur=1.2):
    t = t_(dur)
    x = fft_filter(noise(dur), 2500, 9000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 2.3 * t))) * np.sin(np.pi * np.linspace(0, 1, len(t)))
    return norm(x, 0.35)


def water(dur):
    t = t_(dur)
    x = fft_filter(noise(dur), 200, 2500) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * t))
    return norm(x, 0.25)


def brush(dur=2.0):
    t = t_(dur)
    strokes = np.clip(np.sin(2 * np.pi * 2.15 * t), 0, None) ** 2
    return norm(fft_filter(noise(dur), 1200, 6000) * strokes, 0.35)


def dust():
    t = t_(0.6)
    return norm(fft_filter(noise(0.6), 150, 1500) * env(len(t), 0.01, 0.18), 0.5)


def laugh_hits(n=4):
    out = np.zeros(int(SR * 0.22 * n + SR * 0.2))
    for k in range(n):
        t = t_(0.14); f = 300 - 60 * k / n
        v = np.sign(np.sin(2 * np.pi * f * t * (1 - 0.3 * t))) * env(len(t), 0.005, 0.07)
        v = fft_filter(v, 200, 2500)
        o = int(SR * 0.21 * k); out[o:o + len(v)] += v
    return norm(out, 0.4)


SYNTHS = {"whoosh": whoosh, "thunk": thunk, "rumble": rumble, "crash": crash, "scrape": scrape, "ting": ting, "sting": sting,
          "creak": creak, "snap": snap, "splash": splash, "snore": snore, "leaves": leaves, "brush": brush, "dust": dust, "laugh_hits": laugh_hits}


# ---------- music ----------
def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def kick():
    t = t_(0.35); f = 55 * (1 + 2.5 * np.exp(-t * 35))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 0.12)


def snare():
    t = t_(0.25)
    return fft_filter(noise(0.25), 900, 8000) * env(len(t), 0.001, 0.06) * 0.6 + np.sin(2 * np.pi * 190 * t) * env(len(t), 0.001, 0.03) * 0.4


def pluck(freq, dur):
    """Karplus-Strong plucked bass"""
    n = int(dur * SR); p = max(2, int(SR / freq))
    buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return fft_filter(out, 30, 1200)


def brass(freqs, dur):
    t = t_(dur)
    x = sum(sum((2 * ((f * d * t) % 1) - 1) for d in (0.997, 1.003)) for f in freqs)
    a = np.minimum(1, t / 0.06) * np.minimum(1, (dur - t) / 0.08)
    return fft_filter(x * a, 80, 2200) * 0.12


def drone(dur, root):
    t = t_(dur)
    f = midi(root - 12)
    x = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * fft_filter(2 * ((f * t) % 1) - 1, 40, 300)
    return x * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t)) * np.minimum(1, t / 0.6)


def make_music(total_s):
    m = MUSIC
    out = np.zeros(int(total_s * SR) + SR)
    beat = 60 / m["bpm"]
    start, stop = m["start"] / FPS, min(total_s, m["stop"] / FPS)
    prog = [0, 7, 9, 5]  # I V vi IV (semitones over the root)
    chords = {0: [0, 4, 7], 7: [7, 11, 14], 9: [9, 12, 16], 5: [5, 9, 12]}
    bar = 0
    t = start
    k, s = kick(), snare()
    while t < stop:
        root = m["key"] + prog[bar % 4]
        for b in range(4):
            tb = t + b * beat
            if tb >= stop:
                break
            i = int(tb * SR)
            hit = k if b in (0, 2) else s
            out[i:i + len(hit)] += hit[: len(out) - i] * (0.9 if b in (0, 2) else 0.55)
            bp = pluck(midi(root - 12 + (0 if b % 2 == 0 else 7)), beat * 0.95)
            out[i:i + len(bp)] += 0.55 * bp[: len(out) - i]
        pad = brass([midi(m["key"] + 12 + c) for c in chords[prog[bar % 4]]], min(4 * beat, stop - t))
        i = int(t * SR); out[i:i + len(pad)] += pad[: len(out) - i]
        t += 4 * beat; bar += 1
    # stop cleanly at the twist (20 ms fade), then the drone
    i = int(stop * SR); out[i:] *= 0; f = int(0.02 * SR); out[max(0, i - f):i] *= np.linspace(1, 0, min(f, i))
    if m.get("drone_from") is not None:
        d0 = m["drone_from"] / FPS
        if d0 < total_s:
            d = drone(total_s - d0 + 0.5, m["key"]); j = int(d0 * SR); out[j:j + len(d)] += 0.6 * d[: len(out) - j]
    for a, b in m.get("flash_dip", []):
        i, j = int(a / FPS * SR), int(b / FPS * SR); out[i:j] *= np.linspace(0.3, 1, j - i)
    fi, fo = int(0.15 * SR), int(0.4 * SR)
    out[:fi] *= np.linspace(0, 1, fi)
    end = int(total_s * SR); out = out[:end]; out[-fo:] *= np.linspace(1, 0, fo)
    return out


def make_sfx(total_s):
    out = np.zeros(int(total_s * SR) + 3 * SR)
    for f, name, kw in CUES:
        x = SYNTHS[name](**kw)
        i = int(f / FPS * SR)
        out[i:i + len(x)] += x[: len(out) - i]
    if WATER_AMBIENCE:
        out[: int(total_s * SR)] += water(total_s)
    out = out[: int(total_s * SR)]
    fo = int(0.3 * SR); out[-fo:] *= np.linspace(1, 0, fo)
    return out


def write_wav(path, mono_or_stereo):
    x = np.asarray(mono_or_stereo, dtype=np.float32)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    data = x.tobytes()
    with open(path, "wb") as fh:
        fh.write(b"RIFF" + struct.pack("<I", 36 + len(data)) + b"WAVE")
        fh.write(b"fmt " + struct.pack("<IHHIIHH", 16, 3, x.shape[1], SR, SR * 4 * x.shape[1], 4 * x.shape[1], 32))
        fh.write(b"data" + struct.pack("<I", len(data)) + data)


def main():
    work = os.path.join(sys.argv[1], "work")
    info = json.load(open(os.path.join(work, "cues.json"), encoding="utf-8"))
    MUSIC.update(info["music"]); MUSIC["drone_from"] = MUSIC["stop"]
    for f, name in info["cues"]:
        if name not in SYNTHS:
            sys.exit(f"unknown sfx '{name}'. Available: {', '.join(SYNTHS)}")
        CUES.append((f, name, {}))
    total = info["total"] / FPS
    mus = make_music(total); d = int(0.012 * SR); right = np.concatenate([np.zeros(d), mus[:-d]])
    write_wav(os.path.join(work, "music.wav"), np.stack([mus, 0.8 * mus + 0.2 * right], axis=1))
    write_wav(os.path.join(work, "sfx.wav"), make_sfx(total))
    print(f"music + {len(CUES)} sound effects ({total:.1f} s)")


main()
