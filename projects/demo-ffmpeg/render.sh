#!/usr/bin/env bash
set -euo pipefail

OUT_FILE="${1:?Output MP4 path is required}"
mkdir -p "$(dirname "$OUT_FILE")"

FONT_PATH=""
for candidate in \
  "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf" \
  "/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf" \
  "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"; do
  if [ -f "$candidate" ]; then
    FONT_PATH="$candidate"
    break
  fi
done

if [ -n "$FONT_PATH" ]; then
  VF="drawtext=fontfile=${FONT_PATH}:text='Antigravity FFmpeg Render':fontcolor=white:fontsize=56:x=(w-text_w)/2:y=(h-text_h)/2"
else
  VF="drawtext=text='Antigravity FFmpeg Render':fontcolor=white:fontsize=56:x=(w-text_w)/2:y=(h-text_h)/2"
fi

ffmpeg -y \
  -f lavfi -i "color=c=#0b1220:s=1080x1920:r=30:d=4" \
  -f lavfi -i "sine=frequency=440:sample_rate=44100:duration=4" \
  -vf "$VF" \
  -af "volume=0.08,afade=t=in:st=0:d=0.4,afade=t=out:st=3.5:d=0.5" \
  -c:v libx264 -pix_fmt yuv420p -preset medium -crf 20 \
  -c:a aac -b:a 128k \
  -movflags +faststart \
  "$OUT_FILE"
