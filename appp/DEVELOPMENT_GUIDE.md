# Development Guide - Nepal Cyber Bureau Mobile App

## 🎯 Current Status

### What's Working ✅
1. **Navigation System**
   - Expo Router file-based navigation
   - Proper back navigation
   - Progress indicators
   - Screen transitions

2. **Home Screen**
   - Emergency contact integration
   - Crime type display
   - Quick action buttons
   - Professional UI/UX

3. **Step 1 - Complainant Information**
   - All form fields implemented
   - Full validation with Zod
   - Nepal provinces + districts data
   - Cascading dropdown logic
   - Phone/email validation
   - Age verification (18+)

4. **Step 2 - Incident Details**
   - Crime category selection
   - Platform/medium dropdown
   - Description textarea with character count
   - Toggle switches for status
   - Conditional "Other" platform field
   - Full validation

5. **Success Screen**
   - Confirmation display
   - Reference number generation
   - Contact information
   - Navigation to home/new complaint

### What Needs Implementation 🚧

#### High Priority
1. **Step 3 - Suspect Information Form**
   ```typescript
   // Fields needed:
   - Full Name (optional)
   - Phone Number (optional, with Nepal format)
   - Email (optional)
   - Social Media URL/Username (optional)
   - Address (optional)
   - Other identifying info (textarea, optional)
   ```

2. **Step 4 - Financial Loss Form**
   ```typescript
   // Conditional - only show if crime is financial
   // Fields needed:
   - Amount Lost (NPR, number input)
   - Date of Transaction (date picker)
   - Transaction Method (dropdown: eSewa, Khalti, etc.)
   - Transaction ID (text, optional)
   - Bank/Wallet Name (text, optional)
   - Recipient Account Number (text, optional)
   ```

3. **Step 5 - Evidence Upload**
   ```typescript
   // Features needed:
   - Image picker (expo-image-picker)
   - Document picker (expo-document-picker)
   - File list with thumbnails
   - Label input for each file
   - File size validation (max 5MB per file)
   - Total size limit (max 10 files)
   - Delete functionality
   - Image compression
   ```

4. **Review Screen**
   ```typescript
   // Features needed:
   - Display all form data in sections
   - Collapsible cards for each step
   - Edit buttons linking back to steps
   - Formatted data display (dates, phone, currency)
   - Confirmation checkboxes (2 required)
   - Submit button enabled only when checked
   ```

5. **State Management**
   ```typescript
   // Options to consider:
   - React Context API (simplest)
   - Zustand (lightweight)
   - Redux Toolkit (if complex state needed)
   
   // What to store:
   - Current step data
   - All form data across steps
   - Draft ID if saving
   ```

#### Medium Priority
1. **PDF Generation**
   ```typescript
   // Already scaffolded in lib/utils/pdfGenerator.ts
   // Needs:
   - Test on actual device
   - Add Nepal Police logo (base64)
   - Format all sections properly
   - Handle missing optional fields
   - Add page numbers for multi-page
   ```

2. **Draft Management**
   ```typescript
   // Use AsyncStorage
   // Features:
   - Auto-save every 30 seconds
   - Save on app background
   - Load draft on app open
   - Draft list screen
   - Delete draft functionality
   - Max 5 drafts per device
   ```

3. **Submission Logic**
   ```typescript
   // Options:
   - EmailJS (no backend needed, but 50KB attachment limit)
   - Custom backend API (recommended)
   - Direct email via expo-mail-composer (requires email app)
   
   // Flow:
   1. Validate all data
   2. Generate PDF
   3. Prepare attachments
   4. Submit via API/Email
   5. Store locally
   6. Show success screen
   ```

#### Low Priority
1. **i18n Implementation**
   ```typescript
   // Use i18next + react-i18next
   // Tasks:
   - Create translation files (en.json, ne.json)
   - Wrap all text in t() function
   - Add language toggle in header
   - Store preference in AsyncStorage
   ```

2. **Complaint History Screen**
   ```typescript
   // New screen: app/history.tsx
   // Features:
   - List all submitted complaints
   - Reference number display
   - Status badges
   - View PDF button
   - Share functionality
   - Search/filter
   ```

3. **Offline Support**
   ```typescript
   // Features:
   - Detect network status
   - Queue failed submissions
   - Retry on reconnection
   - Show offline indicator
   ```

## 🛠️ How to Add Missing Features

### Example: Implementing Step 3

1. **Update the screen** (`app/complaint/step3.tsx`):
   ```typescript
   import { useState } from 'react';
   import { FormInput } from '../../components/FormInput';
   import { SuspectInfo } from '../../types';
   
   const [formData, setFormData] = useState<SuspectInfo>({
     fullName: '',
     phoneNumber: '',
     // ... rest
   });
   
   // Add form fields
   // Add validation (optional fields)
   // Add navigation
   ```

