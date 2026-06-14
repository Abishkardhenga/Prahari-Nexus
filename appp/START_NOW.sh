#!/bin/bash
set -e

echo "🚀 Nepal Cyber Bureau App - Starting..."
echo ""

# Clear all caches
echo "🧹 Step 1/3: Clearing caches..."
rm -rf .expo .metro node_modules/.cache 2>/dev/null || true
rm -rf ~/.expo/cache 2>/dev/null || true
watchman watch-del-all 2>/dev/null || echo "  (Watchman not installed - OK)"
echo "   ✅ Caches cleared"
echo ""

# Verify installation
echo "🔍 Step 2/3: Verifying installation..."
if [ ! -d "node_modules" ]; then
  echo "   ❌ node_modules not found - run: npm install --legacy-peer-deps"
  exit 1
fi
echo "   ✅ Dependencies verified"
echo ""

# Start Expo
echo "🎯 Step 3/3: Starting Expo Metro bundler..."
echo ""
echo "📱 Instructions:"
echo "   1. Wait for QR code to appear (30-60 seconds)"
echo "   2. Open Expo Go app on your phone"
echo "   3. Scan the QR code"
echo "   4. App will load!"
echo ""
echo "═══════════════════════════════════════════════"
echo ""

npx expo start -c

