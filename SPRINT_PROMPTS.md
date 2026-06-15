# Sprint Prompts for Nepal Cyber Bureau Complaint App

This document contains organized sprint prompts for rapid development using sprintkit-ai. Each prompt is designed to be self-contained and can be executed independently.

---

## Sprint 1: Project Setup & Core Infrastructure

### Prompt 1.1: Initialize Expo Project with TypeScript
```
Create a new React Native Expo app (SDK 51+) with TypeScript support. Set up the project structure with:
- Expo Router for file-based navigation
- TypeScript configuration with strict mode
- ESLint and Prettier setup
- Basic folder structure: /app, /components, /lib, /assets, /constants, /types
- Install core dependencies: expo-router, react-native-safe-area-context, react-native-screens
- Configure app.json with proper name "Nepal Cyber Bureau" and bundle identifier
```

### Prompt 1.2: Setup UI Framework & Styling
```
Install and configure NativeWind (Tailwind CSS for React Native) or React Native Paper for the Nepal Cyber Bureau app. Include:
- Install nativewind and setup tailwind.config.js
- Configure babel.config.js for NativeWind
- Create theme configuration with Nepal Police brand colors (blue, red, white)
- Setup global styles and typography using Devanagari-compatible fonts
- Create a /components/ui folder with base components: Button, Card, Input, Dropdown
```

### Prompt 1.3: Setup i18n for English/Nepali
```
Implement internationalization using i18next and react-i18next with:
- Install i18next, react-i18next, expo-localization
- Create /locales/en/translation.json and /locales/ne/translation.json
- Setup language detection based on device locale
- Create LanguageToggle component in header
- Add translations for common UI elements: "Submit", "Back", "Next", "Cancel", etc.
- Store language preference in AsyncStorage
```

---

## Sprint 2: Navigation & Screen Structure

### Prompt 2.1: Setup Expo Router Navigation
```
Create the complete navigation structure using Expo Router file-based routing:
- app/(tabs)/index.tsx - Home screen
- app/complaint/step1.tsx - Complainant Information
- app/complaint/step2.tsx - Incident Details
- app/complaint/step3.tsx - Suspect Information
- app/complaint/step4.tsx - Financial Loss
- app/complaint/step5.tsx - Evidence Upload
- app/complaint/review.tsx - Review & Confirm
- app/complaint/pdf-preview.tsx - PDF Preview
- app/complaint/success.tsx - Submission Confirmation
- app/about.tsx - Legal Info & Contact
- Setup proper navigation flow with progress indicator
```

### Prompt 2.2: Create Splash Screen
```
Implement a professional splash screen for the Nepal Cyber Bureau app:
- Use expo-splash-screen for native splash
- Create animated splash component with Nepal Police logo
- Add fade-in animation for app name
- Show brief tagline: "Report Cybercrime Safely"
- Auto-navigate to home screen after 2 seconds
- Handle splash screen hiding properly
```

### Prompt 2.3: Build Home Screen
```
Create an informative and welcoming home screen with:
- Hero section with Nepal Police Cyber Bureau logo
- "What is Cyber Bureau?" collapsible info card
- List of cybercrime types they handle (icons + text)
- Prominent CTA button: "File a Complaint" (रिपोर्ट दर्ता गर्नुहोस्)
- Emergency contact banner with quick call buttons (9851286770)
- Recent stats card (if available from backend)
- Bottom navigation: Home, My Complaints, About, Help
- Fully translated in English and Nepali
```

---

## Sprint 3: Form Setup & Validation

### Prompt 3.1: Setup React Hook Form with Zod
```
Implement form state management and validation:
- Install react-hook-form, zod, @hookform/resolvers
- Create /lib/validation/schemas.ts with Zod schemas for:
  - ComplainantSchema (name, DOB, citizenship, address, contact)
  - IncidentSchema (date, time, category, platform, description)
  - SuspectSchema (optional fields)
  - FinancialLossSchema (conditional, amount, transaction details)
  - EvidenceSchema (file validation)
- Create custom useFormStep hook to manage multi-step form state
- Setup form context provider to share state across steps
```

