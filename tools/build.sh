#!/usr/bin/env bash
# Full build from script + story + voice:  bash tools/build.sh videos/<slug>   -> work/final.mp4
set -euo pipefail
V="$1"; W="$V/work"; PY="$(command -v python3 || command -v python)"
node tools/render.mjs "$V" video
"$PY" tools/audio.py "$V"
"$PY" tools/mix.py "$W/voice.flac" "$W/music.wav" "$W/sfx.wav" --out "$W/mix.wav" --music-ratio 0.4  # music 8 dB under the voice (owner found -6 dB slightly loud)
I=$(ffmpeg -hide_banner -nostats -i "$W/mix.wav" -af ebur128 -f null - 2>&1 | awk '/Integrated loudness:/{f=1} f&&/I:/{print $2; exit}')
G=$("$PY" -c "print(round(-14.5 - ($I), 2))")
ffmpeg -v error -y -i "$W/picture.mp4" -i "$W/mix.wav" -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.891:attack=5:release=60:level=false" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -t "$("$PY" -c "import json;print(json.load(open('$W/timing.json'))['frames']/30)")" "$W/final.mp4"
# quality gate: wrong size, black frames or silence fail the build, so a broken video is never published
SIZE=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$W/final.mp4" | tr -d '[:space:]')
[ "${SIZE%,}" = "1080,1920" ] || { echo "QA FAILED: size $SIZE"; exit 1; }
B=$(ffmpeg -hide_banner -nostats -i "$W/final.mp4" -vf blackdetect=d=0.1:pix_th=0.05 -af silencedetect=n=-50dB:d=1.5 -f null - 2>&1 | grep -E "black_start|silence_start" || true)
[ -z "$B" ] || { echo "QA FAILED: $B"; exit 1; }
ls -la "$W/final.mp4"; ffprobe -v error -show_entries format=duration -of csv=p=0 "$W/final.mp4"; echo "QA OK"
