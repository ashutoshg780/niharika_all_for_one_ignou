#!/bin/bash
# Renders only the approval screens (23+ mobile, 16-21 web). Usage: bash shoot-new.sh light|dark
cd "$(dirname "$0")"
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
THEME=${1:-light}
for p in android ios web; do
  if [ "$p" = web ]; then SIZE=1280,1000; PAT="1[6-9]-*.html 2[0-9]-*.html"; else SIZE=390,844; PAT="2[3-9]-*.html 3[0-9]-*.html"; fi
  for pat in $PAT; do for f in $p/$THEME/$pat; do
    [ -f "$f" ] || continue
    n=$(basename "$f" .html)
    "$EDGE" --headless=new --disable-gpu --hide-scrollbars --window-size=$SIZE --virtual-time-budget=9000 --screenshot="$(cygpath -w "$PWD/shots/$p-$THEME-$n.png")" "file:///$(cygpath -m "$PWD/$f")" >/dev/null 2>&1
  done; done
done
echo done > shots/.new-$THEME
