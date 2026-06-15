Master Prompt: Nepal Cyber Bureau Complaint App (React Native Expo)
Project Overview
Build a React Native Expo app that allows Nepali citizens to report cybercrime by filling out a digital form, which automatically generates a formally structured PDF complaint letter and emails it to the Nepal Police Cyber Bureau at cyberbureau@nepalpolice.gov.np.

Tech Stack

Framework: React Native with Expo (SDK 51+)
Navigation: Expo Router (file-based routing)
PDF Generation: react-native-html-to-pdf or expo-print + expo-sharing
Email Sending: Backend API (Node.js/Express) or a service like EmailJS / Resend / SendGrid (since React Native cannot send emails directly)
Form State: React Hook Form + Zod validation
UI: NativeWind (Tailwind for RN) or React Native Paper
File Picker (evidence): expo-document-picker + expo-image-picker
Storage (drafts): expo-secure-store or AsyncStorage
Language toggle: i18n with i18next + react-i18next (English / Nepali)


App Screens & Flow
Splash Screen
    ↓
Home Screen (What is Cyber Bureau? + CTA: "File a Complaint")
    ↓
Step 1: Complainant Information
    ↓
Step 2: Incident Details
    ↓
Step 3: Suspect Information (optional)
    ↓
Step 4: Financial Loss Details (conditional)
    ↓
Step 5: Evidence Upload
    ↓
Step 6: Review & Confirm
    ↓
PDF Generation Screen (preview)
    ↓
Submission Screen (email sent confirmation)

Screen 1: Complainant Information
Fields:
FieldTypeRequiredValidationFull Name (पूरा नाम)TextYesMin 2 charsDate of BirthDate PickerYesMust be 18+ (or allow minors with guardian)GenderDropdownYesMale / Female / OtherCitizenship Number / National ID / PassportTextYesID TypeDropdownYesCitizenship / National ID / Passport / Birth CertificatePermanent Address - ProvinceDropdownYesAll 7 provincesPermanent Address - DistrictDropdownYesFiltered by provincePermanent Address - Municipality/VDCTextYesWard NumberNumberYesTemporary Address (if different)TextNoPhone NumberTextYesNepal format: 98XXXXXXXXEmail AddressEmailYesValid emailOccupationTextNo

Screen 2: Incident Details
Fields:
FieldTypeRequiredDate of IncidentDate PickerYesTime of IncidentTime PickerNoCrime CategoryDropdown (see list below)YesPlatform / MediumDropdown + Other textYesIncident DescriptionLong Text (min 100 chars)YesIs the incident still ongoing?Toggle (Yes/No)YesHave you reported this elsewhere?ToggleYesIf yes, where?TextConditional
Crime Categories (Dropdown):

Online Financial Fraud (QR scam, fake seller)
Phishing / Fake Website
Social Media Account Hacking
Unauthorized Access to Device/System
Cyberbullying / Online Harassment
Sextortion
Non-consensual Image/Video Sharing
Defamation / Fake Profile Creation
Identity Theft
Obscene Content Publication
Malware / Virus Attack
Fake Loan App
Online Blackmail
Hate Speech / Morally Objectionable Content
Other (specify)

Platform / Medium Dropdown:

Facebook
Instagram
TikTok
YouTube
WhatsApp
Viber
Telegram
Email
Website / URL
Mobile Banking App
eSewa
Khalti
ConnectIPS
Phone Call / SMS
Other (specify)


Screen 3: Suspect Information (Optional)
FieldTypeSuspect's Full Name (if known)TextSuspect's Phone NumberTextSuspect's EmailEmailSuspect's Social Media URL/UsernameTextSuspect's Address (if known)TextAny other identifying informationLong Text

