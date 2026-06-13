'use client';

import ComplaintCard from '@/components/ComplaintCard';

const sampleComplaints = [
  {
    id: 'c1718264400000',
    title: 'Fraudulent Transaction from Unknown Account',
    description: 'I received a call from someone claiming to be from Nepal Bank. They asked for my account details and OTP. Later I found Rs 50,000 was transferred from my account 9876543210 to account 1234567890. The person identified himself as Ramesh Kumar and used phone number +977-9841234567.',
    district: 'Kathmandu',
    createdAt: '2024-06-13T05:30:00.000Z',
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
    id: 'c1718264500000',
    title: 'Fake Investment Scheme',
    description: 'A person named Sita Sharma contacted me via WhatsApp +977-9823456789 offering double returns in 30 days. She claimed to represent Global Investment Ltd and asked me to transfer money to account 5555666677. This seems like a scam.',
    district: 'Pokhara',
    createdAt: '2024-06-13T06:45:00.000Z',
    extractedEntities: [
      { type: 'person', value: 'Sita Sharma' },
      { type: 'phone', value: '+977-9823456789' },
      { type: 'account', value: '5555666677' },
      { type: 'organization', value: 'Global Investment Ltd' }
    ],
    needsManualReview: false
  },
  {
    id: 'c1718264600000',
    title: 'Online Shopping Scam',
    description: 'Ordered a laptop from an online store but received a broken phone instead. No response from customer service.',
    district: 'Lalitpur',
    createdAt: '2024-06-13T07:15:00.000Z',
    extractedEntities: [],
    needsManualReview: true
  },
  {
    id: 'c1718264700000',
    title: 'Identity Theft via Social Media',
    description: 'Someone created a fake Facebook profile using my name and photos. They are messaging my friends asking for money. The fake account phone number is +977-9812345678 and they claim to work at Himalayan Bank.',
    district: 'Kathmandu',
    createdAt: '2024-06-13T08:00:00.000Z',
    extractedEntities: [
      { type: 'phone', value: '+977-9812345678' },
      { type: 'bank', value: 'Himalayan Bank' }
    ],
    needsManualReview: false
  }
];

export default function DemoPage() {
  const handleCardClick = (complaint: typeof sampleComplaints[0]) => {
    alert(`Clicked on complaint: ${complaint.title}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Complaint Card Demo
          </h1>
          <p className="text-gray-600">
            Showcasing different states of the ComplaintCard component
          </p>
        </div>

        {/* Grid of Complaints */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sampleComplaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onClick={() => handleCardClick(complaint)}
            />
          ))}
        </div>

        {/* Single Card Example (no onClick) */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Non-Interactive Card (No onClick)
          </h2>
          <ComplaintCard complaint={sampleComplaints[0]} />
        </div>
      </div>
    </div>
  );
}
