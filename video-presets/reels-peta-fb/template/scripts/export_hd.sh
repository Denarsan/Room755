#!/usr/bin/env bash
# Render + ekspor versi upload HD (Facebook Reels / YouTube Shorts) + sampul.
# Pakai: bash scripts/export_hd.sh NamaFile
set -euo pipefail
NAME="${1:-video}"
mkdir -p out
npx remotion render Bushby out/raw.mp4 --codec=h264 --crf=18
ffmpeg -v error -y -i out/raw.mp4 \
  -vf "unsharp=5:5:0.35:5:5:0,format=yuv420p" \
  -c:v libx264 -preset slow -profile:v high -level 4.1 -crf 16 -maxrate 12M -bufsize 24M \
  -g 60 -keyint_min 60 -sc_threshold 0 -r 30 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 48000 \
  -movflags +faststart "out/${NAME}-HD-upload.mp4"
rm -f out/raw.mp4
npx remotion still CoverFB "out/${NAME}-Sampul-Facebook.png"
npx remotion still CoverYT "out/${NAME}-Sampul-YouTube.png"
echo "Selesai: out/${NAME}-HD-upload.mp4 + sampul"
