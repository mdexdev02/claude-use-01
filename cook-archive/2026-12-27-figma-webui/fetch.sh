#!/bin/bash
# usage: fetch.sh <outdir> <uuid1> ... <uuid9>  -> outdir/S01.png..S09.png
out=$1; shift; mkdir -p "$out"; i=1
for u in "$@"; do curl -sf -L -o "$out/S0$i.png" "https://www.figma.com/api/mcp/asset/$u.png" || echo "fail S0$i"; i=$((i+1)); done
