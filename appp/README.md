# Nepal Cyber Bureau Mobile App

A React Native mobile application for reporting cybercrimes to the Nepal Police Cyber Bureau.

## 🚀 Features

### Completed ✅
- **Home Screen** with emergency contact, quick actions, and information
- **Multi-step Complaint Form**:
  - Step 1: Complainant Information (Full implementation with validation)
  - Step 2: Incident Details (Full implementation with validation)
  - Step 3-5: Placeholder screens for future development
- **Navigation** with Expo Router file-based routing
- **Form Validation** using React Hook Form + Zod
- **Bilingual Support** (English/Nepali labels)
- **Nepal-specific Data**: All 7 provinces, 77 districts, crime categories
- **Progress Indicator** across form steps
- **Professional UI** with proper styling and UX

### In Progress 🚧
- Step 3: Suspect Information form
- Step 4: Financial Loss Details form
- Step 5: Evidence Upload (image/document picker)
- Review & Submit screen with complete summary
- PDF Generation from complaint data
- Local storage for drafts and submitted complaints
- Email/API submission to backend

### Planned 📋
- i18n for full Nepali translation
- Photo evidence capture via camera
- Offline draft saving
- Push notifications for status updates
- Dark mode support
- Accessibility improvements

## 📱 Tech Stack

- **Framework**: Expo SDK 54 + React Native (compatible with Expo Go)
- **Navigation**: Expo Router (file-based)
- **Form Management**: React Hook Form + Zod validation
- **Storage**: AsyncStorage
- **PDF Generation**: expo-print
- **File Upload**: expo-document-picker, expo-image-picker
- **TypeScript**: Full type safety

## 🛠️ Installation

### Prerequisites
- Node.js 20+ or 22+
- npm or yarn
- **Expo Go app** on your phone (for testing) - **Now compatible! ✅**

### Setup

1. **Install dependencies**:
   ```bash
   cd appp
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Run on device**:
   - Scan the QR code with Expo Go (Android) or Camera (iOS)
   - Or press `a` for Android emulator
   - Or press `i` for iOS simulator (Mac only)

## 📂 Project Structure

```
appp/
├── app/                      # Expo Router screens
│   ├── _layout.tsx          # Root layout with navigation
│   ├── index.tsx            # Home screen
│   └── complaint/           # Complaint form steps
│       ├── step1.tsx        # Complainant info ✅
│       ├── step2.tsx        # Incident details ✅
│       ├── step3.tsx        # Suspect info 🚧
│       ├── step4.tsx        # Financial loss 🚧
│       ├── step5.tsx        # Evidence upload 🚧
│       ├── review.tsx       # Review & confirm 🚧
│       └── success.tsx      # Success screen ✅
├── components/              # Reusable UI components
│   ├── FormInput.tsx       # Text input with validation
│   └── FormPicker.tsx      # Dropdown picker with modal
├── constants/
│   └── nepalData.ts        # Provinces, districts, crime types
├── lib/
│   ├── storage/
│   │   └── complaints.ts   # AsyncStorage helpers
│   ├── utils/
│   │   └── pdfGenerator.ts # PDF generation logic
│   └── validation/
│       └── schemas.ts      # Zod validation schemas
├── types/
│   └── index.ts            # TypeScript type definitions
└── package.json
```

## 🎨 Key Screens

### Home Screen (`/`)
- Emergency call banner (9851286770)
- Crime type overview
- Quick actions (SMS, Email)
- Contact information

### Step 1 - Complainant Information (`/complaint/step1`)
- Personal details form
- Cascading province → district dropdowns
- Phone/email validation
- Age verification (18+)

### Step 2 - Incident Details (`/complaint/step2`)
- Date/time of incident
- Crime category selection
- Platform/medium dropdown
- Detailed description (100+ chars)
- Ongoing status toggle
- Previous reporting status

### Success Screen (`/complaint/success`)
- Confirmation message
- Reference number display
- Important notice about physical submission
- Contact information

## 🧪 Testing

```bash
# Start Expo development server
npm start

# Run on Android
npm run android

# Run on iOS (Mac only)
npm run ios

# Run on web (limited functionality)
npm run web
```

## 🔑 Key Constants

### Crime Categories
- Online Financial Fraud
- Phishing / Fake Website
- Social Media Account Hacking
- Cyberbullying / Online Harassment
- Sextortion
- Identity Theft
- and more...

### Nepal Administrative Data
- 7 Provinces
- 77 Districts (mapped to provinces)
- All major platforms (Facebook, eSewa, Khalti, etc.)

## 📝 Form Validation Rules

- **Full Name**: Required, min 2 characters
- **Date of Birth**: Required, must be 18+
- **Phone**: Must match format `98XXXXXXXX`
- **Email**: Valid email format required
- **Province/District**: Required selections
- **Description**: Min 100 characters, max 2000

## 🚀 Next Steps for Development

1. **Complete remaining form steps** (3, 4, 5)
2. **Implement PDF generation** with Nepal Police letterhead
3. **Add file upload** with image compression
4. **Connect to backend API** for submission
5. **Add draft auto-save** (every 30 seconds)
6. **Implement i18n** for full Nepali support
7. **Add complaint history** screen
8. **Build APK/IPA** for distribution

## 📞 Contact

**Nepal Police Cyber Bureau**
- Address: Bhotahity, Kathmandu, Nepal
- Phone: +977-01-5319044
- 24/7 Hotline: 9851286770
- Email: cyberbureau@nepalpolice.gov.np
- SMS: 1111

## 📄 License

This project is developed for the Nepal Police Cyber Bureau.

## ⚠️ Important Notes

- This is a mobile app only - web functionality is limited
- Backend integration is not yet implemented
- PDF generation needs testing on actual devices
- Requires internet connection for submission
- Users must visit Cyber Bureau office within 7 days after digital submission

---

**Version**: 1.0.0  
**Last Updated**: June 14, 2026  
**Status**: MVP Ready for Testing
