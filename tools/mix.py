#!/usr/bin/env python3
"""Level-locked mix: music bed at 50 % of the voice, SFX at <= 50 % with capped peaks. The voice is never edited.

  python3 mix.py voice.mp3 work/music.wav work/sfx.wav [--out work/mix.wav]

Loudness = gated RMS (400 ms blocks, 75 % overlap, -70 dBFS absolute gate, then a relative gate 10 dB under the
mean of the surviving blocks), so speech pauses and silent stretches don't count.
  music gain: gated RMS(music) = 0.5 x gated RMS(voice)         -> -6.0 dB vs voice
  sfx gain:   gated RMS(sfx)  <= 0.5 x gated RMS(voice), and every sfx peak <= 0.7 x the voice peak (a smooth
              look-ahead peak limiter on the SFX stem only, so no hit pokes out over the narration)
No ducking or compression: one static gain per stem. finish.sh later applies ONE linear gain to the whole mix plus a
-1 dBFS peak limiter, which keeps these ratios.
Writes a 48 kHz stereo float WAV and prints the measured levels.
"""
import argparse, struct, subprocess
import numpy as np

SR = 48000


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)


def gated_rms(x, rel_db=-10.0):
    m = x.mean(axis=1) if x.ndim == 2 else x
    n, hop = int(0.4 * SR), int(0.1 * SR)
    if len(m) < n:
        return float(np.sqrt(np.mean(m ** 2) + 1e-20))
    e = np.array([np.mean(m[i:i + n] ** 2) for i in range(0, len(m) - n + 1, hop)])
    e = e[e > 10 ** (-70 / 10)]
    if len(e) == 0:
        return 1e-10
    e = e[e > e.mean() * 10 ** (rel_db / 10)]
    return float(np.sqrt(e.mean()))


def db(x):
    return 20 * np.log10(max(x, 1e-12))


def peak_limit(x, ceiling, look=0.005, release=0.08):
    """smooth look-ahead limiter: per-sample gain <= ceiling / |x|, min-filtered over the look-ahead, released slowly"""
    a = np.abs(x).max(axis=1)
    g = np.minimum(1.0, ceiling / np.maximum(a, 1e-12))
    L = max(1, int(look * SR))
    # look-ahead: minimum over the next L samples (sliding min via a strided trick on padded data)
    gp = np.concatenate([g, np.ones(L)])
    from numpy.lib.stride_tricks import sliding_window_view
    gm = sliding_window_view(gp, L).min(axis=1)[: len(g)]
    # release smoothing (one-pole toward 1, instant attack)
    r = np.exp(-1 / (release * SR))
    out = np.empty_like(gm); cur = 1.0
    for i in range(len(gm)):  # fast enough for short films (~1 s per minute of audio)
        cur = gm[i] if gm[i] < cur else gm[i] + (cur - gm[i]) * r
        out[i] = cur
    return x * out[:, None]


def fit(x, n):
    return x[:n] if len(x) >= n else np.concatenate([x, np.zeros((n - len(x), 2))])


def write_wav(path, x):
    x = np.asarray(x, dtype=np.float32); data = x.tobytes()
    with open(path, "wb") as fh:
        fh.write(b"RIFF" + struct.pack("<I", 36 + len(data)) + b"WAVE")
        fh.write(b"fmt " + struct.pack("<IHHIIHH", 16, 3, 2, SR, SR * 8, 8, 32))
        fh.write(b"data" + struct.pack("<I", len(data)) + data)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("voice"); ap.add_argument("music"); ap.add_argument("sfx")
    ap.add_argument("--out", default="work/mix.wav")
    ap.add_argument("--music-ratio", type=float, default=0.5); ap.add_argument("--sfx-ratio", type=float, default=0.5)
    ap.add_argument("--sfx-peak", type=float, default=0.7)
    a = ap.parse_args()
    v = load(a.voice); n = len(v)
    m = fit(load(a.music), n); s = fit(load(a.sfx), n)
    rv, pv = gated_rms(v), np.abs(v).max()
    gm = a.music_ratio * rv / max(gated_rms(m), 1e-12)
    m = m * gm
    if np.abs(s).max() > 0:
        s = s * (a.sfx_ratio * rv / max(gated_rms(s, rel_db=-20), 1e-12))
        s = peak_limit(s, a.sfx_peak * pv)
        rs = gated_rms(s, rel_db=-20)
        if rs > a.sfx_ratio * rv:  # never above 50 %
            s *= a.sfx_ratio * rv / rs
    mix = v + m + s
    write_wav(a.out, mix)
    rm, rs = gated_rms(m), gated_rms(s, rel_db=-20) if np.abs(s).max() > 0 else 1e-12
    print(f"voice  gated RMS {db(rv):6.1f} dBFS   peak {db(pv):6.1f} dBFS   (unchanged)")
    print(f"music  gated RMS {db(rm):6.1f} dBFS   = {db(rm / rv):+5.1f} dB vs voice   (target {db(a.music_ratio):+.1f})")
    print(f"sfx    gated RMS {db(rs):6.1f} dBFS   = {db(rs / rv):+5.1f} dB vs voice   (target <= -6.0)   peak {db(np.abs(s).max() / pv):+5.1f} dB vs voice peak (cap {db(a.sfx_peak):+.1f})")
    print(f"mix    peak {db(np.abs(mix).max()):6.1f} dBFS  ->  {a.out}  ({n / SR:.3f} s)")


if __name__ == "__main__":
    main()
