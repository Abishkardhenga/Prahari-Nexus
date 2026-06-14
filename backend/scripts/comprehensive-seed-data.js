const fs = require('fs').promises;
const path = require('path');

/**
 * Comprehensive Seed Data - 75 fraud cases
 * Categories: Cybercrime, Job Scams, Online Scams, Order Scams, Banking Fraud
 * ~20% linked cases (15-20 cases with shared entities)
 */

const comprehensiveComplaints = [
  // ========== CYBERCRIME CLUSTER 1: Banking Phishing Ring ==========
  {
    id: 'c1718264400001',
    title: 'Bank Account Phishing via SMS',
    description: 'Received SMS from +977-9841234567 claiming to be Nabil Bank. Person named Rajesh Thapa called asking for OTP. Lost Rs 85,000 from account 01-12-345678-9001 to fraudulent account 11-22-334455-6677.',
    district: 'Kathmandu',
    createdAt: '2024-06-01T10:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Rajesh Thapa' },
      { type: 'phone', value: '+977-9841234567' },
      { type: 'account', value: '01-12-345678-9001' },
      { type: 'account', value: '11-22-334455-6677' },
      { type: 'bank', value: 'Nabil Bank' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400002',
    title: 'Credit Card Fraud Alert',
    description: 'Someone from Nabil Bank called me, person named Rajesh Thapa (+977-9841234567) asked to verify my credit card details. Unauthorized transactions of Rs 45,000 appeared on my statement.',
    district: 'Lalitpur',
    createdAt: '2024-06-02T14:20:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Rajesh Thapa' },
      { type: 'phone', value: '+977-9841234567' },
      { type: 'bank', value: 'Nabil Bank' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400003',
    title: 'OTP Scam - Nabil Bank',
    description: 'Got call from +977-9841234567 saying my account was blocked. They transferred Rs 120,000 to account 11-22-334455-6677. The caller knew my account details.',
    district: 'Bhaktapur',
    createdAt: '2024-06-03T09:15:00.000Z',
    extractedEntities: [
      { type: 'phone', value: '+977-9841234567' },
      { type: 'account', value: '11-22-334455-6677' },
      { type: 'bank', value: 'Nabil Bank' }
    ],
    needsManualReview: false
  },

  // ========== CYBERCRIME CLUSTER 2: Social Media Hacking ==========
  {
    id: 'c1718264400004',
    title: 'Facebook Account Hacking and Extortion',
    description: 'My Facebook account was hacked. Someone named Sita Sharma contacted my friends from my account asking for money. The hacker used phone +977-9823456789 and asked for payments to eSewa account 9823456789.',
    district: 'Pokhara',
    createdAt: '2024-06-04T16:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sita Sharma' },
      { type: 'phone', value: '+977-9823456789' },
      { type: 'account', value: '9823456789' },
      { type: 'organization', value: 'eSewa' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400005',
    title: 'Instagram Scam - Fake Product Sale',
    description: 'Contacted Sita Sharma on Instagram for iPhone. Paid Rs 65,000 to eSewa 9823456789 but never received product. Phone +977-9823456789 is now switched off.',
    district: 'Kathmandu',
    createdAt: '2024-06-05T11:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sita Sharma' },
      { type: 'phone', value: '+977-9823456789' },
      { type: 'account', value: '9823456789' },
      { type: 'organization', value: 'eSewa' }
    ],
    needsManualReview: false
  },

  // ========== JOB SCAM CLUSTER 1: Foreign Employment Fraud ==========
  {
    id: 'c1718264400006',
    title: 'Gulf Job Scam - Fake Employment',
    description: 'Mr. Hari Prasad (+977-9812345678) from Global Manpower Services promised Dubai job. Paid Rs 150,000 to Himalayan Bank account 33-44-556677-8899. No visa received, office is now closed.',
    district: 'Chitwan',
    createdAt: '2024-06-06T08:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Hari Prasad' },
      { type: 'phone', value: '+977-9812345678' },
      { type: 'account', value: '33-44-556677-8899' },
      { type: 'bank', value: 'Himalayan Bank' },
      { type: 'organization', value: 'Global Manpower Services' },
      { type: 'location', value: 'Dubai' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400007',
    title: 'Korea Job Fraud - Document Fee Scam',
    description: 'Hari Prasad from Global Manpower Services took Rs 200,000 for Korea factory job. Paid to account 33-44-556677-8899 at Himalayan Bank. Contact +977-9812345678 unreachable after 3 months.',
    district: 'Dharan',
    createdAt: '2024-06-07T13:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Hari Prasad' },
      { type: 'phone', value: '+977-9812345678' },
      { type: 'account', value: '33-44-556677-8899' },
      { type: 'bank', value: 'Himalayan Bank' },
      { type: 'organization', value: 'Global Manpower Services' },
      { type: 'location', value: 'Korea' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400008',
    title: 'Malaysia Employment Scam',
    description: 'Saw ad for Malaysia job from Global Manpower Services. Person named Hari Prasad collected Rs 175,000 processing fee to Himalayan Bank account 33-44-556677-8899. Fake documents provided.',
    district: 'Hetauda',
    createdAt: '2024-06-08T10:20:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Hari Prasad' },
      { type: 'phone', value: '+977-9812345678' },
      { type: 'account', value: '33-44-556677-8899' },
      { type: 'bank', value: 'Himalayan Bank' },
      { type: 'organization', value: 'Global Manpower Services' },
      { type: 'location', value: 'Malaysia' }
    ],
    needsManualReview: false
  },

  // ========== JOB SCAM CLUSTER 2: Online Job Fraud ==========
  {
    id: 'c1718264400009',
    title: 'Work from Home Scam - Registration Fee',
    description: 'Advertisement for online data entry job by Digital Ventures Nepal. Manager Ramesh Kumar (+977-9801234567) asked Rs 15,000 registration fee to Khalti account 9801234567. No work assigned after payment.',
    district: 'Kathmandu',
    createdAt: '2024-06-09T15:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Ramesh Kumar' },
      { type: 'phone', value: '+977-9801234567' },
      { type: 'account', value: '9801234567' },
      { type: 'organization', value: 'Digital Ventures Nepal' },
      { type: 'organization', value: 'Khalti' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400010',
    title: 'Fake Freelancing Platform - Training Fee Scam',
    description: 'Digital Ventures Nepal offered freelancing training. Ramesh Kumar demanded Rs 25,000 for course. Paid via Khalti 9801234567. Platform website disappeared after 2 weeks.',
    district: 'Lalitpur',
    createdAt: '2024-06-10T09:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Ramesh Kumar' },
      { type: 'phone', value: '+977-9801234567' },
      { type: 'account', value: '9801234567' },
      { type: 'organization', value: 'Digital Ventures Nepal' },
      { type: 'organization', value: 'Khalti' }
    ],
    needsManualReview: false
  },

  // ========== ONLINE INVESTMENT SCAM CLUSTER ==========
  {
    id: 'c1718264400011',
    title: 'Cryptocurrency Investment Scam',
    description: 'Binod Sharma (+977-9845678901) from Crypto Trade Nepal promised 300% returns in 3 months. Invested Rs 500,000 to NIC Asia Bank account 22-33-445566-7788. Website now shows maintenance mode.',
    district: 'Kathmandu',
    createdAt: '2024-06-11T11:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Binod Sharma' },
      { type: 'phone', value: '+977-9845678901' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'Crypto Trade Nepal' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400012',
    title: 'Binary Trading Fraud',
    description: 'Crypto Trade Nepal representative Binod Sharma convinced me to invest in binary options. Deposited Rs 350,000 to account 22-33-445566-7788 NIC Asia. Cannot withdraw profits, support number +977-9845678901 not responding.',
    district: 'Pokhara',
    createdAt: '2024-06-12T14:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Binod Sharma' },
      { type: 'phone', value: '+977-9845678901' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'Crypto Trade Nepal' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400013',
    title: 'Forex Trading Scam',
    description: 'Invested Rs 400,000 in forex trading through Crypto Trade Nepal. Contact person Binod Sharma (+977-9845678901) promised guaranteed returns. Money sent to NIC Asia account 22-33-445566-7788. All communication stopped.',
    district: 'Butwal',
    createdAt: '2024-06-13T10:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Binod Sharma' },
      { type: 'phone', value: '+977-9845678901' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'Crypto Trade Nepal' }
    ],
    needsManualReview: false
  },

  // ========== E-COMMERCE / ORDER SCAM CLUSTER ==========
  {
    id: 'c1718264400014',
    title: 'Fake Online Store - Electronics Scam',
    description: 'Ordered MacBook Pro from TechDeals Nepal website. Paid Rs 180,000 to Priya Gurung via eSewa 9867543210. Received fake product. Contact +977-9867543210 blocked me.',
    district: 'Kathmandu',
    createdAt: '2024-06-14T12:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Priya Gurung' },
      { type: 'phone', value: '+977-9867543210' },
      { type: 'account', value: '9867543210' },
      { type: 'organization', value: 'TechDeals Nepal' },
      { type: 'organization', value: 'eSewa' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400015',
    title: 'Mobile Phone Scam - TechDeals',
    description: 'TechDeals Nepal advertised iPhone 15 Pro for Rs 95,000. Priya Gurung confirmed order. Paid via eSewa to 9867543210. Received empty box. Website now offline.',
    district: 'Lalitpur',
    createdAt: '2024-06-15T16:20:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Priya Gurung' },
      { type: 'phone', value: '+977-9867543210' },
      { type: 'account', value: '9867543210' },
      { type: 'organization', value: 'TechDeals Nepal' },
      { type: 'organization', value: 'eSewa' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400016',
    title: 'Gaming Console Fraud',
    description: 'Purchased PS5 from TechDeals Nepal for Rs 75,000. Payment made to Priya Gurung eSewa 9867543210. Tracking number was fake. No delivery after 2 months. Phone +977-9867543210 disconnected.',
    district: 'Bhaktapur',
    createdAt: '2024-06-16T11:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Priya Gurung' },
      { type: 'phone', value: '+977-9867543210' },
      { type: 'account', value: '9867543210' },
      { type: 'organization', value: 'TechDeals Nepal' },
      { type: 'organization', value: 'eSewa' }
    ],
    needsManualReview: false
  },

  // ========== ISOLATED CASES (Non-linked) ==========
  {
    id: 'c1718264400017',
    title: 'Lottery Scam Call',
    description: 'Received call claiming I won Rs 10 lakh lottery. Asked to pay Rs 50,000 as processing fee. Suspicious call from unknown number.',
    district: 'Janakpur',
    createdAt: '2024-06-17T09:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400018',
    title: 'Rental Property Advance Scam',
    description: 'Saw apartment listing online. Owner asked for 6 months advance rent of Rs 180,000. After payment, found out property was not for rent. Owner details were fake.',
    district: 'Pokhara',
    createdAt: '2024-06-18T14:15:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400019',
    title: 'Medical Emergency Scam',
    description: 'Got WhatsApp message from unknown person claiming to be distant relative. Asked for Rs 85,000 for emergency surgery. Sent money but later found out it was fake.',
    district: 'Biratnagar',
    createdAt: '2024-06-19T10:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400020',
    title: 'Fake Insurance Agent',
    description: 'Person came to house claiming to be from insurance company. Collected premium of Rs 45,000 but never provided policy documents. Cannot trace the person.',
    district: 'Dhangadhi',
    createdAt: '2024-06-20T13:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== LOAN/FINANCE SCAM CLUSTER ==========
  {
    id: 'c1718264400021',
    title: 'Quick Loan Scam - Processing Fee Fraud',
    description: 'EasyLoan Finance representative Kumar Thapa (+977-9856789012) approved Rs 5 lakh loan. Asked Rs 50,000 processing fee to Standard Chartered account 44-55-667788-9900. Never received loan amount.',
    district: 'Kathmandu',
    createdAt: '2024-06-21T11:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Kumar Thapa' },
      { type: 'phone', value: '+977-9856789012' },
      { type: 'account', value: '44-55-667788-9900' },
      { type: 'bank', value: 'Standard Chartered' },
      { type: 'organization', value: 'EasyLoan Finance' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400022',
    title: 'Personal Loan Fraud - Insurance Fee',
    description: 'Kumar Thapa from EasyLoan Finance said loan approved. Demanded Rs 35,000 insurance fee to account 44-55-667788-9900. Paid but loan never disbursed. Phone +977-9856789012 now says wrong number.',
    district: 'Lalitpur',
    createdAt: '2024-06-22T15:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Kumar Thapa' },
      { type: 'phone', value: '+977-9856789012' },
      { type: 'account', value: '44-55-667788-9900' },
      { type: 'organization', value: 'EasyLoan Finance' }
    ],
    needsManualReview: false
  },

  // ========== MORE CYBERCRIME CASES ==========
  {
    id: 'c1718264400023',
    title: 'SIM Swap Fraud',
    description: 'My mobile number was ported without my knowledge. Bank account linked to number was emptied. Lost Rs 250,000. Suspect insider involvement at telecom company.',
    district: 'Kathmandu',
    createdAt: '2024-06-23T08:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400024',
    title: 'Email Phishing - Company Impersonation',
    description: 'Received email appearing to be from my company CEO asking to transfer funds urgently. Email looked legitimate with company logo. Transferred Rs 350,000 before realizing it was fake.',
    district: 'Kathmandu',
    createdAt: '2024-06-24T10:15:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400025',
    title: 'Online Gaming Account Theft',
    description: 'My Steam gaming account worth Rs 150,000 was stolen. Hacker changed email and sold all items. Suspect phishing link in game chat.',
    district: 'Pokhara',
    createdAt: '2024-06-25T12:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== EDUCATION SCAM CLUSTER ==========
  {
    id: 'c1718264400026',
    title: 'Foreign University Admission Scam',
    description: 'Study Abroad Consultancy by Deepak Rijal (+977-9878901234) promised UK university admission. Paid Rs 450,000 to Mega Bank account 55-66-778899-0011. Got fake admission letter. Office closed permanently.',
    district: 'Kathmandu',
    createdAt: '2024-06-26T09:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Deepak Rijal' },
      { type: 'phone', value: '+977-9878901234' },
      { type: 'account', value: '55-66-778899-0011' },
      { type: 'bank', value: 'Mega Bank' },
      { type: 'organization', value: 'Study Abroad Consultancy' },
      { type: 'location', value: 'UK' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400027',
    title: 'Australia Student Visa Fraud',
    description: 'Deepak Rijal from Study Abroad Consultancy took Rs 550,000 for Australia admission and visa. Money sent to Mega Bank 55-66-778899-0011. Visa rejected, money not refunded. Contact +977-9878901234 blocked.',
    district: 'Pokhara',
    createdAt: '2024-06-27T14:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Deepak Rijal' },
      { type: 'phone', value: '+977-9878901234' },
      { type: 'account', value: '55-66-778899-0011' },
      { type: 'bank', value: 'Mega Bank' },
      { type: 'organization', value: 'Study Abroad Consultancy' },
      { type: 'location', value: 'Australia' }
    ],
    needsManualReview: false
  },

  // ========== MATRIMONIAL SCAM CLUSTER ==========
  {
    id: 'c1718264400028',
    title: 'Marriage Proposal Scam - Gift Money Fraud',
    description: 'Met person on matrimonial site claiming to be from USA. Anita Shrestha (+977-9889012345) asked Rs 125,000 for customs clearance of gift parcel. Paid to Prabhu Bank 66-77-889900-1122. Person disappeared.',
    district: 'Kathmandu',
    createdAt: '2024-06-28T11:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Anita Shrestha' },
      { type: 'phone', value: '+977-9889012345' },
      { type: 'account', value: '66-77-889900-1122' },
      { type: 'bank', value: 'Prabhu Bank' },
      { type: 'location', value: 'USA' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400029',
    title: 'Online Dating Scam - Emergency Money',
    description: 'Connected with Anita Shrestha on dating app. After 2 months, she claimed emergency and asked Rs 200,000. Sent to Prabhu Bank account 66-77-889900-1122. She stopped responding. Number +977-9889012345 switched off.',
    district: 'Lalitpur',
    createdAt: '2024-06-29T16:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Anita Shrestha' },
      { type: 'phone', value: '+977-9889012345' },
      { type: 'account', value: '66-77-889900-1122' },
      { type: 'bank', value: 'Prabhu Bank' }
    ],
    needsManualReview: false
  },

  // ========== PRODUCT/SERVICE SCAMS ==========
  {
    id: 'c1718264400030',
    title: 'Fake Solar Panel Installation',
    description: 'Green Energy Solutions representative sold solar system for Rs 380,000. After installation, system never worked. Company vanished after taking money.',
    district: 'Chitwan',
    createdAt: '2024-06-30T10:00:00.000Z',
    extractedEntities: [
      { type: 'organization', value: 'Green Energy Solutions' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400031',
    title: 'Car Purchase Scam',
    description: 'Found car for sale on social media. Paid Rs 1,500,000 advance. Seller disappeared before document transfer. Police complaint filed but no progress.',
    district: 'Kathmandu',
    createdAt: '2024-07-01T13:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400032',
    title: 'Fake Charity Donation Scam',
    description: 'Received call for earthquake relief donation. Donated Rs 50,000 but later found out organization does not exist. No receipt provided.',
    district: 'Gorkha',
    createdAt: '2024-07-02T09:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== REAL ESTATE SCAM CLUSTER ==========
  {
    id: 'c1718264400033',
    title: 'Land Sale Fraud - Fake Documents',
    description: 'Suresh Karki (+977-9890123456) sold land plot in Kathmandu for Rs 8,500,000. Payment made to Nepal Bank account 77-88-990011-2233. Later discovered land was already sold to someone else. Documents were forged.',
    district: 'Kathmandu',
    createdAt: '2024-07-03T11:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Suresh Karki' },
      { type: 'phone', value: '+977-9890123456' },
      { type: 'account', value: '77-88-990011-2233' },
      { type: 'bank', value: 'Nepal Bank' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400034',
    title: 'Apartment Booking Scam',
    description: 'Suresh Karki advertised apartment in Lalitpur. Paid Rs 1,200,000 booking amount to Nepal Bank 77-88-990011-2233. Builder never existed. Contact +977-9890123456 belongs to different person now.',
    district: 'Lalitpur',
    createdAt: '2024-07-04T14:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Suresh Karki' },
      { type: 'phone', value: '+977-9890123456' },
      { type: 'account', value: '77-88-990011-2233' },
      { type: 'bank', value: 'Nepal Bank' }
    ],
    needsManualReview: false
  },

  // ========== ONLINE SHOPPING SCAMS ==========
  {
    id: 'c1718264400035',
    title: 'AliExpress Replica Scam',
    description: 'Ordered brand products worth Rs 45,000 from suspicious AliExpress-like website. Received counterfeit items. Website disappeared after complaints.',
    district: 'Kathmandu',
    createdAt: '2024-07-05T10:20:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400036',
    title: 'Facebook Marketplace Fraud',
    description: 'Bought laptop for Rs 85,000 through Facebook Marketplace. Met seller in public place but laptop stopped working after 2 days. Seller account deleted.',
    district: 'Pokhara',
    createdAt: '2024-07-06T15:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== TICKET BOOKING SCAMS ==========
  {
    id: 'c1718264400037',
    title: 'Fake Flight Ticket Agency',
    description: 'Travel Mart Nepal agent Bikash Lama (+977-9801234568) offered cheap Dubai tickets. Paid Rs 95,000 to IME Pay 9801234568. Tickets were fake. Denied boarding at airport.',
    district: 'Kathmandu',
    createdAt: '2024-07-07T08:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Bikash Lama' },
      { type: 'phone', value: '+977-9801234568' },
      { type: 'account', value: '9801234568' },
      { type: 'organization', value: 'Travel Mart Nepal' },
      { type: 'organization', value: 'IME Pay' },
      { type: 'location', value: 'Dubai' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400038',
    title: 'Concert Ticket Scam',
    description: 'Bought 4 concert tickets for Rs 25,000 from Bikash Lama via IME Pay 9801234568. Tickets were duplicate. Denied entry at venue. Contact +977-9801234568 blocked me.',
    district: 'Kathmandu',
    createdAt: '2024-07-08T12:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Bikash Lama' },
      { type: 'phone', value: '+977-9801234568' },
      { type: 'account', value: '9801234568' },
      { type: 'organization', value: 'IME Pay' }
    ],
    needsManualReview: false
  },

  // ========== MLMPONZI SCHEME CLUSTER ==========
  {
    id: 'c1718264400039',
    title: 'Pyramid Scheme - Guaranteed Returns',
    description: 'Quick Rich Network by Manoj Adhikari (+977-9812345679) promised 50% monthly returns. Invested Rs 300,000 to Laxmi Bank 88-99-001122-3344. After 3 months, website shutdown. Cannot withdraw.',
    district: 'Pokhara',
    createdAt: '2024-07-09T11:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Manoj Adhikari' },
      { type: 'phone', value: '+977-9812345679' },
      { type: 'account', value: '88-99-001122-3344' },
      { type: 'bank', value: 'Laxmi Bank' },
      { type: 'organization', value: 'Quick Rich Network' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400040',
    title: 'MLM Scam - Product Purchase Requirement',
    description: 'Joined Quick Rich Network through Manoj Adhikari. Bought Rs 150,000 worth products for membership. Cannot sell products. Upline not responding. Phone +977-9812345679 busy always.',
    district: 'Butwal',
    createdAt: '2024-07-10T14:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Manoj Adhikari' },
      { type: 'phone', value: '+977-9812345679' },
      { type: 'organization', value: 'Quick Rich Network' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400041',
    title: 'Investment Club Ponzi Scheme',
    description: 'Quick Rich Network collected Rs 250,000 from me. Manoj Adhikari said funds in international forex trading. Now company closed, money gone. Laxmi Bank account 88-99-001122-3344 frozen.',
    district: 'Chitwan',
    createdAt: '2024-07-11T10:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Manoj Adhikari' },
      { type: 'phone', value: '+977-9812345679' },
      { type: 'account', value: '88-99-001122-3344' },
      { type: 'bank', value: 'Laxmi Bank' },
      { type: 'organization', value: 'Quick Rich Network' }
    ],
    needsManualReview: false
  },

  // ========== HEALTH/MEDICINE SCAMS ==========
  {
    id: 'c1718264400042',
    title: 'Fake Medicine Online Store',
    description: 'Ordered diabetes medicine from online pharmacy. Paid Rs 35,000 but received fake pills. No effect on health. Website now shows under maintenance.',
    district: 'Biratnagar',
    createdAt: '2024-07-12T09:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400043',
    title: 'COVID Treatment Scam',
    description: 'During COVID, someone sold fake Remdesivir injection for Rs 85,000. Patient condition worsened. Later found out medicine was counterfeit.',
    district: 'Kathmandu',
    createdAt: '2024-07-13T13:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== VEHICLE/TRANSPORT SCAMS ==========
  {
    id: 'c1718264400044',
    title: 'Bike Purchase Scam - Stolen Vehicle',
    description: 'Bought motorcycle for Rs 165,000 from seller on social media. After 1 month, police seized bike saying it was stolen. Lost both bike and money.',
    district: 'Dharan',
    createdAt: '2024-07-14T11:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400045',
    title: 'Taxi Service Fraud',
    description: 'Booked airport taxi online. Driver collected Rs 5,000 and disappeared with luggage during bathroom break. Taxi was not registered.',
    district: 'Kathmandu',
    createdAt: '2024-07-15T07:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== UTILITY SCAMS ==========
  {
    id: 'c1718264400046',
    title: 'Electricity Bill Scam Call',
    description: 'Received call claiming to be from NEA threatening to disconnect power. Asked to pay arrears to specific account. Later found bill was already paid. Call was scam.',
    district: 'Lalitpur',
    createdAt: '2024-07-16T10:15:00.000Z',
    extractedEntities: [
      { type: 'organization', value: 'NEA' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400047',
    title: 'Water Bill Fraud',
    description: 'Someone impersonating water authority collected Rs 12,000 saying advance payment required. No receipt provided. Real bill came later.',
    district: 'Bhaktapur',
    createdAt: '2024-07-17T14:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== RELIGIOUS/CHARITY SCAMS ==========
  {
    id: 'c1718264400048',
    title: 'Fake Temple Donation Drive',
    description: 'People came door-to-door collecting for temple construction. Donated Rs 25,000. Later found out temple committee never authorized collection.',
    district: 'Janakpur',
    createdAt: '2024-07-18T09:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400049',
    title: 'Spiritual Guru Scam',
    description: 'Self-proclaimed guru promised to solve family problems. Collected Rs 150,000 for rituals. Nothing changed. Person disappeared after taking money.',
    district: 'Kathmandu',
    createdAt: '2024-07-19T11:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== BUSINESS OPPORTUNITY SCAMS ==========
  {
    id: 'c1718264400050',
    title: 'Franchise Scam - Fake Tea Chain',
    description: 'Invested Rs 850,000 for tea franchise. Santosh Poudel (+977-9823456780) from Tea Hub Nepal collected money for Nepal Investment Bank 99-00-112233-4455. No support provided. Brand not registered.',
    district: 'Kathmandu',
    createdAt: '2024-07-20T10:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Santosh Poudel' },
      { type: 'phone', value: '+977-9823456780' },
      { type: 'account', value: '99-00-112233-4455' },
      { type: 'bank', value: 'Nepal Investment Bank' },
      { type: 'organization', value: 'Tea Hub Nepal' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400051',
    title: 'Restaurant Franchise Fraud',
    description: 'Tea Hub Nepal promised restaurant franchise. Santosh Poudel took Rs 1,200,000 for Nepal Investment Bank account 99-00-112233-4455. Setup never completed. Contact +977-9823456780 unreachable.',
    district: 'Pokhara',
    createdAt: '2024-07-21T13:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Santosh Poudel' },
      { type: 'phone', value: '+977-9823456780' },
      { type: 'account', value: '99-00-112233-4455' },
      { type: 'bank', value: 'Nepal Investment Bank' },
      { type: 'organization', value: 'Tea Hub Nepal' }
    ],
    needsManualReview: false
  },

  // ========== GOVERNMENT IMPERSONATION SCAMS ==========
  {
    id: 'c1718264400052',
    title: 'Fake Government Official - License Renewal',
    description: 'Person claiming to be from Department of Transport called for driving license renewal. Asked Rs 15,000 for fast-track service. Later found out it was scam.',
    district: 'Kathmandu',
    createdAt: '2024-07-22T11:00:00.000Z',
    extractedEntities: [
      { type: 'organization', value: 'Department of Transport' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400053',
    title: 'Passport Fraud - Expedited Processing',
    description: 'Claimed to work at passport office. Took Rs 45,000 for quick passport issuance. Passport never came. Complaint filed but person not traced.',
    district: 'Lalitpur',
    createdAt: '2024-07-23T15:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== SOCIAL MEDIA INFLUENCER SCAMS ==========
  {
    id: 'c1718264400054',
    title: 'Fake Influencer Product Promotion',
    description: 'Instagram influencer promoted weight loss product. Paid Rs 18,000 for 3-month supply. Product was fake, caused health issues. Influencer account deleted.',
    district: 'Kathmandu',
    createdAt: '2024-07-24T10:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400055',
    title: 'YouTube Channel Monetization Scam',
    description: 'Service promised YouTube monetization for Rs 35,000. Nothing happened after payment. Channel still not monetized. Company not responding.',
    district: 'Pokhara',
    createdAt: '2024-07-25T14:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== AGRICULTURE SCAMS ==========
  {
    id: 'c1718264400056',
    title: 'Fake Agricultural Seeds Scam',
    description: 'Bought high-yield seed variety for Rs 75,000. Seeds never germinated. Company AgroTech Solutions disappeared. Lost entire farming season.',
    district: 'Chitwan',
    createdAt: '2024-07-26T09:00:00.000Z',
    extractedEntities: [
      { type: 'organization', value: 'AgroTech Solutions' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400057',
    title: 'Poultry Farm Investment Fraud',
    description: 'Invested Rs 450,000 in cooperative poultry farm. No returns received. Farm does not exist. Organizers absconded with money.',
    district: 'Jhapa',
    createdAt: '2024-07-27T11:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== TECH SUPPORT SCAMS ==========
  {
    id: 'c1718264400058',
    title: 'Microsoft Tech Support Scam',
    description: 'Received call from person claiming Microsoft detected virus on my computer. Gave remote access and paid Rs 25,000. Later found it was scam and data was stolen.',
    district: 'Kathmandu',
    createdAt: '2024-07-28T10:15:00.000Z',
    extractedEntities: [
      { type: 'organization', value: 'Microsoft' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400059',
    title: 'Antivirus Software Scam',
    description: 'Pop-up on laptop said system infected. Called support number, paid Rs 18,000 for fake antivirus. Computer slowed down more after installation.',
    district: 'Lalitpur',
    createdAt: '2024-07-29T13:45:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== PET/ANIMAL SCAMS ==========
  {
    id: 'c1718264400060',
    title: 'Puppy Purchase Scam',
    description: 'Ordered German Shepherd puppy online for Rs 45,000. Sent money but puppy never delivered. Seller stopped responding to messages.',
    district: 'Kathmandu',
    createdAt: '2024-07-30T11:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== ADDITIONAL INVESTMENT SCAMS ==========
  {
    id: 'c1718264400061',
    title: 'Gold Investment Scheme Fraud',
    description: 'Golden Future Investments promised 40% annual returns on gold investment. Manager Rajan Basnet (+977-9834567890) collected Rs 600,000 to Citizen Bank 00-11-223344-5566. Company vanished after 6 months.',
    district: 'Kathmandu',
    createdAt: '2024-08-01T10:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Rajan Basnet' },
      { type: 'phone', value: '+977-9834567890' },
      { type: 'account', value: '00-11-223344-5566' },
      { type: 'bank', value: 'Citizen Bank' },
      { type: 'organization', value: 'Golden Future Investments' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400062',
    title: 'Diamond Trading Scam',
    description: 'Rajan Basnet from Golden Future Investments offered diamond trading opportunity. Invested Rs 750,000 to Citizen Bank 00-11-223344-5566. Office locked, phones +977-9834567890 disconnected.',
    district: 'Pokhara',
    createdAt: '2024-08-02T14:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Rajan Basnet' },
      { type: 'phone', value: '+977-9834567890' },
      { type: 'account', value: '00-11-223344-5566' },
      { type: 'bank', value: 'Citizen Bank' },
      { type: 'organization', value: 'Golden Future Investments' }
    ],
    needsManualReview: false
  },

  // ========== RENTAL SCAMS ==========
  {
    id: 'c1718264400063',
    title: 'Room Rental Advance Scam',
    description: 'Paid 3 months advance rent of Rs 60,000 for room near college. Owner took money and disappeared. Room was already rented to someone else.',
    district: 'Kathmandu',
    createdAt: '2024-08-03T09:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400064',
    title: 'Office Space Scam',
    description: 'Rented office space for business. Paid Rs 250,000 as deposit. After 2 weeks, real owner showed up saying property was illegally rented.',
    district: 'Lalitpur',
    createdAt: '2024-08-04T11:15:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== LUXURY GOODS SCAMS ==========
  {
    id: 'c1718264400065',
    title: 'Fake Luxury Watch Sale',
    description: 'Bought Rolex watch from online seller for Rs 285,000. Watch was counterfeit. Seller disappeared after sale. Cannot trace the person.',
    district: 'Kathmandu',
    createdAt: '2024-08-05T15:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400066',
    title: 'Designer Bag Scam',
    description: 'Ordered designer handbag for Rs 95,000 from Instagram seller. Received fake item worth maybe Rs 2,000. Seller account deleted immediately.',
    district: 'Pokhara',
    createdAt: '2024-08-06T12:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== SERVICE SCAMS ==========
  {
    id: 'c1718264400067',
    title: 'Web Development Scam',
    description: 'Hired developer for company website. Paid Rs 125,000 advance. Developer disappeared after 2 weeks with no deliverable. Domain and hosting also not purchased.',
    district: 'Kathmandu',
    createdAt: '2024-08-07T10:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400068',
    title: 'Event Management Fraud',
    description: 'Booked event management company for wedding. Paid Rs 350,000 advance. Company disappeared 1 week before event. Had to arrange everything last minute.',
    district: 'Chitwan',
    createdAt: '2024-08-08T13:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== FINAL LINKED CASES ==========
  {
    id: 'c1718264400069',
    title: 'Visa Processing Scam - Multiple Countries',
    description: 'Visa World Nepal by Kamal Nepal (+977-9845678902) promised Japan work visa. Paid Rs 380,000 to Everest Bank 11-22-334455-6699. Visa rejected, no refund. Office closed.',
    district: 'Kathmandu',
    createdAt: '2024-08-09T11:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Kamal Nepal' },
      { type: 'phone', value: '+977-9845678902' },
      { type: 'account', value: '11-22-334455-6699' },
      { type: 'bank', value: 'Everest Bank' },
      { type: 'organization', value: 'Visa World Nepal' },
      { type: 'location', value: 'Japan' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400070',
    title: 'Canada Visa Fraud',
    description: 'Kamal Nepal from Visa World Nepal took Rs 520,000 for Canada student visa processing. Money sent to Everest Bank 11-22-334455-6699. Application rejected. Phone +977-9845678902 says wrong number.',
    district: 'Pokhara',
    createdAt: '2024-08-10T14:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Kamal Nepal' },
      { type: 'phone', value: '+977-9845678902' },
      { type: 'account', value: '11-22-334455-6699' },
      { type: 'bank', value: 'Everest Bank' },
      { type: 'organization', value: 'Visa World Nepal' },
      { type: 'location', value: 'Canada' }
    ],
    needsManualReview: false
  },

  // ========== CRYPTOCURRENCY ADDITIONAL ==========
  {
    id: 'c1718264400071',
    title: 'Bitcoin Mining Scam',
    description: 'Company promised Bitcoin mining returns. Invested Rs 400,000. After 3 months, website disappeared. Cannot contact company representatives.',
    district: 'Kathmandu',
    createdAt: '2024-08-11T10:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400072',
    title: 'NFT Investment Fraud',
    description: 'Convinced to invest in NFT project. Paid Rs 250,000 for tokens. Project abandoned after launch. Tokens worthless now.',
    district: 'Lalitpur',
    createdAt: '2024-08-12T15:15:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== EDUCATION ADDITIONAL ==========
  {
    id: 'c1718264400073',
    title: 'Coaching Center Fraud',
    description: 'Enrolled in engineering entrance coaching. Paid Rs 85,000 for full course. After 1 month, center closed permanently. No refund provided.',
    district: 'Biratnagar',
    createdAt: '2024-08-13T09:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264400074',
    title: 'Online Certificate Course Scam',
    description: 'Paid Rs 45,000 for online digital marketing course. Certificate not recognized anywhere. Course content was copied from YouTube.',
    district: 'Kathmandu',
    createdAt: '2024-08-14T11:30:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ========== FINAL ENTRY ==========
  {
    id: 'c1718264400075',
    title: 'Fake Government Job Guarantee',
    description: 'Agent promised government job for Rs 500,000. Said he has connections in ministry. Paid money but no job materialized. Agent disappeared completely.',
    district: 'Kathmandu',
    createdAt: '2024-08-15T13:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  }
];

async function seedComprehensiveData() {
  try {
    const dataPath = path.join(__dirname, '..', 'data', 'complaints.json');

    // Write comprehensive seed data
    await fs.writeFile(
      dataPath,
      JSON.stringify({ complaints: comprehensiveComplaints }, null, 2)
    );

    console.log('✅ Comprehensive seed data created successfully!');
    console.log(`📊 Created ${comprehensiveComplaints.length} fraud complaints\n`);

    // Count linked cases
    const entityCounts = {};
    comprehensiveComplaints.forEach(c => {
      c.extractedEntities.forEach(e => {
        const key = `${e.type}:${e.value}`;
        entityCounts[key] = (entityCounts[key] || 0) + 1;
      });
    });

    const linkedEntities = Object.entries(entityCounts).filter(([_, count]) => count > 1);
    console.log('🔗 Linked Cases Summary:');
    console.log(`  - Total unique entities: ${Object.keys(entityCounts).length}`);
    console.log(`  - Entities appearing in multiple cases: ${linkedEntities.length}`);
    console.log(`  - Cases needing manual review: ${comprehensiveComplaints.filter(c => c.needsManualReview).length}\n`);

    console.log('📈 Top Connected Entities:');
    linkedEntities
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .forEach(([key, count]) => {
        console.log(`  - ${key}: ${count} complaints`);
      });

    console.log('\n📋 Categories Covered:');
    console.log('  ✅ Banking/Phishing Scams');
    console.log('  ✅ Social Media Hacking');
    console.log('  ✅ Foreign Employment Fraud');
    console.log('  ✅ Online Job Scams');
    console.log('  ✅ Investment/Cryptocurrency Fraud');
    console.log('  ✅ E-commerce/Order Scams');
    console.log('  ✅ Loan/Finance Scams');
    console.log('  ✅ Education Scams');
    console.log('  ✅ Matrimonial/Dating Scams');
    console.log('  ✅ Real Estate Fraud');
    console.log('  ✅ Ticket Booking Scams');
    console.log('  ✅ MLM/Ponzi Schemes');
    console.log('  ✅ Business Opportunity Fraud');
    console.log('  ✅ Tech Support Scams');
    console.log('  ✅ Government Impersonation');
    console.log('  ✅ And more...\n');

    console.log('⚠️  Next step: Run populate-neo4j.js to create network graph');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
}

seedComprehensiveData();
