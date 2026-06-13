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
    minute: '2-digit'
  });

  // Group entities by type
  const entityGroups = extractedEntities.reduce((acc, entity) => {
    if (!acc[entity.type]) acc[entity.type] = [];
    acc[entity.type].push(entity.value);
    return acc;
  }, {} as Record<string, string[]>);

  // Entity type colors
  const entityColors: Record<string, string> = {
    person: 'bg-blue-100 text-blue-800',
    phone: 'bg-green-100 text-green-800',
    account: 'bg-purple-100 text-purple-800',
    bank: 'bg-yellow-100 text-yellow-800',
    location: 'bg-red-100 text-red-800',
    organization: 'bg-indigo-100 text-indigo-800'
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg shadow-md p-6 border border-gray-200 transition-all ${
        onClick ? 'cursor-pointer hover:shadow-lg hover:border-blue-300' : ''
      }`}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {district}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formattedDate}
            </span>
          </div>
        </div>

        {/* Manual Review Badge */}
        {needsManualReview && (
          <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
            Needs Review
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-gray-700 text-sm mb-4 line-clamp-3">{description}</p>

      {/* Extracted Entities */}
      {extractedEntities.length > 0 ? (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            Extracted Entities
          </h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(entityGroups).map(([type, values]) => (
              <div key={type} className="flex flex-wrap gap-1">
                {values.map((value, idx) => (
                  <span
                    key={`${type}-${idx}`}
                    className={`px-2 py-1 text-xs font-medium rounded-md ${
                      entityColors[type.toLowerCase()] || 'bg-gray-100 text-gray-800'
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
        <div className="text-center py-3 bg-gray-50 rounded-md">
          <p className="text-sm text-gray-500">No entities extracted yet</p>
        </div>
      )}

      {/* Entity Count Footer */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>{extractedEntities.length} entities found</span>
          {onClick && (
            <span className="text-blue-600 font-medium flex items-center gap-1">
              View Details
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
