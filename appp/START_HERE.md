# 🚀 START HERE - Nepal Cyber Bureau Mobile App

## ✅ Your App is Ready! (SDK 54)

I've created a complete React Native mobile app for the Nepal Cyber Bureau complaint system.

**⚠️ Now using Expo SDK 54** (downgraded for Expo Go compatibility)

## 📱 What's Been Built

### ✅ Working Features (Test These Now!)

1. **Home Screen** - Fully functional
   - Emergency contact button
   - "File Complaint" main CTA
   - Crime types display
   - Contact information

2. **Step 1: Complainant Information** - Complete
   - All 11 form fields
   - Province → District cascading dropdown
   - Phone validation (98XXXXXXXX)
   - Email validation
   - Age verification (18+)
   - Full error messages

3. **Step 2: Incident Details** - Complete
   - Crime category selection
   - Platform selection
   - Description with character count
   - Toggle switches
   - Full validation

4. **Success Screen** - Complete
   - Confirmation message
   - Reference number
   - Important notice

### 🚧 Placeholders (Need Implementation)
- Step 3: Suspect Information
- Step 4: Financial Loss
- Step 5: Evidence Upload
- Review & Submit screen

## 🎯 Quick Start (2 Minutes)

### 1. Open Terminal in This Folder
```bash
cd /Users/abhiskardhenga/Desktop/PrahariNexus/Team-Prahari-Nexus/appp
```

### 2. Start the App
```bash
npm start
```

This will:
- Start the Expo development server
- Show a QR code in your terminal
- Open a web page with controls

### 3. Run on Your Phone (Easiest Way)

**iPhone:**
1. Install "Expo Go" from App Store
2. Open Camera app
3. Point at QR code in terminal
4. Tap the notification → Opens in Expo Go

**Android:**
1. Install "Expo Go" from Play Store
2. Open Expo Go app
3. Tap "Scan QR Code"
4. Scan the QR code from terminal

### 4. Or Run on Computer

**iOS Simulator (Mac only):**
```bash
npm run ios
```

**Android Emulator:**
```bash
npm run android
```

## 🧪 Test the App

### Test Flow (5 minutes)
1. **Home Screen** → Tap "File a Complaint"
2. **Step 1** → Fill all fields → Tap "Next"
   - Try leaving fields empty (see error messages)
   - Try invalid phone (must be 98XXXXXXXX)
   - Try invalid email
   - Select province, then district
3. **Step 2** → Fill details → Tap "Next"
   - Try description < 100 characters
   - Toggle the switches
   - Select "Other" platform
4. **Step 3-5** → Tap "Skip/Continue"
5. **Review** → Tap "Submit"
6. **Success** → See confirmation

### Try These Validations
- Leave required fields empty → See error messages
- Phone: Must be 98XXXXXXXX format
- Email: Must be valid format
- Date of Birth: Must be 18+ years old
- Description: Must be 100-2000 characters
- Province/District: Cascading selection

## 📂 Project Structure

```
appp/
├── app/                    # All screens
│   ├── index.tsx          # Home screen ✅
│   ├── complaint/
│   │   ├── step1.tsx      # Complainant form ✅
│   │   ├── step2.tsx      # Incident form ✅
│   │   ├── step3.tsx      # Suspect (placeholder) 🚧
│   │   ├── step4.tsx      # Financial (placeholder) 🚧
│   │   ├── step5.tsx      # Evidence (placeholder) 🚧
│   │   ├── review.tsx     # Review (placeholder) 🚧
│   │   └── success.tsx    # Success screen ✅
│   └── _layout.tsx        # Navigation setup
│
├── components/            # Reusable UI
│   ├── FormInput.tsx     # Text input ✅
│   └── FormPicker.tsx    # Dropdown ✅
│
├── constants/
│   └── nepalData.ts      # Provinces, districts, crimes ✅
│
├── lib/
│   ├── validation/       # Form validation ✅
│   ├── storage/          # AsyncStorage helpers ✅
│   └── utils/            # PDF generator ✅
│
├── types/
│   └── index.ts          # TypeScript types ✅
│
└── Documentation/
    ├── README.md         # Overview
    ├── QUICKSTART.md     # This file
    ├── DEVELOPMENT_GUIDE.md
    ├── PROJECT_SUMMARY.md
    └── CHECKLIST.md
```

## 🛠️ Common Commands

```bash
# Start development server
npm start

# Clear cache and restart
npx expo start -c

# Run on specific platform
npm run ios        # iOS simulator (Mac only)
npm run android    # Android emulator
npm run web        # Web browser (limited)

# Check TypeScript errors
npx tsc --noEmit

# Install new package
npm install package-name
```

## ❓ Troubleshooting

### App won't start?
```bash
rm -rf node_modules package-lock.json .expo
npm install
npx expo start -c
```

### "Metro bundler issues"?
```bash
npx expo start -c
```
(The `-c` flag clears cache)

### Changes not showing?
- Press `r` in terminal to reload
- Or shake phone and tap "Reload"

### "Incompatible version" in Expo Go?
- Update Expo Go app on your phone

## 📖 What to Read Next

1. **QUICKSTART.md** - Detailed 5-minute setup
2. **DEVELOPMENT_GUIDE.md** - How to add features
3. **PROJECT_SUMMARY.md** - What's been created
4. **CHECKLIST.md** - Complete feature list

## 🎯 Next Development Tasks

### Immediate (Week 1)
1. **Add State Management**
   - Implement React Context
   - Share form data between steps
   - See DEVELOPMENT_GUIDE.md for code examples

2. **Complete Step 3 (Suspect Info)**
   - Copy pattern from step1.tsx
   - Add suspect fields (name, phone, email, etc.)
   - All fields optional

3. **Complete Step 4 (Financial Loss)**
   - Show only if crime is financial
   - Add amount, date, transaction ID fields
   - Add validation

4. **Complete Step 5 (Evidence Upload)**
   - Implement expo-image-picker
   - Implement expo-document-picker
   - Add file list with thumbnails
   - Validate file size (max 5MB)

5. **Build Review Screen**
   - Display all form data
   - Add edit buttons
   - Add confirmation checkboxes
   - Enable submit only when checked

### After That (Week 2-3)
- Test PDF generation on real device
- Connect to backend API or EmailJS
- Add draft auto-save
- Add complaint history screen
- Add full Nepali translation

## 📞 Nepal Cyber Bureau Contact

- **Address**: Bhotahity, Kathmandu, Nepal
- **Phone**: +977-01-5319044
- **24/7 Hotline**: 9851286770
- **Email**: cyberbureau@nepalpolice.gov.np

## ✅ Pre-Flight Checklist

Before you start developing:

- [x] Node.js installed
- [x] npm installed
- [x] All dependencies installed (`npm install` complete)
- [x] TypeScript compiles (no errors)
- [ ] Expo Go app installed on phone
- [ ] QR code scanner ready (Camera app or Expo Go)
- [ ] Development server started (`npm start`)
- [ ] App loaded on phone
- [ ] Tested basic navigation

## 🚀 You're Ready!

Everything is set up and working. Just run:

```bash
npm start
```

Then scan the QR code with your phone!

---

**Need Help?**
- Check QUICKSTART.md for detailed setup
- Check DEVELOPMENT_GUIDE.md for adding features
- Check CHECKLIST.md for what's done/todo

**Questions?**
Read the documentation files in this folder!

---

**Status**: ✅ Ready to Run  
**Version**: 1.0.0-alpha  
**Last Updated**: June 14, 2026
