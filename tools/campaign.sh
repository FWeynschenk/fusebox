#!/bin/bash
# Bots play all campaign levels in parallel: bash tools/campaign.sh [tries] [players]
cd "$(dirname "$0")/.."; for r in 0 4 8 12 16; do node tools/campaign.mjs $r $((r+3)) ${1:-5} ${2:-1} & done | sort -n; wait
