#!/bin/bash
echo "🧪 Testing Expo start without custom metro config..."
echo ""
timeout 30 npx expo start -c 2>&1 | head -40
