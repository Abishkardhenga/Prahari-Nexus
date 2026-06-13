const fs = require('fs').promises;
const path = require('path');

// Nepal districts for geographic diversity
const districts = [
  'Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara', 'Chitwan', 'Dharan',
  'Biratnagar', 'Janakpur', 'Birgunj', 'Butwal', 'Nepalgunj', 'Dhangadhi',
  'Hetauda', 'Itahari', 'Bharatpur', 'Tulsipur', 'Gorkha', 'Palpa',
  'Dang', 'Kailali', 'Banke', 'Rupandehi', 'Nawalparasi', 'Parsa',
  'Makwanpur', 'Sindhupalchok', 'Nuwakot', 'Rasuwa', 'Dhading', 'Kavre'
];

const fraudCases = [
  // Common Online Fraud (20% - 6 cases)
  {
    title: "eSewa Phishing Scam",
    description: "Received SMS from +977-9812345678 claiming to be eSewa support. Sita Sharma asked me to verify account by clicking link esewa-verify.com. Lost Rs 25,000 from account 1234567890.",
    district: "Kathmandu",
    type: "common"
  },
  {
    title: "Facebook Marketplace Fraud",
    description: "Purchased iPhone from seller Rajesh Thapa on Facebook. Sent Rs 80,000 to Khalti account 9876543210. Never received phone. Contact: +977-9841122334.",
    district: "Pokhara",
    type: "common"
  },
  {
    title: "IME Pay Account Takeover",
    description: "Someone hacked my IME Pay account 5432109876. Made unauthorized transaction of Rs 45,000 to account 9988776655. Suspect involved: Prakash Adhikari at +977-9812223344.",
    district: "Lalitpur",
    type: "common"
  },
  {
    title: "Online Shopping Scam - Daraz Impersonation",
    description: "Website daraz-nepal.com looked like real Daraz. Ordered laptop, paid Rs 120,000 to bank account 7766554433 at NIC Asia Bank. Never delivered. Seller name: Binod KC, phone: +977-9834567890.",
    district: "Chitwan",
    type: "common"
  },
  {
    title: "OLX Vehicle Fraud",
    description: "Posted ad for Yamaha FZ bike on OLX. Buyer Mohan Karki (+977-9823456789) sent fake payment screenshot for Rs 185,000. Asked to transfer ownership before actual payment to account 4433221100.",
    district: "Bhaktapur",
    type: "common"
  },
  {
    title: "Khalti Account Compromise",
    description: "My Khalti account 9998887776 was accessed from unknown device. Rs 35,000 transferred to merchant account 6655443322. Support email mentioned contact: support@khalti-help.com (fake domain). Suspect: Dipak Shrestha.",
    district: "Biratnagar",
    type: "common"
  },

  // Diverse Fraud Cases (80% - 24 cases)
  {
    title: "Land Registration Document Forgery",
    description: "Ram Bahadur Magar forged land ownership documents in Nawalparasi. Sold 5 ropani land at Gaindakot for Rs 2,500,000 to multiple buyers. Original owner: Lakshmi Devi. Fake documents used from ward office. Contact: +977-9845678901. Bank account: 1122334455 at Machhapuchhre Bank.",
    district: "Nawalparasi",
    type: "diverse"
  },
  {
    title: "Fake Medical Treatment Scam - Cancer Cure",
    description: "Dr. Suresh Khadka claimed to cure stage 4 cancer with herbal medicine at Healing Center Butwal. Charged Rs 850,000 from 15 families. Used certificates from fake Indian medical institute. Contact: +977-9856781234, +977-9867892345. Received payments to account 2233445566 at Kumari Bank.",
    district: "Butwal",
    type: "diverse"
  },
  {
    title: "Fake Marriage Bureau Scam",
    description: "Shanti Marriage Bureau in Janakpur charged Rs 150,000 advance for USA matches. Owner Kiran Jha (+977-9878901234) showed fake profiles. Collected money in account 3344556677 at NMB Bank. 8 victims reported. Office location: Janakpur-4, Ramanand Chowk.",
    district: "Janakpur",
    type: "diverse"
  },
  {
    title: "Construction Material Fraud",
    description: "Himalayan Suppliers promised delivery of cement and steel for building construction. Owner Tej Bahadur Gurung (+977-9889012345) took advance Rs 1,200,000 via account 4455667788 at Siddhartha Bank. Never delivered materials. 3 contractors affected in Pokhara.",
    district: "Pokhara",
    type: "diverse"
  },
  {
    title: "Fake Government Job Offer - Nepal Police Constable",
    description: "Manish Rai claimed to be Nepal Police recruitment officer. Charged Rs 500,000 for guaranteed constable position. Collected from 12 candidates via account 5566778899 at Prabhu Bank. Contact: +977-9890123456. Used fake letterhead and seal.",
    district: "Dharan",
    type: "diverse"
  },
  {
    title: "Vehicle Registration Number Cloning",
    description: "Found my vehicle Ba 2 Kha 1234 being used by duplicate car. Registration cloned in Birgunj. Suspect Anil Yadav (+977-9801234567) runs vehicle document service. Multiple vehicles with same number plate. Connected to account 6677889900 at Everest Bank.",
    district: "Birgunj",
    type: "diverse"
  },
  {
    title: "Cooperative Embezzlement - Samriddhi Bachat Sahakari",
    description: "Chairman Gopal Prasad Koirala embezzled Rs 15,000,000 from cooperative funds. 120 members affected. Transferred to personal account 7788990011 at Global IME Bank and property under name Krishna Koirala (relative). Office: Hetauda-10. Contact: +977-9812345670.",
    district: "Hetauda",
    type: "diverse"
  },
  {
    title: "Fake Educational Certificate - MBA Degree",
    description: "Apex Education Consultancy sold fake MBA degrees from non-existent Indian universities. Owner Bikash Sharma (+977-9823456701) charged Rs 250,000 per certificate. Account: 8899001122 at Century Bank. 18 students discovered fraud during job verification.",
    district: "Kathmandu",
    type: "diverse"
  },
  {
    title: "Electricity Meter Tampering Ring",
    description: "Discovered organized group led by technician Rajendra Tamang (+977-9834567812) tampering electricity meters in Gorkha. Charged Rs 50,000 per household for reduced bills. NEA lost estimated Rs 2,000,000. Payment via account 9900112233 at Agriculture Development Bank.",
    district: "Gorkha",
    type: "diverse"
  },
  {
    title: "Fake Foreign Employment - Qatar Job",
    description: "Manpower Agency 'Gulf Dreams' owned by Santosh Karki promised Qatar construction jobs. Charged Rs 180,000 per person. 25 workers stranded. Account: 0011223344 at Rastriya Banijya Bank. Contact: +977-9845678923, office: Baglung Buspark.",
    district: "Baglung",
    type: "diverse"
  },
  {
    title: "Seed and Fertilizer Fraud - Agricultural Scam",
    description: "Kisan Suppliers sold fake hybrid vegetable seeds and expired fertilizer in Chitwan. Farmers lost entire season crops. Owner Narayan Adhikari (+977-9856789034) collected Rs 800,000 via account 1122334466 at Nepal Bank. Affected 40+ farmers.",
    district: "Chitwan",
    type: "diverse"
  },
  {
    title: "Fake Gold Selling Scheme",
    description: "Sagar Gold House in Nepalgunj sold gold-plated brass as 24K gold. Owner Deepak Thakur (+977-9867890145) ran shop for 3 months. Collected Rs 2,800,000 stored in account 2233445577 at Laxmi Bank. 35 customers bought fake jewelry.",
    district: "Nepalgunj",
    type: "diverse"
  },
  {
    title: "Insurance Premium Fraud",
    description: "Fake insurance agent Prabesh Khatri (+977-9878901256) posed as Nepal Life Insurance representative. Collected premium Rs 650,000 from 22 families. Money deposited to personal account 3344556688 at Prime Bank. Used forged policy documents.",
    district: "Dhangadhi",
    type: "diverse"
  },
  {
    title: "Fake Veterinary Medicines",
    description: "Cattle Care Center sold fake livestock vaccines in Dang. Owner Krishna Chaudhary (+977-9889012367) caused death of 45 animals. Charged Rs 400,000 total. Account: 4455667799 at Citizens Bank. Farmers filed group complaint.",
    district: "Dang",
    type: "diverse"
  },
  {
    title: "Microfinance Interest Rate Manipulation",
    description: "Sambriddhi Microfinance manager Ritu Shrestha (+977-9890123478) altered loan agreements. Charged 48% interest instead of agreed 18%. Affected 65 borrowers, excess collection Rs 3,200,000 to account 5566778800 at Sunrise Bank.",
    district: "Kailali",
    type: "diverse"
  },
  {
    title: "Fake Driving License Racket",
    description: "Transport office helper Arjun Basnet (+977-9801234589) issued fake driving licenses without test. Charged Rs 35,000 per license. 28 fake licenses issued. Money collected in account 6677889911 at Sanima Bank. Birgunj transport office involved.",
    district: "Parsa",
    type: "diverse"
  },
  {
    title: "Solar Panel Installation Fraud",
    description: "Green Energy Solutions took advance for solar installation. Owner Madhav Pokharel (+977-9812345690) collected Rs 950,000 from 8 households. Account: 7788990022 at Himalayan Bank. Installed substandard Chinese panels, systems failed within weeks.",
    district: "Makwanpur",
    type: "diverse"
  },
  {
    title: "Fake Ayurvedic Medicine - Diabetes Cure",
    description: "Himalayan Aushadhi Kendra claimed permanent diabetes cure. Sold powder packets for Rs 85,000 per patient. Owner Ganesh Bhattarai (+977-9823456801) collected Rs 1,200,000 from 14 diabetic patients via account 8899001133 at NIC Asia Bank. No medical effect.",
    district: "Palpa",
    type: "diverse"
  },
  {
    title: "Fake Temple Donation Scam",
    description: "Group posing as Pashupatinath Temple committee collected donations for renovation. Leader Mahesh Ghimire (+977-9834567912) used fake receipts. Collected Rs 750,000 via account 9900112244 at Nepal Bangladesh Bank. 45 devotees affected across multiple districts.",
    district: "Kathmandu",
    type: "diverse"
  },
  {
    title: "Fake Visa Processing - Australia Student Visa",
    description: "Dream Abroad Consultancy promised guaranteed Australian student visa. Owner Suman Rijal (+977-9845679023) charged Rs 400,000 per application. 9 students received fake visa stamps. Account: 0011223355 at Standard Chartered Bank. Office: Putalisadak, Kathmandu.",
    district: "Kathmandu",
    type: "diverse"
  },
  {
    title: "Real Estate Double Booking Fraud",
    description: "Property dealer Ramesh Pradhan (+977-9856780134) sold same apartment to 3 different buyers in Bharatpur. Each paid Rs 4,500,000. Total fraud Rs 13,500,000. Payments to accounts 1122334477, 2233445588, 3344556699 at different banks. Used forged ownership documents.",
    district: "Bharatpur",
    type: "diverse"
  },
  {
    title: "Water Supply Pipe Tender Manipulation",
    description: "Municipal contractor Lokendra Baral (+977-9867891245) submitted fake quotations for water pipeline project. Overcharged Rs 2,100,000. Payment via account 4455667700 at Bank of Kathmandu. Supplied substandard HDPE pipes in Tulsipur municipality.",
    district: "Tulsipur",
    type: "diverse"
  },
  {
    title: "Fake Remittance Service",
    description: "Fast Money Transfer claimed to send money to India and Gulf countries. Owner Bijay Rana (+977-9878902356) took Rs 1,850,000 from 32 customers. Money never reached recipients. Account: 5566778811 at Muktinath Bikas Bank. Office suddenly closed in Itahari.",
    district: "Itahari",
    type: "diverse"
  },
  {
    title: "Tourist Guide Extortion Racket",
    description: "Group of fake tourist guides led by Kamal Gurung (+977-9889013467) overcharged tourists in Pokhara. Threatened cancellation if not paid. Collected estimated Rs 650,000 via accounts 6677889922, 7788990033 at Nabil Bank. 18 tourist groups affected.",
    district: "Pokhara",
    type: "diverse"
  },
  {
    title: "Fake Government Tender Information",
    description: "Inside Tender Info service claimed to provide government tender results in advance. Owner Kedar Bhusal (+977-9890124578) charged Rs 75,000 per subscription. 16 contractors paid via account 8899001144 at Citizens Bank International. All information was public data.",
    district: "Lalitpur",
    type: "diverse"
  },
  {
    title: "Cooking Gas Cylinder Weight Manipulation",
    description: "Gas distributor Sunil Paudel (+977-9801235689) supplied underweight LPG cylinders in Sindhupalchok. Each cylinder short by 2-3 kg. Estimated fraud Rs 450,000 affecting 280 households. Business account: 9900112255 at Mega Bank.",
    district: "Sindhupalchok",
    type: "diverse"
  },
  {
    title: "Fake Scholarship Scheme - Foreign Study",
    description: "International Education Foundation announced full scholarships for USA universities. Coordinator Anita Thapa (+977-9812346790) charged Rs 50,000 application fee. 42 students applied. Total collection Rs 2,100,000 to account 0011223366 at Nepal Investment Bank. All fake.",
    district: "Kathmandu",
    type: "diverse"
  },
  {
    title: "Motorcycle Theft and Re-registration Ring",
    description: "Organized gang led by Dinesh Karki (+977-9823457801) stole motorcycles and re-registered with fake documents. 15 motorcycles recovered. Vehicle broker Santosh Ale (+977-9834568912) connected. Money laundered through account 1122334488 at Machhapuchhre Bank.",
    district: "Nuwakot",
    type: "diverse"
  }
];

