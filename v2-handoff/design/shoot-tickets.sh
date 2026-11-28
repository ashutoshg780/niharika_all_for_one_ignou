#!/bin/bash
# Renders only the ticket-lifecycle screens (mobile 50-65, web 30-34) to stitch-approvals/tickets/<platform>/<theme>/<id>.png
# Usage: bash shoot-tickets.sh [platform theme]   (no args = everything, 4 parallel)
cd "$(dirname "$0")"
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
shoot() { p=$1; t=$2; if [ $p = web ]; then SIZE=1280,1000; PAT='3[0-9]-jb-*.html 4[0-1]-jb-*.html 4[2-6]-st-*.html 5[0-5]-an-*.html 6[0-8]-*.html 7[0-9]-pay-*.html 8[0-3]-adm-*.html 9[0-6]-sa-*.html 100-own-*.html 1[01][0-9]-w-*.html 12[01]-w-*.html 2[4-7]-*.html 1[34][0-9]-w-*.html 1[56][0-9]-pc-*.html'; else SIZE=390,844; PAT='5[0-9]-jb-*.html 6[0-9]-jb-*.html 7[0-7]-jb-*.html 8[0-9]-st-*.html 9[0-8]-an-*.html 1[01][0-9]-*.html 12[0-5]-ws-*.html 13[0-2]-fld-*.html 14[0-8]-mgr-*.html 16[0-9]-pay-*.html 17[0-5]-adm-*.html 18[0-2]-sa-*.html 19[0-9]-*.html 28-sa-queue*.html 4[5-8]-*.html 10-signup-3-password.html 2[01][0-9]-*.html 22[0-8]-*.html 23[01]-*.html 24[0-4]-*.html 25[0-7]-*.html 26[0-7]-*.html 197-*.html'; fi
  mkdir -p stitch-approvals/tickets/$p/$t
  for pat in $PAT; do for f in $p/$t/$pat; do [ -f "$f" ] || continue; n=$(basename "$f" .html)
    "$EDGE" --headless=new --disable-gpu --hide-scrollbars --window-size=$SIZE --virtual-time-budget=9000 --screenshot="$(cygpath -w "$PWD/stitch-approvals/tickets/$p/$t/$n.png")" "file:///$(cygpath -m "$PWD/$f")" >/dev/null 2>&1
  done; done; }
if [ -n "$1" ]; then shoot $1 $2; else
  for p in android ios web; do for t in light dark; do shoot $p $t & done; done; wait; fi
echo done