### Prompt 3.2: Create Reusable Form Components
```
Build reusable form input components with validation:
- FormInput - Text input with error messages
- FormDatePicker - Date picker with validation (18+ check)
- FormDropdown - Dropdown with search functionality
- FormTextArea - Multi-line text input
- FormPhoneInput - Nepal phone format (98XXXXXXXX)
- FormEmailInput - Email validation
- FormCheckbox - Checkbox with label
- Each component should:
  - Integrate with React Hook Form
  - Show validation errors below field
  - Support Nepali/English labels
  - Have proper accessibility props
```

---

## Sprint 4: Step 1 - Complainant Information

### Prompt 4.1: Build Complainant Information Form
```
Create the Step 1 screen for collecting complainant details:
- Full Name field with Devanagari support (पूरा नाम / Full Name)
- Date of Birth picker with 18+ validation
- Gender dropdown (Male/Female/Other)
- ID Type dropdown (Citizenship/National ID/Passport/Birth Certificate)
- Citizenship/ID Number input field
- Province dropdown (all 7 provinces of Nepal)
- District dropdown (filtered by selected province)
- Municipality/VDC text input
- Ward Number numeric input
- Temporary Address field (optional, collapsible)
- Phone Number input with Nepal format validation (98XXXXXXXX)
- Email Address input with validation
- Occupation text field (optional)
- "Next" button to proceed to Step 2
- Progress indicator showing Step 1/6
```

### Prompt 4.2: Implement Nepal Address Data
```
Create address data structure for Nepal:
- Create /constants/nepalData.ts with:
  - provinces array (7 provinces)
  - districts object (77 districts mapped to provinces)
- Implement cascading dropdown logic:
  - District dropdown filtered based on selected province
  - Show loading state while filtering
- Add search functionality in district dropdown
- Store data locally (no API needed)
- Data structure example:
  ```typescript
  export const provinces = ['Koshi', 'Madhesh', 'Bagmati', ...]
  export const districts = {
    'Koshi': ['Bhojpur', 'Dhankuta', ...],
    'Bagmati': ['Kathmandu', 'Bhaktapur', ...]
  }
  ```
```

---

## Sprint 5: Step 2 - Incident Details

### Prompt 5.1: Build Incident Details Form
```
Create Step 2 screen for incident information:
- Date of Incident picker (date picker)
- Time of Incident picker (time picker, optional)
- Crime Category dropdown with these options:
  * Online Financial Fraud (QR scam, fake seller)
  * Phishing / Fake Website
  * Social Media Account Hacking
  * Unauthorized Access to Device/System
  * Cyberbullying / Online Harassment
  * Sextortion
  * Non-consensual Image/Video Sharing
  * Defamation / Fake Profile Creation
  * Identity Theft
  * Obscene Content Publication
  * Malware / Virus Attack
  * Fake Loan App
  * Online Blackmail
  * Hate Speech / Morally Objectionable Content
  * Other (specify)
- Platform/Medium dropdown with "Other" option
- Incident Description textarea (minimum 100 characters)
- Toggle: "Is the incident still ongoing?" (Yes/No)
- Toggle: "Have you reported this elsewhere?" (Yes/No)
- Conditional field: "If yes, where?" (text input)
- "Back" and "Next" buttons
- Progress indicator: Step 2/6
```

### Prompt 5.2: Implement Platform Dropdown
```
Create Platform/Medium dropdown component with:
- Predefined platforms:
  * Facebook, Instagram, TikTok, YouTube
  * WhatsApp, Viber, Telegram
  * Email, Website/URL
  * Mobile Banking App, eSewa, Khalti, ConnectIPS
  * Phone Call/SMS
  * Other (with text input)
- Show platform icons next to labels
- Allow "Other" with conditional text input
- Support multiple platform selection if needed
- Store selection in form state
```

---

## Sprint 6: Step 3 & 4 - Suspect & Financial Details

### Prompt 6.1: Build Suspect Information Form (Optional)
```
Create Step 3 screen for optional suspect details:
- Header note: "Provide suspect information if known (all fields optional)"
- Suspect's Full Name (text input)
- Suspect's Phone Number (text input with Nepal format hint)
- Suspect's Email (email input)
- Suspect's Social Media URL/Username (text input)
- Suspect's Address (text input)
- Any other identifying information (textarea)
- "Skip" button (jumps to next step)
- "Back" and "Next" buttons
- Progress indicator: Step 3/6
```

