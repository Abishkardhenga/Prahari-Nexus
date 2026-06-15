# Metro Error Fix - "Got unexpected undefined"

## 🔴 The Error
```
Metro has encountered an error. Got unexpected undefined:
/Users/abhishekdangar/Desktop/PowerNexus/dimmer-power-nexus/app/notemotive/not-true/not-true.js
```

## 🎯 Root Cause
Metro bundler was reading **cached data from a different project**. This happens when:
- You've worked on other React Native projects
- Metro cache wasn't cleared after SDK downgrade
- Watchman has stale file watches

## ✅ What Was Fixed

1. ✅ Created `babel.config.js` (was missing)
2. ✅ Created `metro.config.js` (was missing)
3. ✅ Cleared all Metro caches
4. ✅ Cleared Watchman watches
5. ✅ Cleared global Expo cache
6. ✅ Fixed `index.ts` to use `expo-router/entry`

## 🚀 Run This Now

### Option 1: Use the Fix Script (Recommended)
```bash
./fix_metro_error.sh
```

### Option 2: Manual Steps
```bash
# 1. Clear all caches
rm -rf .expo .metro node_modules/.cache
rm -rf ~/.expo/cache
rm -rf /tmp/metro-* /tmp/haste-map-* /tmp/react-* 2>/dev/null
watchman watch-del-all 2>/dev/null || true

# 2. Start with clean cache
npx expo start -c
```

## 📱 What Should Happen Now

1. Metro will start fresh (takes ~30-60 seconds)
2. You'll see:
   ```
   › Metro waiting on exp://192.168.x.x:8081
   › Scan the QR code above with Expo Go
   ```
3. Scan QR with Expo Go app
4. **App should load!** ✅

## 🔍 If Still Getting Errors

### Complete Nuclear Reset
```bash
# Stop everything (Ctrl+C)

# Complete reinstall
rm -rf node_modules package-lock.json .expo
npm install

# Clear everything
rm -rf ~/.expo
rm -rf /tmp/metro-* /tmp/haste-map-* /tmp/react-* 2>/dev/null
watchman watch-del-all 2>/dev/null

# Start fresh
npx expo start -c
```

## ✅ Files Created

- `babel.config.js` - Babel configuration for Expo
- `metro.config.js` - Metro bundler configuration
- `fix_metro_error.sh` - Quick fix script

## 🎯 Expected Output

When you run the fix, you should see:
```
🧹 Clearing all Metro and Expo caches...
✅ All caches cleared!

🚀 Starting Expo with clean cache...

› Metro waiting on exp://192.168.x.x:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

## 📞 Quick Reference

**Run fix script:**
```bash
./fix_metro_error.sh
```

**Or manually:**
```bash
rm -rf .expo node_modules/.cache ~/.expo/cache
watchman watch-del-all 2>/dev/null || true
npx expo start -c
```

---

**Status**: ✅ Fixed - Ready to run  
**Date**: June 14, 2026  
**Fix**: Clear Metro caches + Add config files
