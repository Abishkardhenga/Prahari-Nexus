'use client';

interface Entity {
  type: string;
  value: string;
}

interface Complaint {
  id: string;
  title: string;
  description: string;
  district: string;
  createdAt: string;
  extractedEntities: Entity[];
  needsManualReview?: boolean;
}

interface ComplaintCardProps {
  complaint: Complaint;
  onClick?: () => void;
}

export default function ComplaintCard({ complaint, onClick }: ComplaintCardProps) {
  const { title, description, district, createdAt, extractedEntities, needsManualReview } = complaint;

  // Format date
  const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  // Group entities by type
  const entityGroups = extractedEntities.reduce((acc, entity) => {
    if (!acc[entity.type]) acc[entity.type] = [];
    acc[entity.type].push(entity.value);
    return acc;
  }, {} as Record<string, string[]>);

  // Entity type styling (government-grade colors)
  const entityColors: Record<string, string> = {
    person: 'bg-blue-50 text-blue-900 border-blue-200',
    phone: 'bg-green-50 text-green-900 border-green-200',
    account: 'bg-purple-50 text-purple-900 border-purple-200',
    bank: 'bg-amber-50 text-amber-900 border-amber-200',
    location: 'bg-red-50 text-red-900 border-red-200',
    organization: 'bg-indigo-50 text-indigo-900 border-indigo-200',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white border-2 border-gray-200 p-5 transition-all ${
        onClick ? 'cursor-pointer hover:border-[#1E3A5F] hover:shadow-md' : ''
      }`}
    >
      {/* Header Row */}
      <div className="flex justify-between items-start mb-4 pb-3 border-b border-gray-200">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">
              Case ID: {complaint.id}
            </span>
            {needsManualReview && (
              <span className="px-2 py-0.5 bg-amber-50 text-amber-900 text-[10px] font-bold uppercase border border-amber-200">
                Review Required
              </span>
            )}
          </div>
          <h3 className="text-base font-bold text-gray-900 mb-2 leading-tight">{title}</h3>
        </div>
      </div>

      {/* Meta Information */}
      <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="text-xs font-semibold text-gray-700">{district} District</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs text-gray-600">{formattedDate}</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-700 leading-relaxed mb-4 line-clamp-2">{description}</p>

      {/* Extracted Entities */}
      {extractedEntities.length > 0 ? (
        <div className="space-y-2">
          <h4 className="text-[10px] font-bold text-gray-600 uppercase tracking-wide">
            Extracted Intelligence ({extractedEntities.length})
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(entityGroups).map(([type, values]) => (
              <div key={type} className="flex flex-wrap gap-1.5">
                {values.map((value, idx) => (
                  <span
                    key={`${type}-${idx}`}
                    className={`px-2 py-1 text-[10px] font-semibold uppercase border ${
                      entityColors[type.toLowerCase()] || 'bg-gray-50 text-gray-800 border-gray-200'
                    }`}
                    title={type}
                  >
                    {value}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 border border-gray-200 p-3">
          <p className="text-xs text-gray-600 font-medium text-center">No entities extracted - Manual review required</p>
        </div>
      )}

      {/* Footer */}
      {onClick && (
        <div className="mt-4 pt-3 border-t border-gray-200">
          <span className="text-xs font-semibold text-[#1E3A5F] hover:underline">
            View Full Report →
          </span>
        </div>
      )}
    </div>
  );
}
