const fs = require('fs').promises;
const path = require('path');

const sampleComplaints = [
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
  {
    id: 'c1718264400007',
    title: 'Credit Card Fraud',
    description: 'Unknown person called claiming credit card blocked. Asked for OTP and later found unauthorized transactions. No specific names or numbers provided.',
    district: 'Kathmandu',
    createdAt: '2024-06-13T10:00:00.000Z',
    extractedEntities: [],
    needsManualReview: true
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
  }
];

async function seedData() {
  try {
    const dataPath = path.join(__dirname, '..', 'data', 'complaints.json');

    // Write seed data
    await fs.writeFile(
      dataPath,
      JSON.stringify({ complaints: sampleComplaints }, null, 2)
    );

    console.log('✅ Seed data created successfully!');
    console.log(`📊 Created ${sampleComplaints.length} sample complaints`);
    console.log('\n🔗 Network connections:');
    console.log('  - Ramesh Kumar (+977-9841234567, account 1234567890): 3 complaints');
    console.log('  - Sita Sharma (+977-9823456789, account 5555666677): 2 complaints');
    console.log('  - Hari Prasad (+977-9812345678, account 7777888899): 2 complaints');
    console.log('  - Nepal Bank: 3 complaints');
    console.log('  - Himalayan Bank: 1 complaint');
    console.log('\n⚠️  Note: You need to restart the backend server and re-submit complaints');
    console.log('    to populate Neo4j with the network graph data.');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
}

seedData();
