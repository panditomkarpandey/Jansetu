#!/bin/bash

# JanSetu Backend Cleaner
# Clears port 5000 and starts fresh backend

echo "🧹 Cleaning port 5000..."

# Kill process on port 5000
sudo fuser -k 5000/tcp 2>/dev/null || fuser -k 5000/tcp 2>/dev/null || {
  echo "⚠️  Could not use fuser, trying lsof..."
  lsof -i :5000 2>/dev/null | awk 'NR!=1 {print $2}' | xargs -r kill -9 2>/dev/null
}

echo "⏳ Waiting 3 seconds for port to release..."
sleep 3

echo "✅ Port 5000 is ready!"
echo ""
echo "Starting backend..."
cd "$(dirname "$0")/backend"
npm run dev
