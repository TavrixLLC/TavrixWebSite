#!/usr/bin/env bash
set -euo pipefail

command -v git >/dev/null 2>&1 || { echo "Missing git"; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "Missing docker"; exit 1; }

previous_ref="$(git rev-parse HEAD)"
git fetch --all --prune
git pull --ff-only

if ! docker compose build; then
  echo "Build failed; returning to previous Git ref."
  git checkout "$previous_ref"
  exit 1
fi

if ! docker compose up -d; then
  echo "Restart failed; attempting rollback."
  git checkout "$previous_ref"
  docker compose build
  docker compose up -d
  exit 1
fi

if ! curl -fsS http://127.0.0.1:3000/api/health; then
  echo "Health check failed; attempting rollback."
  docker compose logs --tail=100 web
  git checkout "$previous_ref"
  docker compose build
  docker compose up -d
  exit 1
fi

echo "Update completed."