### Prompt 6.2: Build Financial Loss Details Form (Conditional)
```
Create Step 4 screen shown only if crime category is financial:
- Show this screen conditionally based on crime category from Step 2
- Amount Lost in NPR (numeric input, formatted with commas)
- Date of Transaction (date picker)
- Transaction Method dropdown:
  * eSewa, Khalti, ConnectIPS
  * Mobile Banking (specify bank)
  * Bank Transfer
  * Cash App / Other
- Transaction ID / Reference Number (text input)
- Bank / Wallet Name (text input)
- Recipient Account/Number - scammer's (text input, optional)
- Info banner: "Keep your transaction receipts as evidence"
- "Back" and "Next" buttons
- Progress indicator: Step 4/6
- If not financial crime, skip to Step 5 automatically
```

---

## Sprint 7: Step 5 - Evidence Upload

### Prompt 7.1: Implement Evidence Upload Functionality
```
Create evidence upload screen with file picker:
- Install expo-document-picker and expo-image-picker
- Allow upload up to 10 files
- Accepted file types: JPG, PNG, PDF, MP4, MP3
- Max file size per file: 5MB
- Features:
  * "Choose from Gallery" button (expo-image-picker)
  * "Choose Document" button (expo-document-picker)
  * File list with thumbnail previews for images
  * Label input for each file (e.g., "Screenshot 1", "Transaction Record")
  * Delete button for each uploaded file
  * File size indicator
  * Total size calculation and display
- Warning banner: "Please ensure screenshots contain timestamps and profile names"
- Info card: "40% of complaints are rejected due to insufficient evidence"
- "Back" and "Next" buttons
- Progress indicator: Step 5/6
```

### Prompt 7.2: Create File Preview & Validation
```
Implement file preview and validation logic:
- Create FilePreview component showing:
  * Image thumbnails (using Image component)
  * PDF icon with filename
  * Video/audio icons with duration if available
- Validate file size before adding (5MB limit per file)
- Validate total size (10MB limit for email attachment)
- Show error toast if validation fails
- Compress images if over size limit (using expo-image-manipulator)
- Store file URIs in form context
- Handle file permission requests properly
```

---

## Sprint 8: Step 6 - Review & Confirmation

### Prompt 8.1: Build Review Screen
```
Create comprehensive review screen showing all entered data:
- Display all information in collapsible card sections:
  * Complainant Information
  * Incident Details
  * Suspect Information (if provided)
  * Financial Loss Details (if applicable)
  * Uploaded Evidence (thumbnails + count)
- Each section should have an "Edit" button linking back to that step
- Read-only formatted display (labels + values)
- Format data nicely:
  * Dates in DD/MM/YYYY format
  * Phone numbers with proper spacing
  * Currency with NPR symbol and commas
- Show file names and sizes for evidence
- Scroll view with proper spacing
- Progress indicator: Step 6/6
```

### Prompt 8.2: Add Confirmation Checkboxes
```
Implement confirmation and submission section:
- Two required checkboxes:
  1. "I confirm that all the information provided above is true and correct to the best of my knowledge."
  2. "I understand that providing false information is a punishable offense under Nepali law."
- Both checkboxes must be checked to enable submit button
- Large submit button: "Generate PDF & Submit Complaint" (PDF बनाउनुहोस् र पेश गर्नुहोस्)
- Show loading spinner on submit
- "Back to Edit" button at top
- Legal disclaimer text in small font
```

---

## Sprint 9: PDF Generation

### Prompt 9.1: Setup PDF Generation with expo-print
```
Setup PDF generation infrastructure:
- Install expo-print and expo-sharing
- Create /lib/pdfGenerator.ts with:
  * generateComplaintPDF() function
  * HTML template string with proper Devanagari support
- Load Google Fonts (Noto Sans Devanagari) in HTML
- Include Nepal Police logo (base64 encoded or URL)
- Setup A4 paper size with 2.5cm margins
- Handle async PDF generation
- Return PDF URI for preview and sharing
```

