#!/usr/bin/env bash
# Commit, push to a claude/* branch and wait for GitHub to build it:   bash tools/push.sh videos/<slug> "message"
# Prints work/result.json. Run the same command again if it says STILL BUILDING (nothing is pushed twice).
set -uo pipefail
V="$1"; MSG="${2:-Daily video}"; B=$(git branch --show-current)
case "$B" in claude/*) ;; *) B="claude/$(basename "$V")"; git checkout -q -B "$B";; esac
git add "$V" topics.md; git diff --cached --quiet || git commit -qm "$MSG"
SHA=$(git rev-parse HEAD)
if [ "$(git rev-parse "origin/$B" 2>/dev/null)" != "$SHA" ]; then git push -q -u origin "HEAD:$B" || exit 1; echo "$SHA" > .git/last_push; fi
SHA=$(cat .git/last_push)
for _ in $(seq 1 54); do
  git fetch -q origin "$B"
  if git show "origin/$B:$V/work/result.json" 2>/dev/null | grep -q "$SHA"; then git merge -q --ff-only "origin/$B"; cat "$V/work/result.json"; exit 0; fi
  sleep 10
done
echo "STILL BUILDING: run the same command again"
