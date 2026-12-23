#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist/worker
cp server.mjs package.json package-lock.json dist/
cp worker/index.js dist/worker/

mkdir -p dist/voice
cp -R voice/. dist/voice/