### Prompt 9.2: Create PDF Template with Nepal Police Format
```
Implement formal complaint letter template in HTML for PDF:
- Header section:
  * Nepal Police Cyber Bureau logo
  * "श्रीमान् प्रमुख ज्यू"
  * "साइबर ब्यूरो, नेपाल प्रहरी"
  * "भोटाहिटी, काठमाडौं, नेपाल"
  * Date (DD/MM/YYYY in both Nepali and English)
- Subject line (bilingual):
  * "विषय: साइबर अपराध सम्बन्धी उजुरी दर्ता गराउने बारे"
  * "Subject: Complaint Regarding Cybercrime"
- Body sections:
  1. Complainant Details (formatted table)
  2. Nature of Incident (paragraph format)
  3. Suspect Details (if provided)
  4. Financial Loss Details (if applicable)
  5. Evidence List (numbered list)
- Prayer/Request Section:
  * Nepali text: "अतः माथि उल्लेखित साइबर अपराधको सम्बन्धमा..."
  * English translation
- Footer with signature block:
  * निवेदक / Complainant name
  * ठेगाना / Address
  * सम्पर्क / Contact
  * मिति / Date
- Professional styling with proper fonts and spacing
```

### Prompt 9.3: Build PDF Preview Screen
```
Create PDF preview screen:
- Use expo-print to generate PDF
- Show loading spinner while generating: "Generating your complaint letter..."
- Display PDF preview using WebView or native PDF viewer
- Action buttons:
  * "View Full PDF" (opens in native PDF viewer)
  * "Edit Information" (go back to review)
  * "Send Complaint" (proceed to submission)
- Show file size and page count
- Error handling if PDF generation fails
- Option to save PDF to device storage
```

---

## Sprint 10: Email Submission Backend

### Prompt 10.1: Create Node.js Backend API for Email
```
Create a simple Express.js backend API for sending emails:
- Initialize new Node.js project in /backend folder
- Install: express, nodemailer, multer, cors, dotenv
- Create POST /api/submit-complaint endpoint:
  * Accept form data with PDF and evidence files
  * Validate file sizes (total < 10MB)
  * Send email using nodemailer with Gmail SMTP
- Email configuration:
  * To: cyberbureau@nepalpolice.gov.np
  * CC: user's email
  * Subject: "Cybercrime Complaint - [Category] - [Name] - [Date]"
  * Body: formal email template
  * Attachments: PDF + evidence files
- Add rate limiting (max 5 submissions per hour per IP)
- Environment variables for SMTP credentials
- Error handling and logging
- Deploy to Vercel/Railway/Render (include deployment config)
```

### Prompt 10.2: Alternative - Setup EmailJS Integration
```
Alternative lightweight solution using EmailJS (no backend needed):
- Sign up for EmailJS account
- Create email template in EmailJS dashboard
- Install @emailjs/react-native in the app
- Create /lib/emailService.ts with:
  * sendComplaint() function
  * Handle file attachments (convert to base64)
  * Template parameters mapping
- Configure email template with:
  * To: cyberbureau@nepalpolice.gov.np
  * Dynamic subject and body
  * Attachment handling (note: EmailJS has 50KB attachment limit)
- Handle API key security
- Implement retry logic for failed sends
- Show progress during email sending
```

---

## Sprint 11: Submission Flow & Success Screen

### Prompt 11.1: Implement Complaint Submission Logic
```
Create complaint submission workflow:
- Create /lib/api/submitComplaint.ts with:
  * Validate all form data one final time
  * Generate PDF from form data
  * Upload evidence files to temporary storage
  * Call backend API or EmailJS to send email
  * Handle response and errors
- Show loading overlay with steps:
  1. "Generating PDF..." (progress bar)
  2. "Preparing attachments..."
  3. "Sending to Cyber Bureau..."
- Implement retry mechanism (up to 3 attempts)
- Handle network errors gracefully
- Store submission locally as draft in case of failure
- Generate unique complaint reference number (timestamp-based)
```

