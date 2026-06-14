// Nepal Administrative Data
export const provinces = [
  'Koshi',
  'Madhesh',
  'Bagmati',
  'Gandaki',
  'Lumbini',
  'Karnali',
  'Sudurpashchim'
];

export const districts: Record<string, string[]> = {
  'Koshi': [
    'Bhojpur', 'Dhankuta', 'Ilam', 'Jhapa', 'Khotang', 'Morang',
    'Okhaldhunga', 'Panchthar', 'Sankhuwasabha', 'Solukhumbu',
    'Sunsari', 'Taplejung', 'Terhathum', 'Udayapur'
  ],
  'Madhesh': [
    'Bara', 'Dhanusha', 'Mahottari', 'Parsa', 'Rautahat',
    'Saptari', 'Sarlahi', 'Siraha'
  ],
  'Bagmati': [
    'Bhaktapur', 'Chitwan', 'Dhading', 'Dolakha', 'Kathmandu',
    'Kavrepalanchok', 'Lalitpur', 'Makwanpur', 'Nuwakot',
    'Ramechhap', 'Rasuwa', 'Sindhuli', 'Sindhupalchok'
  ],
  'Gandaki': [
    'Baglung', 'Gorkha', 'Kaski', 'Lamjung', 'Manang',
    'Mustang', 'Myagdi', 'Nawalpur', 'Parbat', 'Syangja', 'Tanahun'
  ],
  'Lumbini': [
    'Arghakhanchi', 'Banke', 'Bardiya', 'Dang', 'Gulmi',
    'Kapilvastu', 'Palpa', 'Parasi', 'Pyuthan', 'Rolpa',
    'Rukum East', 'Rupandehi'
  ],
  'Karnali': [
    'Dailekh', 'Dolpa', 'Humla', 'Jajarkot', 'Jumla',
    'Kalikot', 'Mugu', 'Rukum West', 'Salyan', 'Surkhet'
  ],
  'Sudurpashchim': [
    'Achham', 'Baitadi', 'Bajhang', 'Bajura', 'Dadeldhura',
    'Darchula', 'Doti', 'Kailali', 'Kanchanpur'
  ]
};

export const crimeCategories = [
  'Online Financial Fraud (QR/Fake Seller)',
  'Phishing / Fake Website',
  'Social Media Account Hacking',
  'Unauthorized Device/System Access',
  'Cyberbullying / Online Harassment',
  'Sextortion',
  'Non-consensual Image/Video Sharing',
  'Defamation / Fake Profile',
  'Identity Theft',
  'Obscene Content Publication',
  'Malware / Virus Attack',
  'Fake Loan App',
  'Online Blackmail',
  'Hate Speech',
  'Other'
];

export const platforms = [
  'Facebook',
  'Instagram',
  'TikTok',
  'YouTube',
  'WhatsApp',
  'Viber',
  'Telegram',
  'Email',
  'Website/URL',
  'Mobile Banking App',
  'eSewa',
  'Khalti',
  'ConnectIPS',
  'Phone Call/SMS',
  'Other'
];

export const transactionMethods = [
  'eSewa',
  'Khalti',
  'ConnectIPS',
  'Mobile Banking',
  'Bank Transfer',
  'Cash App / Other'
];

export const idTypes = [
  'Citizenship',
  'National ID',
  'Passport',
  'Birth Certificate'
];

export const genders = ['Male', 'Female', 'Other'];