async function injectData() {
  try {
    const dataPath = path.join(__dirname, '../data/complaints.json');
    const fileContent = await fs.readFile(dataPath, 'utf8');
    const data = JSON.parse(fileContent);

    console.log(`📊 Current complaints: ${data.complaints.length}`);
    console.log(`🔄 Injecting ${fraudCases.length} new diverse fraud cases...`);

    let commonCount = 0;
    let diverseCount = 0;

    fraudCases.forEach((fraudCase, index) => {
      const timestamp = Date.now() + index;
      const complaint = {
        id: `c${timestamp}`,
        title: fraudCase.title,
        description: fraudCase.description,
        district: fraudCase.district,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(), // Random date within last 30 days
        extractedEntities: extractEntitiesFromDescription(fraudCase.description),
        needsManualReview: false
      };

      data.complaints.push(complaint);

      if (fraudCase.type === 'common') {
        commonCount++;
      } else {
        diverseCount++;
      }
    });

    await fs.writeFile(dataPath, JSON.stringify(data, null, 2));

    console.log(`✅ Successfully injected ${fraudCases.length} fraud cases`);
    console.log(`   📱 Common online fraud: ${commonCount} (${Math.round(commonCount/fraudCases.length*100)}%)`);
    console.log(`   🎭 Diverse fraud types: ${diverseCount} (${Math.round(diverseCount/fraudCases.length*100)}%)`);
    console.log(`   📈 Total complaints now: ${data.complaints.length}`);
    console.log('\n🏛️ Fraud types injected:');
    console.log('   - Land/Real Estate Fraud');
    console.log('   - Medical Treatment Scams');
    console.log('   - Fake Marriage Bureau');
    console.log('   - Construction Fraud');
    console.log('   - Fake Government Jobs');
    console.log('   - Vehicle Cloning/Theft');
    console.log('   - Cooperative Embezzlement');
    console.log('   - Fake Education Certificates');
    console.log('   - Foreign Employment Fraud');
    console.log('   - Agricultural Scams');
    console.log('   - Insurance Fraud');
    console.log('   - And 10+ more diverse types...');

  } catch (error) {
    console.error('❌ Error injecting data:', error);
    process.exit(1);
  }
}