### Prompt 11.2: Build Success/Confirmation Screen
```
Create submission success screen:
- Success checkmark animation (use lottie-react-native)
- Confirmation message: "Your complaint has been submitted successfully!"
- Display complaint reference number in large, copyable text
- Show submitted date and time
- Important notice banner (dismissible):
  * "⚠️ Your complaint has been emailed to the Cyber Bureau."
  * "However, you are required to physically submit original documents..."
  * "...to Cyber Bureau office at Bhotahity, Kathmandu within 7 days."
  * "Keep your reference number safe: [REF-NUMBER]"
- Action buttons:
  * "View PDF" (open saved PDF)
  * "Email me a copy" (resend to user's email)
  * "Download PDF" (save to device)
  * "File Another Complaint"
  * "Go to Home"
- Show contact information card for follow-up
- Save complaint data locally for "My Complaints" section
```

---

## Sprint 12: Draft Saving & Local Storage

### Prompt 12.1: Implement Draft Auto-Save
```
Create draft saving functionality:
- Install expo-secure-store or use AsyncStorage
- Create /lib/storage/draftStorage.ts with:
  * saveDraft() - saves current form state
  * getDrafts() - retrieves all saved drafts
  * deleteDraft() - removes a draft
  * updateDraft() - updates existing draft
- Auto-save form data every 30 seconds
- Save draft when user exits app (use AppState)
- Store drafts with:
  * Unique draft ID
  * Timestamp
  * Form data JSON
  * Evidence file URIs
  * Current step number
- Show "Draft saved" indicator in UI
- Max 5 drafts per device (delete oldest)
```

### Prompt 12.2: Create Draft Management Screen
```
Build draft management UI:
- Create app/drafts.tsx screen
- Show list of saved drafts with:
  * Draft created date
  * Crime category
  * Completion percentage (which steps filled)
  * Preview of complainant name
- Actions for each draft:
  * "Continue" - resume from last step
  * "Delete" - remove draft with confirmation
- Empty state: "No saved drafts"
- Add "Saved Drafts" link in home screen
- Handle expired drafts (older than 30 days)
```

---

## Sprint 13: Additional Screens & Features

### Prompt 13.1: Build About/Legal Information Screen
```
Create comprehensive About screen:
- App information section:
  * App version and build number
  * Purpose of the app
  * Privacy policy link
  * Terms of use
- Legal References section with expandable cards:
  * Electronic Transactions Act (ETA), 2063 - Sections 47-51
  * Each section explained in simple terms:
    - Section 47: Hacking, harassment, hate speech
    - Section 48: Publishing illegal/obscene content
    - Section 49: Damage to computer/network systems
    - Section 50: Identity theft, email fraud
    - Section 51: Other offenses
  * National Penal Code, 2074 - Section 300
- Contact Information card:
  * Nepal Police Cyber Bureau
  * Location: Bhotahity, Kathmandu, Nepal
  * Email: cyberbureau@nepalpolice.gov.np
  * Phone: +977-01-5319044
  * 24/7 Duty Officer: 9851286770
  * SMS Tip Line: 1111
  * Fax: 1100
- Each contact should be clickable (call/email/map)
- FAQ section for common questions
```

### Prompt 13.2: Implement My Complaints History
```
Create My Complaints screen to track submitted complaints:
- Store submitted complaints locally with:
  * Complaint reference number
  * Submission date
  * Crime category
  * Status (Submitted, Under Review, etc.)
  * PDF file URI
- Display complaints in chronological list (newest first)
- Each complaint card shows:
  * Reference number (large, bold)
  * Crime category with icon
  * Submission date
  * Status badge
  * "View Details" button
- Complaint detail modal:
  * Full complaint summary
  * "View PDF" button
  * "Contact Cyber Bureau" quick action
  * "Share" button
- Empty state: "No complaints filed yet"
- Search/filter by date or category
```

