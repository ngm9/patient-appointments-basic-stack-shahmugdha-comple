#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

echo "[kill.sh] Stopping and removing Docker containers, images, volumes, and networks..."
docker-compose down -v --rmi all || true

echo "[kill.sh] Running docker system prune (this may take a while)..."
docker system prune -a --volumes -f || true

echo "[kill.sh] Removing /root/task directory..."
rm -rf /root/task || true

echo "[kill.sh] Cleanup complete."
