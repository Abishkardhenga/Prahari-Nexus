const fs = require('fs').promises;
const path = require('path');

/**
 * Enhanced Data Injection Script
 * Injects both related fraud cases (connected entities) and unrelated cases (isolated)
 * to demonstrate the intelligence network graph capabilities
 */

const enhancedComplaints = [
  // ===== EXISTING NETWORK CLUSTERS =====

  // Cluster 1: Ramesh Kumar's Network (Financial Scams)
  {
    id: 'c1718264400001',
    title: 'Fraudulent Bank Transfer',
    description: 'Someone named Ramesh Kumar called from +977-9841234567 claiming to be from Nepal Bank. He asked for my account details and later transferred Rs 50,000 from my account 9876543210 to account 1234567890.',
    district: 'Kathmandu',
    createdAt: '2024-06-10T05:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Ramesh Kumar' },
      { type: 'phone', value: '+977-9841234567' },
      { type: 'account', value: '9876543210' },
      { type: 'account', value: '1234567890' },
      { type: 'bank', value: 'Nepal Bank' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400002',
    title: 'Investment Scam Alert',
    description: 'Received WhatsApp message from +977-9841234567 from Ramesh Kumar offering double returns in 30 days. Asked to transfer to account 1234567890. Looks suspicious.',
    district: 'Pokhara',
    createdAt: '2024-06-11T06:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Ramesh Kumar' },
      { type: 'phone', value: '+977-9841234567' },
      { type: 'account', value: '1234567890' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400008',
    title: 'Cryptocurrency Scam',
    description: 'Person named Ramesh Kumar contacted through Telegram offering crypto investment. Same phone +977-9841234567 and account 1234567890 as my previous complaint.',
    district: 'Pokhara',
    createdAt: '2024-06-13T12:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Ramesh Kumar' },
      { type: 'phone', value: '+977-9841234567' },
      { type: 'account', value: '1234567890' }
    ],
    needsManualReview: false
  },
  // NEW: Ramesh Kumar's associate revealed
  {
    id: 'c1718264400009',
    title: 'Forex Trading Scam',
    description: 'Received call from Ramesh Kumar (+977-9841234567) about forex investment. He mentioned his business partner Binod Thapa handles deposits at account 1234567890. Also gave alternate contact +977-9856789012.',
    district: 'Kathmandu',
    createdAt: '2024-06-13T14:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Ramesh Kumar' },
      { type: 'person', value: 'Binod Thapa' },
      { type: 'phone', value: '+977-9841234567' },
      { type: 'phone', value: '+977-9856789012' },
      { type: 'account', value: '1234567890' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400010',
    title: 'Gold Investment Fraud',
    description: 'Person named Binod Thapa called from +977-9856789012 offering gold investment scheme. Payment to be made to account 9988776655 at Nepal Investment Bank. Later discovered he works with Ramesh Kumar.',
    district: 'Bhaktapur',
    createdAt: '2024-06-13T16:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Binod Thapa' },
      { type: 'person', value: 'Ramesh Kumar' },
      { type: 'phone', value: '+977-9856789012' },
      { type: 'account', value: '9988776655' },
      { type: 'bank', value: 'Nepal Investment Bank' }
    ],
    needsManualReview: false
  },

  // Cluster 2: Sita Sharma's Network (E-commerce Scams)
  {
    id: 'c1718264400003',
    title: 'Fake Lottery Scam',
    description: 'Got call from Sita Sharma at +977-9823456789 saying I won 1 lakh rupees. She asked me to deposit Rs 5000 processing fee to account 5555666677 at Himalayan Bank.',
    district: 'Lalitpur',
    createdAt: '2024-06-11T08:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sita Sharma' },
      { type: 'phone', value: '+977-9823456789' },
      { type: 'account', value: '5555666677' },
      { type: 'bank', value: 'Himalayan Bank' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400004',
    title: 'Online Shopping Fraud',
    description: 'Ordered laptop from Facebook seller Sita Sharma. Paid to account 5555666677 but received broken phone. Her number +977-9823456789 is now unreachable.',
    district: 'Kathmandu',
    createdAt: '2024-06-12T09:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sita Sharma' },
      { type: 'phone', value: '+977-9823456789' },
      { type: 'account', value: '5555666677' }
    ],
    needsManualReview: false
  },
  // NEW: Sita Sharma's operation expands
  {
    id: 'c1718264400011',
    title: 'Fake Electronics Store',
    description: 'Bought iPhone from online store "TechDeals Nepal". Seller Sita Sharma (+977-9823456789) asked payment to account 5555666677. Product never arrived. Website mentions contact person Maya Gurung at +977-9834567890.',
    district: 'Pokhara',
    createdAt: '2024-06-13T18:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sita Sharma' },
      { type: 'person', value: 'Maya Gurung' },
      { type: 'phone', value: '+977-9823456789' },
      { type: 'phone', value: '+977-9834567890' },
      { type: 'account', value: '5555666677' },
      { type: 'organization', value: 'TechDeals Nepal' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400012',
    title: 'Counterfeit Fashion Items',
    description: 'Maya Gurung selling fake designer bags on Instagram. Contact +977-9834567890, payment to Himalayan Bank account 5555666677. Same account used by Sita Sharma in other scams.',
    district: 'Lalitpur',
    createdAt: '2024-06-13T19:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Maya Gurung' },
      { type: 'person', value: 'Sita Sharma' },
      { type: 'phone', value: '+977-9834567890' },
      { type: 'account', value: '5555666677' },
      { type: 'bank', value: 'Himalayan Bank' }
    ],
    needsManualReview: false
  },

  // Cluster 3: Hari Prasad's Network (Job Scams)
  {
    id: 'c1718264400005',
    title: 'Job Scam Warning',
    description: 'Person named Hari Prasad contacted via +977-9812345678 offering high-paying job abroad. Asked for Rs 50,000 to account 7777888899 at Nepal Bank as processing fee.',
    district: 'Chitwan',
    createdAt: '2024-06-12T11:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Hari Prasad' },
      { type: 'phone', value: '+977-9812345678' },
      { type: 'account', value: '7777888899' },
      { type: 'bank', value: 'Nepal Bank' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400006',
    title: 'Fake Insurance Scheme',
    description: 'Got email from someone claiming to be from Global Insurance Ltd. Contact person Hari Prasad (+977-9812345678) asked to pay premium to account 7777888899.',
    district: 'Bhaktapur',
    createdAt: '2024-06-13T07:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Hari Prasad' },
      { type: 'phone', value: '+977-9812345678' },
      { type: 'account', value: '7777888899' },
      { type: 'organization', value: 'Global Insurance Ltd' }
    ],
    needsManualReview: false
  },
  // NEW: Hari Prasad's recruitment network
  {
    id: 'c1718264400013',
    title: 'Foreign Employment Fraud',
    description: 'Hari Prasad (+977-9812345678) from "Global Manpower Services" promised job in Dubai. Payment Rs 75,000 to account 7777888899. Also mentioned agent Deepak Rai (+977-9845678901) for visa processing.',
    district: 'Jhapa',
    createdAt: '2024-06-13T20:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Hari Prasad' },
      { type: 'person', value: 'Deepak Rai' },
      { type: 'phone', value: '+977-9812345678' },
      { type: 'phone', value: '+977-9845678901' },
      { type: 'account', value: '7777888899' },
      { type: 'organization', value: 'Global Manpower Services' },
      { type: 'location', value: 'Dubai' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264400014',
    title: 'Visa Processing Scam',
    description: 'Deepak Rai contacted via +977-9845678901 for Qatar work visa. Asked Rs 100,000 to account 3333444455 at Nabil Bank. Claims to work with Hari Prasad from Global Manpower Services.',
    district: 'Morang',
    createdAt: '2024-06-13T21:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Deepak Rai' },
      { type: 'person', value: 'Hari Prasad' },
      { type: 'phone', value: '+977-9845678901' },
      { type: 'account', value: '3333444455' },
      { type: 'bank', value: 'Nabil Bank' },
      { type: 'organization', value: 'Global Manpower Services' },
      { type: 'location', value: 'Qatar' }
    ],
    needsManualReview: false
  },

  // Original isolated case
  {
    id: 'c1718264400007',
    title: 'Credit Card Fraud',
    description: 'Unknown person called claiming credit card blocked. Asked for OTP and later found unauthorized transactions. No specific names or numbers provided.',
    district: 'Kathmandu',
    createdAt: '2024-06-13T10:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  // ===== COMPLETELY UNRELATED CASES (Isolated) =====

  {
    id: 'c1718264400015',
    title: 'Property Rental Scam',
    description: 'Landlord Prakash Shrestha (+977-9867890123) took 6 months advance rent of Rs 120,000 for apartment in Thamel. Payment made to account 2222333344 at Kumari Bank. Apartment was already rented to someone else.',
    district: 'Kathmandu',
    createdAt: '2024-06-12T08:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Prakash Shrestha' },
      { type: 'phone', value: '+977-9867890123' },
      { type: 'account', value: '2222333344' },
      { type: 'bank', value: 'Kumari Bank' },
      { type: 'location', value: 'Thamel' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400016',
    title: 'Medical Treatment Fraud',
    description: 'Dr. Suresh Ghimire claiming to be from Ayurvedic Healing Center (+977-9878901234) sold fake cancer medicine for Rs 200,000. Payment to account 6666777788 at Global IME Bank. Medicine was just herbal tea.',
    district: 'Chitwan',
    createdAt: '2024-06-11T14:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Suresh Ghimire' },
      { type: 'phone', value: '+977-9878901234' },
      { type: 'account', value: '6666777788' },
      { type: 'bank', value: 'Global IME Bank' },
      { type: 'organization', value: 'Ayurvedic Healing Center' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400017',
    title: 'Vehicle Purchase Scam',
    description: 'Bought motorcycle from seller Rajesh Tamang through Hamrobazar. Paid Rs 80,000 to account 4444555566 at Sanima Bank via +977-9889012345. Vehicle had fake documents and was stolen.',
    district: 'Lalitpur',
    createdAt: '2024-06-10T16:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Rajesh Tamang' },
      { type: 'phone', value: '+977-9889012345' },
      { type: 'account', value: '4444555566' },
      { type: 'bank', value: 'Sanima Bank' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400018',
    title: 'Education Consultancy Fraud',
    description: 'Anita Karki from "Study Abroad Consultancy" (+977-9890123456) promised admission to Australian university. Paid Rs 150,000 to account 8888999900 at Siddhartha Bank. No admission letter received, office now closed.',
    district: 'Pokhara',
    createdAt: '2024-06-12T10:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Anita Karki' },
      { type: 'phone', value: '+977-9890123456' },
      { type: 'account', value: '8888999900' },
      { type: 'bank', value: 'Siddhartha Bank' },
      { type: 'organization', value: 'Study Abroad Consultancy' },
      { type: 'location', value: 'Australia' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400019',
    title: 'Agricultural Equipment Fraud',
    description: 'Krishna Adhikari selling tractor through local advertisement. Contact +977-9801234567, paid Rs 300,000 to account 1111222233 at Agricultural Development Bank. Tractor was non-functional with major engine damage.',
    district: 'Rupandehi',
    createdAt: '2024-06-11T09:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Krishna Adhikari' },
      { type: 'phone', value: '+977-9801234567' },
      { type: 'account', value: '1111222233' },
      { type: 'bank', value: 'Agricultural Development Bank' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400020',
    title: 'Wedding Planning Scam',
    description: 'Meena Adhikari from "Perfect Wedding Events" (+977-9812223344) took Rs 250,000 advance for wedding decoration and catering. Account 5555444433 at NIC Asia Bank. Disappeared one week before wedding date.',
    district: 'Bhaktapur',
    createdAt: '2024-06-13T11:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Meena Adhikari' },
      { type: 'phone', value: '+977-9812223344' },
      { type: 'account', value: '5555444433' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'Perfect Wedding Events' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400021',
    title: 'Religious Charity Fraud',
    description: 'Person named Gopal Bhattarai (+977-9823334455) collecting donations for temple construction. Claimed to be from "Pashupatinath Development Committee". Account 7777666655 at Everest Bank. Temple construction never started.',
    district: 'Kathmandu',
    createdAt: '2024-06-10T13:20:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Gopal Bhattarai' },
      { type: 'phone', value: '+977-9823334455' },
      { type: 'account', value: '7777666655' },
      { type: 'bank', value: 'Everest Bank' },
      { type: 'organization', value: 'Pashupatinath Development Committee' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400022',
    title: 'Mobile Repair Shop Fraud',
    description: 'Gave iPhone for screen repair to Bikash Mobile Center. Owner Bikash Shahi (+977-9834445566) said it would take 2 days. Paid Rs 8,000 to account 9999888877 at Citizens Bank. Shop closed next day, phone stolen.',
    district: 'Kaski',
    createdAt: '2024-06-12T15:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Bikash Shahi' },
      { type: 'phone', value: '+977-9834445566' },
      { type: 'account', value: '9999888877' },
      { type: 'bank', value: 'Citizens Bank' },
      { type: 'organization', value: 'Bikash Mobile Center' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400023',
    title: 'Gym Membership Fraud',
    description: 'Fitness First Gym owner Sanjay Rana (+977-9845556677) sold annual membership for Rs 25,000. Payment to account 3333222211 at Machhapuchchhre Bank. Gym closed after 2 months, no refund provided.',
    district: 'Pokhara',
    createdAt: '2024-06-11T17:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sanjay Rana' },
      { type: 'phone', value: '+977-9845556677' },
      { type: 'account', value: '3333222211' },
      { type: 'bank', value: 'Machhapuchchhre Bank' },
      { type: 'organization', value: 'Fitness First Gym' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400024',
    title: 'Taxi Service Scam',
    description: 'Booked taxi through app "QuickRide Nepal". Driver Nabin Basnet (+977-9856667788) took advance Rs 15,000 for monthly office commute. Account 6666555544 at Prime Commercial Bank. Never showed up after first day.',
    district: 'Lalitpur',
    createdAt: '2024-06-13T07:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Nabin Basnet' },
      { type: 'phone', value: '+977-9856667788' },
      { type: 'account', value: '6666555544' },
      { type: 'bank', value: 'Prime Commercial Bank' },
      { type: 'organization', value: 'QuickRide Nepal' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400025',
    title: 'Pet Adoption Scam',
    description: 'Sangita Poudel advertising pure breed puppies on Facebook (+977-9867778899). Paid Rs 35,000 to account 2222111100 at Standard Chartered Bank. Received sick puppy, seller now unreachable.',
    district: 'Kathmandu',
    createdAt: '2024-06-12T12:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sangita Poudel' },
      { type: 'phone', value: '+977-9867778899' },
      { type: 'account', value: '2222111100' },
      { type: 'bank', value: 'Standard Chartered Bank' }
    ],
    needsManualReview: false
  },

  // ===== EDGE CASES & TEST DATA =====

  {
    id: 'c1718264400026',
    title: 'Phishing Email Attack',
    description: 'Received email claiming to be from Nepal Electricity Authority. Asked to update account information via link. Email came from suspicious domain nepalelectricity-update.com.np',
    district: 'Kathmandu',
    createdAt: '2024-06-13T09:00:00.000Z',
    extractedEntities: [
      { type: 'organization', value: 'Nepal Electricity Authority' },
      { type: 'url', value: 'nepalelectricity-update.com.np' }
    ],
    needsManualReview: true
  },

  {
    id: 'c1718264400027',
    title: 'Parcel Delivery Scam',
    description: 'SMS from unknown number saying customs duty required for parcel. Link led to fake payment page. Almost paid Rs 2,500. No parcel was actually coming.',
    district: 'Bhaktapur',
    createdAt: '2024-06-13T13:15:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },

  {
    id: 'c1718264400028',
    title: 'Social Media Account Hack',
    description: 'Facebook account hacked. Hacker posted investment scheme asking friends to contact +977-9878889900 and transfer money to account 4444333322 at Laxmi Bank for "emergency help".',
    district: 'Kathmandu',
    createdAt: '2024-06-12T19:00:00.000Z',
    extractedEntities: [
      { type: 'phone', value: '+977-9878889900' },
      { type: 'account', value: '4444333322' },
      { type: 'bank', value: 'Laxmi Bank' }
    ],
    needsManualReview: true
  },

  {
    id: 'c1718264400029',
    title: 'Fake Charity for Earthquake Victims',
    description: 'Organization "Nepal Relief Foundation" collecting earthquake relief donations. Contact Ravi Karki (+977-9889990011) asking to send funds to account 5555777799 at Nepal SBI Bank. Organization not registered with Social Welfare Council.',
    district: 'Sindhupalchok',
    createdAt: '2024-06-11T11:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Ravi Karki' },
      { type: 'phone', value: '+977-9889990011' },
      { type: 'account', value: '5555777799' },
      { type: 'bank', value: 'Nepal SBI Bank' },
      { type: 'organization', value: 'Nepal Relief Foundation' },
      { type: 'organization', value: 'Social Welfare Council' }
    ],
    needsManualReview: false
  },

  {
    id: 'c1718264400030',
    title: 'Tourism Package Scam',
    description: 'Booked Everest Base Camp trek with "Himalayan Adventures Pvt Ltd". Guide Purna Sherpa (+977-9800011223) took Rs 180,000 advance to account 8888777766 at Rastriya Banijya Bank. Company fake, money lost.',
    district: 'Solukhumbu',
    createdAt: '2024-06-10T10:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Purna Sherpa' },
      { type: 'phone', value: '+977-9800011223' },
      { type: 'account', value: '8888777766' },
      { type: 'bank', value: 'Rastriya Banijya Bank' },
      { type: 'organization', value: 'Himalayan Adventures Pvt Ltd' },
      { type: 'location', value: 'Everest Base Camp' }
    ],
    needsManualReview: false
  }
];