Screen 4: Financial Loss Details (Show only if crime category is financial)
FieldTypeRequiredAmount Lost (NPR)NumberYesDate of TransactionDate PickerYesTransaction MethodDropdownYesTransaction ID / Reference NumberTextYesBank / Wallet NameTextYesRecipient Account/Number (scammer's)TextNo
Transaction Method Dropdown:

eSewa
Khalti
ConnectIPS
Mobile Banking (specify bank)
Bank Transfer
Cash App / Other


Screen 5: Evidence Upload

Allow upload of up to 10 files
Accepted types: JPG, PNG, PDF, MP4, MP3
Max file size per file: 5MB
Show thumbnail preview for images
Label each file (e.g., "Screenshot 1", "Transaction Record")
Important note to user: "Please ensure screenshots contain timestamps and profile names. Screenshots without metadata may be rejected."


Screen 6: Review & Confirm

Show full summary of all entered data in a read-only card layout
Allow user to go back and edit any section
Checkbox: "I confirm that all the information provided above is true and correct to the best of my knowledge."
Checkbox: "I understand that providing false information is a punishable offense under Nepali law."
Submit Button: "Generate PDF & Submit Complaint"


PDF Generation Spec
Generate a formal Nepali complaint letter using expo-print (HTML → PDF). The letter must follow this exact structure:
Header:
श्रीमान् प्रमुख ज्यू
साइबर ब्यूरो, नेपाल प्रहरी
भोटाहिटी, काठमाडौं, नेपाल

मिति (Date): [DD/MM/YYYY in Nepali calendar BS or AD]

विषय: साइबर अपराध सम्बन्धी उजुरी दर्ता गराउने बारे
Subject: Complaint Regarding Cybercrime
Body Sections:

Complainant Details — Name, address, citizenship no., phone, email
Nature of Incident — Category, date/time, platform, description
Suspect Details (if provided)
Financial Loss (if applicable) — Amount, transaction ID, method
Evidence List — Numbered list of attached evidence files
Prayer/Request Section:

अतः माथि उल्लेखित साइबर अपराधको सम्बन्धमा कानुन बमोजिम 
आवश्यक अनुसन्धान गरी दोषीलाई कारबाही गरिपाऊँ भनी यो 
उजुरी पेश गरेको छु / छु।

This complaint is filed requesting the Cyber Bureau to investigate 
the above-mentioned cybercrime and take necessary legal action 
against the perpetrator(s) under the Electronic Transactions Act, 
2063 and other applicable laws of Nepal.

Footer:

निवेदक / Complainant:
नाम / Name: _______________
ठेगाना / Address: _______________
सम्पर्क / Contact: _______________
दस्तखत / Signature: _______________
मिति / Date: _______________
PDF Styling:

Font: Use a Devanagari-compatible font (Noto Sans Devanagari)
Load it via Google Fonts inside the HTML string passed to expo-print
Letter size: A4
Margins: 2.5cm all sides
Include a header with Nepal Police logo (fetch from URL or bundle as base64)
Professional letterhead style


Email Submission Spec
Since React Native cannot send emails directly, use a backend endpoint or EmailJS:
Primary Recipient:

cyberbureau@nepalpolice.gov.np

CC:

User's own email (entered in Step 1)

Email Subject:
Cybercrime Complaint - [Crime Category] - [Complainant Name] - [Date]
Email Body:
Dear Cyber Bureau,

Please find attached a formal cybercrime complaint filed through the 
Nepal Cyber Crime Reporting App.

Complainant: [Name]
Category: [Crime Category]
Date of Incident: [Date]
Platform: [Platform]

The complainant has been notified at [user email] with a copy of this complaint.

IMPORTANT: The complainant has been advised to physically submit 
original documents to the Cyber Bureau within 7 days as required.

This email was generated automatically.
Attachments:

The generated PDF complaint letter
All uploaded evidence files (if total size < 10MB — show warning if exceeded)


Important Notices to Display In-App
Display these as dismissible banners or info cards at key points:

On Home Screen:

"For emergencies or if you are under active attack, call the Cyber Bureau Duty Officer directly: +977-01-5319044 or 9851286770 (24/7)"


After Submission:

"⚠️ Your complaint has been emailed to the Cyber Bureau. However, you are required to physically submit original documents and evidence to the Cyber Bureau office at Bhotahity, Kathmandu within 7 days. Keep your complaint reference number safe."


On Evidence Screen:

"40% of complaints are rejected due to insufficient evidence. Ensure screenshots include timestamps and profile names."


Anonymous Reporting Note:

"You may also report anonymously by sending an SMS to 1111 or emailing without your real name. However, follow-up and investigation may be limited."




Legal References to Include (About Screen)
LawRelevant SectionsElectronic Transactions Act (ETA), 2063Sections 47–51Section 47Hacking, harassment, hate speech, content against public moralitySection 48Publishing illegal/obscene contentSection 49Damage to computer/network systemsSection 50Identity theft, email fraudSection 51Other offensesNational Penal Code, 2074Section 300 (digital threats), surveillance, privacy

Cyber Bureau Contact Info (Hardcode)
Nepal Police Cyber Bureau
Location: Bhotahity, Kathmandu, Nepal
Email: cyberbureau@nepalpolice.gov.np
Phone: +977-01-5319044
Mobile/Duty Officer (24/7): 9851286770
SMS Tip Line: 1111
Fax: 1100