### Prompt 13.3: Add Help & FAQ Screen
```
Create Help screen with common questions:
- FAQ accordion with questions like:
  * "What is considered a cybercrime in Nepal?"
  * "How long does investigation take?"
  * "What evidence should I collect?"
  * "Can I file anonymously?"
  * "What happens after I submit?"
  * "How do I check complaint status?"
  * "What if I made a mistake in my complaint?"
- Quick Action buttons:
  * "Call Cyber Bureau" (9851286770)
  * "Send SMS Report" (1111)
  * "Email Bureau" (opens email client)
- Tips section: "How to collect digital evidence"
- Safety tips: "Protect yourself online"
- Link to video tutorials (YouTube)
```

---

## Sprint 14: Notifications & Emergency Features

### Prompt 14.1: Add Emergency Contact Banner
```
Implement emergency features:
- Create persistent emergency banner component
- Show on home screen and all form steps
- Banner content:
  * "🚨 EMERGENCY? Call Cyber Bureau 24/7"
  * Large call button: 9851286770
  * Alternative: "Report via SMS: 1111"
- Make banner dismissible but reappear on app restart
- Direct call functionality (use Linking.openURL)
- Emergency reporting note:
  * "For active threats, ongoing attacks, or immediate danger"
  * "Call instead of filling form"
- Track emergency call attempts (analytics)
```

### Prompt 14.2: Setup Local Notifications
```
Implement local notifications:
- Install expo-notifications
- Setup notification permissions request
- Create notification for:
  * Draft auto-save confirmation
  * Reminder to complete incomplete draft (24 hours after save)
  * Reminder to physically submit documents (after email submission)
  * "7 days remaining" alert for physical submission
- Configure notification channels
- Handle notification taps (deep linking)
- Allow users to disable reminders in settings
```

---

## Sprint 15: Testing & Polish

### Prompt 15.1: Add Form Validation Edge Cases
```
Enhance validation and error handling:
- Add comprehensive validation for:
  * Nepal phone number format (98XXXXXXXX)
  * Citizenship number format
  * Age validation (must be 18+ unless guardian)
  * Email format with common Nepali domains
  * District/province matching
  * Transaction amount (reasonable limits)
- Custom error messages in both languages
- Field-level validation on blur
- Form-level validation before step navigation
- Show summary of errors at top of form
- Prevent navigation to next step if errors exist
- Handle special characters in Nepali text fields
```

### Prompt 15.2: Implement Loading States & Error Handling
```
Add proper loading states throughout the app:
- Create reusable loading components:
  * Spinner with message
  * Skeleton screens for lists
  * Progress bars for file uploads
  * Shimmer effect for cards
- Handle all error states:
  * Network errors with retry button
  * File upload failures
  * PDF generation errors
  * Email sending failures
  * Invalid form data
- User-friendly error messages (translated)
- Error logging (Sentry or similar)
- Offline mode detection and graceful degradation
- Toast notifications for success/error feedback
```

### Prompt 15.3: Add Accessibility Features
```
Enhance app accessibility:
- Add proper accessibility labels to all interactive elements
- Implement screen reader support (accessibilityLabel, accessibilityHint)
- Keyboard navigation for form inputs
- High contrast mode support
- Font size scaling support (respect device settings)
- Focus management for form fields
- Error announcements for screen readers
- Alternative text for images and icons
- Touch target sizes (minimum 44x44)
- Test with React Native Accessibility tools
```

---

## Sprint 16: Performance & Optimization

### Prompt 16.1: Optimize Image and File Handling
```
Optimize file operations:
- Implement image compression before upload:
  * Use expo-image-manipulator
  * Compress to 80% quality
  * Resize large images to max 1920px width
- Lazy load images with placeholder
- Cache file thumbnails
- Implement file upload queue (process one by one)
- Show upload progress for each file
- Cancel ongoing uploads if user navigates back
- Clean up temporary files on app exit
- Optimize PDF generation performance
```

### Prompt 16.2: Code Splitting & Bundle Optimization
```
Optimize app bundle size and performance:
- Implement code splitting with Expo Router
- Lazy load screens and components
- Remove unused dependencies (analyze with expo-bundle-visualizer)
- Optimize images in assets (compress, use WebP)
- Enable Hermes engine for Android
- Configure metro bundler for better tree-shaking
- Minimize JavaScript bundle size
- Use React.memo for expensive components
- Implement proper key props for lists
- Profile with React DevTools and Flipper
```

