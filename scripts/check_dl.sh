#!/usr/bin/env bash
LATEST=$(ls -t /mnt/c/Users/usuario/Downloads/*.mp4 2>/dev/null | head -n 1)
echo "FILE: $LATEST"
ffprobe -v error -show_entries stream=codec_type,width,height,duration -of default=noprint_wrappers=1 "$LATEST"
mkdir -p /tmp/flow_check
rm -f /tmp/flow_check/*.jpg
ffmpeg -y -i "$LATEST" -vf "fps=0.6,scale=640:-1" /tmp/flow_check/f_%02d.jpg -loglevel error
ls -1 /tmp/flow_check/
