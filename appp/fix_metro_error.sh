#!/bin/bash
set -e

echo "🧹 Clearing all Metro and Expo caches..."

# Clear project caches
rm -rf .expo
rm -rf .metro
rm -rf node_modules/.cache

# Clear global Expo cache
rm -rf ~/.expo/cache

# Clear system temp caches
rm -rf /tmp/metro-* 2>/dev/null || true
rm -rf /tmp/haste-map-* 2>/dev/null || true
rm -rf /tmp/react-* 2>/dev/null || true

# Clear watchman
watchman watch-del-all 2>/dev/null || true

echo "✅ All caches cleared!"
echo ""
echo "🚀 Starting Expo with clean cache..."
echo ""

# Start Expo with clean cache
npx expo start -c