---

## Sprint 17: Security & Privacy

### Prompt 17.1: Implement Data Security
```
Add security measures:
- Encrypt sensitive data in local storage:
  * Use expo-secure-store for personal information
  * Encrypt complaint drafts
  * Store credentials securely
- Sanitize all form inputs (prevent XSS)
- Validate file types strictly (check MIME types)
- Implement rate limiting on submission
- Add CAPTCHA before submission (optional)
- Secure API endpoints with authentication
- Use HTTPS for all network requests
- Implement certificate pinning
- Clear sensitive data from memory after submission
```

### Prompt 17.2: Add Privacy Policy & Consent
```
Implement privacy compliance:
- Create privacy policy screen with:
  * Data collection explanation
  * How data is used and stored
  * Data retention policy
  * User rights (access, delete, etc.)
  * Contact for privacy concerns
- Show privacy consent on first app launch
- Required acceptance before using app
- "Privacy Settings" screen with:
  * Toggle for analytics collection
  * Toggle for crash reporting
  * Toggle for notifications
  * Clear local data button
- GDPR-style data export feature
- Allow users to request data deletion
```

---

## Sprint 18: Deployment & Distribution

### Prompt 18.1: Prepare for App Store Deployment
```
Prepare iOS app for App Store:
- Update app.json with production config:
  * Bundle identifier: com.nepalpolice.cyberbureau
  * App version and build number
  * App icon (1024x1024) with Nepal Police branding
  * Splash screen assets for all sizes
- Create iOS app in App Store Connect
- Setup app description (English & Nepali)
- Screenshots for all device sizes
- Privacy policy URL
- Support URL and email
- Age rating (17+ due to crime reporting)
- Configure code signing
- Build production IPA with EAS Build
- Test on TestFlight before submission
```

### Prompt 18.2: Prepare for Google Play Deployment
```
Prepare Android app for Google Play:
- Update app.json for Android:
  * Package name: com.nepalpolice.cyberbureau
  * Version code and name
  * Adaptive icon for Android
  * Permissions (camera, storage, internet)
- Create app listing in Google Play Console
- App description (English & Nepali)
- Screenshots for phone and tablet
- Feature graphic and promotional images
- Content rating questionnaire
- Privacy policy link
- Configure app signing
- Build production APK/AAB with EAS Build
- Internal testing track first
- Closed beta with 20+ testers
- Production release with staged rollout
```

### Prompt 18.3: Setup Analytics & Monitoring
```
Implement analytics and error tracking:
- Install expo-firebase-analytics or Amplitude
- Track key events:
  * App opens and sessions
  * Complaint started vs. completed (conversion funnel)
  * Form abandonment (which step users leave)
  * Evidence upload success rate
  * PDF generation success rate
  * Email submission success rate
  * Emergency call usage
  * Language preference
- Setup Sentry for crash reporting
- Track API errors and network failures
- Setup performance monitoring
- Create analytics dashboard for Nepal Police
- Privacy-compliant (anonymize PII)
```

---

## Sprint 19: Additional Features (Optional)

### Prompt 19.1: Add Complaint Status Tracking (Backend Required)
```
Implement live complaint status tracking:
- Requires backend API with database
- Create endpoints:
  * POST /api/complaints - submit complaint
  * GET /api/complaints/:id - get status
  * PUT /api/complaints/:id/status - update status (admin only)
- Status workflow:
  * Submitted → Under Review → Investigation → Resolved/Closed
- Push notifications for status updates
- Status history timeline in app
- Allow users to check status with reference number
- Admin dashboard (web) for Cyber Bureau staff
- Authentication for status updates
```

### Prompt 19.2: Add Anonymous Reporting Mode
```
Implement anonymous complaint feature:
- Add "Report Anonymously" toggle on home screen
- Skip complainant personal details (make optional)
- Generate random complaint ID
- Still require: incident details, evidence, description
- Modified PDF template without personal info
- Email from anonymous@cyberbureau.gov.np (if supported)
- Warning: "Anonymous reports have limited follow-up"
- SMS alternative suggestion (1111)
- Secure submission with no tracking
- No local storage of anonymous reports
```