function extractEntitiesFromDescription(description) {
  const entities = [];

  // Extract phone numbers
  const phoneRegex = /\+977-\d{10}|\d{10}/g;
  const phones = description.match(phoneRegex);
  if (phones) {
    phones.forEach(phone => entities.push({ type: 'phone', value: phone }));
  }

  // Extract account numbers
  const accountRegex = /account\s+(\d{10})/gi;
  let match;
  while ((match = accountRegex.exec(description)) !== null) {
    entities.push({ type: 'account', value: match[1] });
  }

  // Extract person names (names followed by common indicators)
  const nameRegex = /(?:named|Owner|Suspect|Chairman|manager|technician|dealer|agent)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,3})/g;
  while ((match = nameRegex.exec(description)) !== null) {
    entities.push({ type: 'person', value: match[1] });
  }

  // Extract bank names
  const bankRegex = /(Nepal Bank|Kumari Bank|NMB Bank|Siddhartha Bank|Prabhu Bank|Everest Bank|Global IME Bank|Century Bank|Agriculture Development Bank|Rastriya Banijya Bank|Laxmi Bank|Prime Bank|Citizens Bank|Sunrise Bank|Sanima Bank|Himalayan Bank|NIC Asia Bank|Nepal Bangladesh Bank|Standard Chartered Bank|Bank of Kathmandu|Muktinath Bikas Bank|Nabil Bank|Citizens Bank International|Mega Bank|Nepal Investment Bank|Machhapuchhre Bank)/g;
  const banks = description.match(bankRegex);
  if (banks) {
    banks.forEach(bank => entities.push({ type: 'bank', value: bank }));
  }

  // Extract locations/addresses
  const locationRegex = /(?:Office:|Location:|in)\s+([A-Z][a-z]+(?:-\d+)?(?:,\s+[A-Z][a-z\s]+)?)/g;
  while ((match = locationRegex.exec(description)) !== null) {
    entities.push({ type: 'location', value: match[1] });
  }

  // Extract organizations
  const orgRegex = /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\s+(?:Bureau|Center|Suppliers|Agency|Solutions|Consultancy|Foundation))/g;
  while ((match = orgRegex.exec(description)) !== null) {
    entities.push({ type: 'organization', value: match[1] });
  }

  return entities;
}

injectData();
