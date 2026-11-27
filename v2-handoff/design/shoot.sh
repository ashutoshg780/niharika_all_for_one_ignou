#!/bin/bash
# Renders every mockup to PNG with Edge headless. Usage: bash shoot.sh [light|dark]
cd "$(dirname "$0")"
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
THEME=${1:-light}
mkdir -p shots
for p in android ios web; do
  if [ "$p" = web ]; then SIZE=1280,1000; else SIZE=390,844; fi
  for f in $p/$THEME/*.html; do
    n=$(basename "$f" .html)
    "$EDGE" --headless=new --disable-gpu --hide-scrollbars --window-size=$SIZE --virtual-time-budget=9000 --screenshot="$(cygpath -w "$PWD/shots/$p-$THEME-$n.png")" "file:///$(cygpath -m "$PWD/$f")" >/dev/null 2>&1
  done
done
echo done > shots/.done-$THEME
