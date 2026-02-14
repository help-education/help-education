#!/bin/bash
set -e

echo "Running database migrations..."
pnpm db:push || echo "Migration warning (may already be up to date)"

echo "Starting server..."
node dist/index.js
