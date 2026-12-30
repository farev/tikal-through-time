#!/bin/sh
set -eu
ffmpeg -hide_banner -loglevel error -n -framerate 24 -i 'captures/tour/%04d.jpg' \
  -stream_loop 1 -i public/forest.mp3 -i public/plaza.mp3 \
  -filter_complex "[1:a]atrim=duration=40,volume=1.8,afade=t=in:d=1,afade=t=out:st=38:d=2[forest];[2:a]atrim=duration=21,afade=t=in:d=8,afade=t=out:st=16:d=5,volume=0.59,adelay=6100:all=1[crowd];[forest][crowd]amix=inputs=2:normalize=0:duration=first[mix]" \
  -map 0:v -map '[mix]' -vf "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,fade=in:d=0.4,fade=out:st=39.2:d=0.8" \
  -colorspace bt709 -color_trc bt709 -color_primaries bt709 -c:v libx264 -preset fast -crf 20 -maxrate 16M -bufsize 24M -c:a aac -b:a 192k -movflags +faststart -t 40 "${1:-captures/tikal.mp4}"
