const fs = require('fs').promises;
const path = require('path');

/**
 * Inject 12 interconnected fraud cases from Butwal district
 * These cases form a sophisticated fraud network with shared entities
 */

const butwalgCases = [
  // ========== BUTWAL FRAUD NETWORK: Online Shopping Scam Ring ==========
  {
    id: 'c1718570000001',
    title: 'Fake Online Store - Electronics Fraud',
    description: 'Ordered laptop from "TechBazar Nepal" website. Contact person Amit Kumar (+977-9847123456) asked for advance payment of Rs 95,000 to Khalti account 9847123456. Product never delivered, website now closed. Payment also went to NIC Asia Bank account 22-33-445566-7788.',
    district: 'Butwal',
    createdAt: '2024-06-10T10:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Amit Kumar' },
      { type: 'phone', value: '+977-9847123456' },
      { type: 'account', value: '9847123456' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'TechBazar Nepal' },
      { type: 'organization', value: 'Khalti' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718570000002',
    title: 'Mobile Phone Scam - Same Network',
    description: 'Purchased iPhone 15 from online seller. Person named Sunita Rai (+977-9847123456) demanded Rs 125,000. Sent money to Khalti 9847123456 and NIC Asia Bank 22-33-445566-7788. Received fake phone instead.',
    district: 'Butwal',
    createdAt: '2024-06-11T14:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sunita Rai' },
      { type: 'phone', value: '+977-9847123456' },
      { type: 'account', value: '9847123456' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'Khalti' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718570000003',
    title: 'Camera Equipment Fraud - TechBazar',
    description: 'TechBazar Nepal advertised DSLR camera. Amit Kumar confirmed order via +977-9847123456. Paid Rs 78,000 to account 22-33-445566-7788. Got tracking number from courier service "FastDeliver Logistics" but package never arrived.',
    district: 'Butwal',
    createdAt: '2024-06-12T09:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Amit Kumar' },
      { type: 'phone', value: '+977-9847123456' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'TechBazar Nepal' },
      { type: 'organization', value: 'FastDeliver Logistics' }
    ],
    needsManualReview: false
  },

  // ========== BUTWAL NETWORK: Real Estate Fraud Cluster ==========
  {
    id: 'c1718570000004',
    title: 'Land Sale Scam - Fake Documents',
    description: 'Mr. Bikram Thapa (+977-9856234567) posed as land broker. Promised prime land in Butwal. Received Rs 850,000 via Global IME Bank account 55-66-778899-0011. Later found out land ownership papers were forged. Connected to "PropertyDeal Realtors" office.',
    district: 'Butwal',
    createdAt: '2024-06-13T11:20:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Bikram Thapa' },
      { type: 'phone', value: '+977-9856234567' },
      { type: 'account', value: '55-66-778899-0011' },
      { type: 'bank', value: 'Global IME Bank' },
      { type: 'organization', value: 'PropertyDeal Realtors' },
      { type: 'location', value: 'Butwal' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718570000005',
    title: 'Rental Apartment Advance Payment Fraud',
    description: 'Contacted Sunita Rai for apartment rental through PropertyDeal Realtors. She (+977-9856234567) demanded 6 months advance Rs 180,000 to Global IME account 55-66-778899-0011. Apartment was already rented to someone else. Office contact Bikram Thapa not responding.',
    district: 'Butwal',
    createdAt: '2024-06-14T15:50:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sunita Rai' },
      { type: 'person', value: 'Bikram Thapa' },
      { type: 'phone', value: '+977-9856234567' },
      { type: 'account', value: '55-66-778899-0011' },
      { type: 'bank', value: 'Global IME Bank' },
      { type: 'organization', value: 'PropertyDeal Realtors' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718570000006',
    title: 'Commercial Space Investment Scam',
    description: 'PropertyDeal Realtors offered commercial shop investment opportunity. Bikram Thapa (+977-9856234567) showed fake ownership documents. Invested Rs 1,200,000 to account 55-66-778899-0011. Property doesn\'t exist at mentioned address.',
    district: 'Butwal',
    createdAt: '2024-06-15T08:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Bikram Thapa' },
      { type: 'phone', value: '+977-9856234567' },
      { type: 'account', value: '55-66-778899-0011' },
      { type: 'bank', value: 'Global IME Bank' },
      { type: 'organization', value: 'PropertyDeal Realtors' }
    ],
    needsManualReview: false
  },

  // ========== BUTWAL NETWORK: Interconnected Banking Fraud ==========
  {
    id: 'c1718570000007',
    title: 'Loan Approval Scam - Advance Fee Fraud',
    description: 'Received call from Amit Kumar (+977-9847123456) claiming to be from "QuickLoan Finance". Promised Rs 500,000 loan approval. Paid processing fee Rs 35,000 to NIC Asia account 22-33-445566-7788. No loan sanctioned, office address fake.',
    district: 'Butwal',
    createdAt: '2024-06-16T10:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Amit Kumar' },
      { type: 'phone', value: '+977-9847123456' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'QuickLoan Finance' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718570000008',
    title: 'Credit Card Processing Fee Scam',
    description: 'QuickLoan Finance representative contacted for credit card with high limit. Sunita Rai (+977-9847123456) asked Rs 28,000 processing charges to Khalti 9847123456. Card never issued. Same phone number as previous tech scams.',
    district: 'Butwal',
    createdAt: '2024-06-17T13:15:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sunita Rai' },
      { type: 'phone', value: '+977-9847123456' },
      { type: 'account', value: '9847123456' },
      { type: 'organization', value: 'QuickLoan Finance' },
      { type: 'organization', value: 'Khalti' }
    ],
    needsManualReview: false
  },

  // ========== BUTWAL NETWORK: Job Scam Connected to Other Frauds ==========
  {
    id: 'c1718570000009',
    title: 'Foreign Employment Visa Fraud',
    description: 'Job consultant Bikram Thapa (+977-9856234567) from "Global Career Solutions" promised Malaysia work visa. Paid Rs 185,000 to Global IME account 55-66-778899-0011. Documents were fake, consultant disappeared. Office shared with PropertyDeal Realtors.',
    district: 'Butwal',
    createdAt: '2024-06-18T09:30:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Bikram Thapa' },
      { type: 'phone', value: '+977-9856234567' },
      { type: 'account', value: '55-66-778899-0011' },
      { type: 'bank', value: 'Global IME Bank' },
      { type: 'organization', value: 'Global Career Solutions' },
      { type: 'organization', value: 'PropertyDeal Realtors' },
      { type: 'location', value: 'Malaysia' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718570000010',
    title: 'Training Program Scam - Job Placement',
    description: 'Global Career Solutions offered IT training with guaranteed job. Amit Kumar (+977-9847123456) collected Rs 65,000 training fee via NIC Asia 22-33-445566-7788. Training never started, office connected to TechBazar Nepal scam.',
    district: 'Butwal',
    createdAt: '2024-06-19T11:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Amit Kumar' },
      { type: 'phone', value: '+977-9847123456' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'Global Career Solutions' },
      { type: 'organization', value: 'TechBazar Nepal' }
    ],
    needsManualReview: false
  },

  // ========== BUTWAL NETWORK: Cross-Connected Vehicle Fraud ==========
  {
    id: 'c1718570000011',
    title: 'Used Car Sale Fraud - Fake Registration',
    description: 'Bought used car from Sunita Rai (+977-9856234567) advertised on Facebook. Paid Rs 675,000 to Global IME 55-66-778899-0011. Car registration was fake, vehicle was stolen. Seller linked to PropertyDeal Realtors network.',
    district: 'Butwal',
    createdAt: '2024-06-20T14:20:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sunita Rai' },
      { type: 'phone', value: '+977-9856234567' },
      { type: 'account', value: '55-66-778899-0011' },
      { type: 'bank', value: 'Global IME Bank' },
      { type: 'organization', value: 'PropertyDeal Realtors' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718570000012',
    title: 'Motorcycle Advance Payment Scam',
    description: 'Online seller from TechBazar Nepal offered new motorcycle. Amit Kumar (+977-9847123456) asked Rs 145,000 advance to Khalti 9847123456 and NIC Asia 22-33-445566-7788. Vehicle never delivered. Same network as electronics fraud cases.',
    district: 'Butwal',
    createdAt: '2024-06-21T16:00:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Amit Kumar' },
      { type: 'phone', value: '+977-9847123456' },
      { type: 'account', value: '9847123456' },
      { type: 'account', value: '22-33-445566-7788' },
      { type: 'bank', value: 'NIC Asia Bank' },
      { type: 'organization', value: 'TechBazar Nepal' },
      { type: 'organization', value: 'Khalti' }
    ],
    needsManualReview: false
  }
];

