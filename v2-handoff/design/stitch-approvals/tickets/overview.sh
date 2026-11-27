#!/bin/bash
cd "$(dirname "$0")"
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
for a in "$@"; do p=${a%:*}; t=${a#*:}; S=$(node overview.mjs $p $t)
 "$EDGE" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=$S --virtual-time-budget=9000 --screenshot="$(cygpath -w "$PWD/$p-$t-overview.png")" "file:///$(cygpath -m "$PWD/$p-$t-overview.html")" >/dev/null 2>&1; done
