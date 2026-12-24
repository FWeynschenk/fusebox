#!/bin/bash
# All modes and maps, split over processes: bash tools/batch.sh [count] [level] [players]
cd "$(dirname "$0")/.."; J=$(( $(nproc) - 2 )); [ $J -gt 10 ] && J=10; [ $J -lt 1 ] && J=1
for m in standing squads heist uplink breach; do for a in market roofs metro cold foundry vault blackout docks shuffle; do echo $m $a; done; done | xargs -P $J -L 1 sh -c 'node tools/match.mjs $3 $4 $0 $1 $2 | head -1' ${1:-3} ${2:-2} ${3:-6} | sort
