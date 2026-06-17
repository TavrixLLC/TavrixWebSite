#!/usr/bin/env bash
set -euo pipefail

required=(docker curl)
for cmd in "${required[@]}"; do
  command -v "$cmd" >/dev/null 2>&1 || { echo "Missing required command: $cmd"; exit 1; }
done

if [ ! -f .env ]; then
  echo ".env is required. Copy .env.example and fill SMTP values."
  exit 1
fi

required_env=(SMTP_HOST SMTP_PORT SMTP_SECURE SMTP_USER SMTP_PASSWORD SMTP_FROM_EMAIL CONTACT_RECEIVER_EMAIL)
for key in "${required_env[@]}"; do
  if ! grep -q "^${key}=.\+" .env; then
    echo "Missing required env value: $key"
    exit 1
  fi
done

docker compose build
docker compose up -d
docker compose ps
curl -fsS http://127.0.0.1:3000/api/health || {
  echo "Health check failed. Recent logs:"
  docker compose logs --tail=100 web
  exit 1
}
echo "Deployment completed."
