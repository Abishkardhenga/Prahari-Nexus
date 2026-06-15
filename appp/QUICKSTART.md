# Quick Start Guide - Nepal Cyber Bureau Mobile App

## 🚀 Get Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd /Users/abhiskardhenga/Desktop/PrahariNexus/Team-Prahari-Nexus/appp
npm install
```

### Step 2: Start the Development Server
```bash
npm start
```

This will open the Expo developer tools with a QR code.

### Step 3: Run on Your Phone
**Option A: Expo Go App (Easiest)**
1. Install "Expo Go" from App Store (iOS) or Play Store (Android)
2. Scan the QR code from your terminal
3. App will load on your phone

**Option B: iOS Simulator (Mac Only)**
```bash
npm run ios
```

**Option C: Android Emulator**
```bash
npm run android
```

## 📱 Testing the App

### Test Flow
1. **Home Screen** → Click "File a Complaint"
2. **Step 1** → Fill complainant details → Click "Next"
3. **Step 2** → Fill incident details → Click "Next"
4. **Step 3-5** → Click "Skip/Continue" (not fully implemented)
5. **Review** → Click "Submit"
6. **Success** → See confirmation with reference number

### What to Test
✅ Navigation between screens  
✅ Form validation (try empty fields)  
✅ Province → District cascading dropdown  
✅ Phone number format (must be 98XXXXXXXX)  
✅ Email validation  
✅ Description character count  
✅ Emergency call button  
✅ Back navigation  

## 🛠️ Development Commands

```bash
# Start development server
npm start

# Start with cache cleared
npx expo start -c

# Run on specific platform
npm run ios        # iOS simulator
npm run android    # Android emulator
npm run web        # Web browser (limited)

# TypeScript check
npx tsc --noEmit

# Install new package
npm install package-name
npx expo install package-name  # For Expo packages
```

## 📂 Key Files to Edit

### Add New Screens
- `app/` folder → Create `newscreen.tsx`
- Will auto-route to `/newscreen`

### Edit Home Screen
- `app/index.tsx`

### Edit Form Steps
- `app/complaint/step1.tsx` → Complainant Info
- `app/complaint/step2.tsx` → Incident Details
- `app/complaint/step3.tsx` → Suspect Info (placeholder)

### Add New Form Field
1. Update type in `types/index.ts`
2. Add field in screen (e.g., `step1.tsx`)
3. Add validation in `lib/validation/schemas.ts`

### Customize Colors/Styles
- Inline styles in each component
- Or create `constants/Colors.ts`

## 🐛 Troubleshooting

### App won't start?
```bash
rm -rf node_modules package-lock.json .expo
npm install
npx expo start -c
```

### "Unable to resolve module"?
```bash
npx expo install package-name
```

### Changes not reflecting?
- Press `r` in terminal to reload
- Or shake phone and click "Reload"
- Or `npx expo start -c` to clear cache

### Expo Go says "Incompatible version"?
- Update Expo Go app on your phone
- Or update Expo SDK: `npx expo upgrade`

## 📖 Next Steps

1. **Complete remaining forms** (Steps 3-5)
   - See `DEVELOPMENT_GUIDE.md` for instructions

2. **Add state management**
   - Use React Context to share data between screens

3. **Implement PDF generation**
   - Code is in `lib/utils/pdfGenerator.ts`
   - Test on real device

4. **Add backend integration**
   - Connect to your backend API
   - Or use EmailJS for email submission

## 🆘 Need Help?

- **Expo Docs**: https://docs.expo.dev/
- **React Native Docs**: https://reactnative.dev/
- **Expo Router**: https://docs.expo.dev/router/introduction/
- **React Hook Form**: https://react-hook-form.com/

## 📞 App Info

- **Package**: com.nepalpolice.cyberbureau
- **Version**: 1.0.0
- **Expo SDK**: 56
- **React Native**: 0.85.3

---

**Ready to go!** 🎉 Start with `npm start`
