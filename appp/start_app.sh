#!/bin/bash
set -e

echo "🚀 Starting Nepal Cyber Bureau App (SDK 54)"
echo ""

# Clear all caches
echo "🧹 Clearing caches..."
rm -rf .expo .metro node_modules/.cache 2>/dev/null || true
rm -rf ~/.expo/cache 2>/dev/null || true
watchman watch-del-all 2>/dev/null || echo "Watchman not installed (OK)"

echo "✅ Caches cleared"
echo ""

# Start Expo with clean cache
echo "🎯 Starting Expo development server..."
echo "📱 Once QR code appears, scan with Expo Go app"
echo ""

npx expo start -c

