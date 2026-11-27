#!/bin/bash
cd "$(dirname "$0")/../.."
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
for t in "$@"; do set -- ${t/:/ }; node stitch-approvals/tickets/check.mjs $1 $2; "$EDGE" --headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=90000 --dump-dom "file:///$(cygpath -m "$PWD/stitch-approvals/tickets/check-$1-$2.html")" 2>/dev/null | grep -E '^[0-9]+-.*\.html: ' ; done