### Prompt 19.3: Add Multi-language Support (Beyond English/Nepali)
```
Extend language support:
- Add more languages:
  * Hindi (for Indian tourists)
  * Chinese (for Chinese nationals in Nepal)
  * Newari (local language)
- Update i18n configuration
- Translate all UI strings
- Translate crime categories
- Translate PDF template
- Language selector with flags
- Persist language preference
- Handle RTL languages if needed
```

---

## Sprint 20: Final Testing & Launch

### Prompt 20.1: End-to-End Testing Suite
```
Create comprehensive test suite:
- Unit tests for:
  * Validation schemas (Zod)
  * Utility functions
  * API calls
  * PDF generation
- Integration tests:
  * Form submission flow
  * Draft saving and loading
  * File upload and compression
  * Email sending
- E2E tests with Detox:
  * Complete complaint submission flow
  * Navigation between screens
  * Form validation errors
  * Emergency call functionality
- Accessibility testing
- Performance testing
- Test on multiple devices (iOS & Android)
- Test in different Nepal networks (NTC, Ncell)
```

### Prompt 20.2: User Acceptance Testing Preparation
```
Prepare for UAT with Nepal Police:
- Create testing guide for Cyber Bureau staff
- Setup beta testing group (TestFlight/Google Play)
- Prepare demo account with sample data
- Create feedback collection form
- Document known issues and limitations
- Schedule testing sessions
- Prepare training materials
- Video walkthrough of all features
- Troubleshooting guide
- Feedback incorporation plan
```

### Prompt 20.3: Launch Checklist & Marketing
```
Pre-launch checklist:
- [ ] All features tested and working
- [ ] App Store and Play Store listings ready
- [ ] Privacy policy and terms published
- [ ] Backend API deployed and stable
- [ ] Email delivery tested to cyberbureau@nepalpolice.gov.np
- [ ] Analytics and monitoring configured
- [ ] Support email setup
- [ ] Press release prepared (English & Nepali)
- [ ] Social media assets created
- [ ] Launch announcement coordinated with Nepal Police
- [ ] Support documentation published
- [ ] Emergency contact numbers verified
- [ ] Backup plan for high-traffic scenarios
- [ ] App review response team ready
- [ ] Post-launch monitoring plan
```

---

## How to Use These Prompts with sprintkit-ai

1. **Sequential Execution**: Run prompts in order for dependencies
2. **Parallel Execution**: Sprints 1.1-1.3 can run in parallel, same with UI components
3. **Skip Optional**: Sprints 19.x are optional enhancements
4. **Iterate**: Refine each feature based on feedback before moving to next sprint

## Command Example
```bash
# Using sprintkit-ai (assuming you have it configured)
npx sprintkit-ai run --prompt "$(cat SPRINT_PROMPTS.md | grep -A 20 'Prompt 1.1')"
```

## Estimated Timeline
- **Sprints 1-6**: Core infrastructure & forms (2-3 weeks)
- **Sprints 7-12**: File handling, PDF, submission (2-3 weeks)
- **Sprints 13-15**: Additional features & polish (1-2 weeks)
- **Sprints 16-18**: Optimization & deployment (1-2 weeks)
- **Sprints 19-20**: Optional features & launch (1 week)

**Total**: 7-11 weeks for full development

---

## Dependencies Summary
```json
{
  "core": [
    "expo", "expo-router", "react-native", "typescript",
    "react-hook-form", "zod", "@hookform/resolvers",
    "nativewind", "react-native-paper"
  ],
  "i18n": ["i18next", "react-i18next", "expo-localization"],
  "files": ["expo-document-picker", "expo-image-picker", "expo-image-manipulator"],
  "pdf": ["expo-print", "expo-sharing"],
  "storage": ["expo-secure-store", "@react-native-async-storage/async-storage"],
  "email": ["@emailjs/react-native", "OR custom backend with nodemailer"],
  "notifications": ["expo-notifications"],
  "analytics": ["expo-firebase-analytics", "@sentry/react-native"],
  "animations": ["lottie-react-native"]
}
```

Good luck with your development! 🚀