async function injectEnhancedData() {
  try {
    const dataPath = path.join(__dirname, '..', 'data', 'complaints.json');

    // Write enhanced data
    await fs.writeFile(
      dataPath,
      JSON.stringify({ complaints: enhancedComplaints }, null, 2)
    );

    console.log('✅ Enhanced data injected successfully!');
    console.log(`📊 Total complaints: ${enhancedComplaints.length}`);

    console.log('\n🔗 CONNECTED FRAUD NETWORKS:');
    console.log('  📍 Cluster 1 - Ramesh Kumar Financial Network:');
    console.log('     • Ramesh Kumar (+977-9841234567): 4 cases');
    console.log('     • Binod Thapa (+977-9856789012): 2 cases');
    console.log('     • Shared account: 1234567890 (5 reports)');
    console.log('     • Types: Bank fraud, investment, crypto, forex, gold scams');

    console.log('\n  📍 Cluster 2 - Sita Sharma E-commerce Network:');
    console.log('     • Sita Sharma (+977-9823456789): 4 cases');
    console.log('     • Maya Gurung (+977-9834567890): 2 cases');
    console.log('     • Shared account: 5555666677 (4 reports)');
    console.log('     • Types: Lottery, shopping, electronics, fashion scams');

    console.log('\n  📍 Cluster 3 - Hari Prasad Job Scam Network:');
    console.log('     • Hari Prasad (+977-9812345678): 4 cases');
    console.log('     • Deepak Rai (+977-9845678901): 2 cases');
    console.log('     • Organization: Global Manpower Services');
    console.log('     • Types: Foreign jobs, insurance, visa processing');

    console.log('\n🔸 ISOLATED CASES (No connections): 17 cases');
    console.log('  • Property rental, medical fraud, vehicle scams');
    console.log('  • Education consultancy, agriculture equipment');
    console.log('  • Wedding planning, charity fraud, mobile repair');
    console.log('  • Gym membership, taxi service, pet adoption');
    console.log('  • Phishing, parcel scam, social media hack');
    console.log('  • Fake charity, tourism package fraud');

    console.log('\n📈 STATISTICS:');
    const connectedCases = enhancedComplaints.filter(c =>
      c.extractedEntities.some(e =>
        ['Ramesh Kumar', 'Binod Thapa', 'Sita Sharma', 'Maya Gurung', 'Hari Prasad', 'Deepak Rai'].includes(e.value)
      )
    ).length;
    const isolatedCases = enhancedComplaints.length - connectedCases;
    const manualReviewCases = enhancedComplaints.filter(c => c.needsManualReview).length;

    console.log(`  • Connected network cases: ${connectedCases}`);
    console.log(`  • Isolated cases: ${isolatedCases}`);
    console.log(`  • Needs manual review: ${manualReviewCases}`);
    console.log(`  • Districts covered: ${new Set(enhancedComplaints.map(c => c.district)).size}`);
    console.log(`  • Unique persons: ${new Set(enhancedComplaints.flatMap(c => c.extractedEntities.filter(e => e.type === 'person').map(e => e.value))).size}`);
    console.log(`  • Unique phone numbers: ${new Set(enhancedComplaints.flatMap(c => c.extractedEntities.filter(e => e.type === 'phone').map(e => e.value))).size}`);
    console.log(`  • Unique accounts: ${new Set(enhancedComplaints.flatMap(c => c.extractedEntities.filter(e => e.type === 'account').map(e => e.value))).size}`);
    console.log(`  • Banks involved: ${new Set(enhancedComplaints.flatMap(c => c.extractedEntities.filter(e => e.type === 'bank').map(e => e.value))).size}`);

    console.log('\n⚠️  NEXT STEPS:');
    console.log('  1. Restart the backend server');
    console.log('  2. Run populate-neo4j script to update graph database:');
    console.log('     cd backend && node scripts/populate-neo4j.js');
    console.log('  3. View the enhanced network graph in the frontend');
    console.log('  4. Observe how connected vs isolated cases appear differently');

  } catch (error) {
    console.error('❌ Error injecting enhanced data:', error);
    process.exit(1);
  }
}

injectEnhancedData();