async function injectButwalCases() {
  try {
    const dataPath = path.join(__dirname, '../data/complaints.json');

    // Read existing data
    const fileContent = await fs.readFile(dataPath, 'utf8');
    const data = JSON.parse(fileContent);

    // Add new Butwal cases
    data.complaints = [...data.complaints, ...butwalgCases];

    // Write back to file
    await fs.writeFile(dataPath, JSON.stringify(data, null, 2));

    console.log('✅ Successfully injected 12 interconnected Butwal fraud cases!');
    console.log('\n📊 Network Summary:');
    console.log('   - Main fraud actors: Amit Kumar, Sunita Rai, Bikram Thapa');
    console.log('   - Key organizations: TechBazar Nepal, PropertyDeal Realtors, QuickLoan Finance, Global Career Solutions');
    console.log('   - Shared accounts: 22-33-445566-7788 (NIC Asia), 55-66-778899-0011 (Global IME), 9847123456 (Khalti)');
    console.log('   - Shared phones: +977-9847123456, +977-9856234567');
    console.log('   - Total cases: ' + data.complaints.length);
    console.log('\n🔗 Network Connections:');
    console.log('   - Electronics fraud ring (3 cases): Amit Kumar, Sunita Rai → TechBazar Nepal');
    console.log('   - Real estate scam (3 cases): Bikram Thapa, Sunita Rai → PropertyDeal Realtors');
    console.log('   - Loan/credit scams (2 cases): Amit Kumar, Sunita Rai → QuickLoan Finance');
    console.log('   - Job placement fraud (2 cases): Bikram Thapa, Amit Kumar → Global Career Solutions');
    console.log('   - Vehicle fraud (2 cases): Connected to both main networks');
    console.log('\n💡 This creates a sophisticated fraud network where:');
    console.log('   • Same people operate multiple scam organizations');
    console.log('   • Same bank accounts used across different fraud types');
    console.log('   • Organizations share physical addresses');
    console.log('   • All 12 cases are interconnected through shared entities');

  } catch (error) {
    console.error('❌ Error injecting Butwal cases:', error);
    process.exit(1);
  }
}

// Run the injection
injectButwalCases();