2. **Update validation** if needed in `lib/validation/schemas.ts`

3. **Test navigation** flow: Step 2 → Step 3 → Step 4

### Example: Adding Evidence Upload

1. **Install expo-image-manipulator** (for compression):
   ```bash
   npm install expo-image-manipulator
   ```

2. **Update Step 5** (`app/complaint/step5.tsx`):
   ```typescript
   import * as ImagePicker from 'expo-image-picker';
   import * as DocumentPicker from 'expo-document-picker';
   import * as ImageManipulator from 'expo-image-manipulator';
   
   const pickImage = async () => {
     const result = await ImagePicker.launchImageLibraryAsync({
       mediaTypes: ImagePicker.MediaTypeOptions.Images,
       allowsMultipleSelection: true,
       quality: 0.8,
     });
     
     if (!result.canceled) {
       // Compress and add to evidence array
     }
   };
   ```

3. **Add file list component** to display selected files

4. **Add validation** for file size and count

## 📦 State Management Recommendation

Use **React Context** for simplicity:

```typescript
// Create context/ComplaintContext.tsx
import React, { createContext, useState, useContext } from 'react';
import { ComplaintForm } from '../types';

const ComplaintContext = createContext<{
  formData: ComplaintForm;
  updateComplainant: (data: any) => void;
  updateIncident: (data: any) => void;
  // ... rest
}>({} as any);

export const ComplaintProvider = ({ children }) => {
  const [formData, setFormData] = useState<ComplaintForm>({
    complainant: {},
    incident: {},
    suspect: {},
    financialLoss: undefined,
    evidence: [],
  });
  
  const updateComplainant = (data) => {
    setFormData(prev => ({ ...prev, complainant: data }));
  };
  
  // ... rest of methods
  
  return (
    <ComplaintContext.Provider value={{ formData, updateComplainant, ... }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaint = () => useContext(ComplaintContext);
```

Then wrap app in `_layout.tsx`:
```typescript
import { ComplaintProvider } from '../context/ComplaintContext';

export default function RootLayout() {
  return (
    <ComplaintProvider>
      <Stack>...</Stack>
    </ComplaintProvider>
  );
}
```

## 🔧 Common Issues & Solutions

### Issue: "Module not found" errors
**Solution**: Clear cache and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
npx expo start -c
```

### Issue: Form data lost on navigation
**Solution**: Implement state management (Context/Zustand)

### Issue: Picker not working on Android
**Solution**: Use Modal-based picker (already implemented in FormPicker)

### Issue: PDF generation fails
**Solution**: Test on real device, not emulator. Check console for errors.

### Issue: Images too large
**Solution**: Use expo-image-manipulator to compress before storing

## 🧪 Testing Checklist

Before marking a feature as complete:

- [ ] Works on iOS simulator
- [ ] Works on Android emulator
- [ ] Works on real iOS device
- [ ] Works on real Android device
- [ ] Form validation shows correct errors
- [ ] Navigation flows correctly
- [ ] Data persists between screens (if using state management)
- [ ] Loading states work
- [ ] Error states work
- [ ] Empty states work
- [ ] No console errors/warnings
- [ ] TypeScript errors resolved
- [ ] UI looks good on different screen sizes

## 📚 Resources

- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)
- [Expo Image Picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- [Expo Print](https://docs.expo.dev/versions/latest/sdk/print/)
- [React Native Docs](https://reactnative.dev/docs/getting-started)

## 🎯 Sprint Recommendations

### Sprint 1 (1 week): Complete Form Steps
- Implement Step 3 (Suspect Info)
- Implement Step 4 (Financial Loss)
- Implement Step 5 (Evidence Upload)
- Add basic state management

### Sprint 2 (1 week): Review & Submit
- Build Review screen with all data
- Add confirmation checkboxes
- Implement PDF generation
- Test PDF on devices

### Sprint 3 (1 week): Submission & Storage
- Implement submission logic (API or EmailJS)
- Add draft auto-save
- Add complaint history screen
- Error handling

### Sprint 4 (1 week): Polish & Testing
- Add i18n (full Nepali translation)
- Improve UI/UX
- Fix bugs
- User testing with Nepal Police

## 💡 Tips

1. **Always test on real devices** - simulators don't support camera/files properly
2. **Use TypeScript strictly** - it will save debugging time
3. **Validate early** - check form data as soon as user enters it
4. **Handle offline** - Nepal may have spotty connectivity
5. **Compress images** - mobile networks can be slow
6. **Keep it simple** - users may not be tech-savvy

---

Good luck with development! 🚀
