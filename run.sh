#!/usr/bin/env bash
set -e

cd "$(dirname "$0")"

echo "[run.sh] Starting Docker services..."
docker-compose up -d

echo "[run.sh] Waiting for MongoDB to be ready..."
for i in {1..30}; do
  if docker exec task-mongodb mongosh --quiet --eval "db.runCommand({ ping: 1 })" >/dev/null 2>&1; then
    echo "[run.sh] MongoDB is ready."
    break
  fi
  echo "[run.sh] MongoDB not ready yet, retrying in 2s..."
  sleep 2
done

echo "[run.sh] Checking backend API health endpoint..."
for i in {1..30}; do
  if curl -sSf http://localhost:5000/api/health >/dev/null 2>&1; then
    echo "[run.sh] Backend API is responding."
    break
  fi
  echo "[run.sh] Backend not ready yet, retrying in 2s..."
  sleep 2
done

echo "[run.sh] Checking frontend availability..."
for i in {1..30}; do
  if curl -sSf http://localhost:3000 >/dev/null 2>&1; then
    echo "[run.sh] Frontend is responding."
    break
  fi
  echo "[run.sh] Frontend not ready yet, retrying in 2s..."
  sleep 2
done

echo "[run.sh] All services are up and responding."
