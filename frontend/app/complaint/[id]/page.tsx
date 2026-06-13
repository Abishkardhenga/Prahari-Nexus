'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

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

export default function ComplaintDetailPage() {
  const router = useRouter();
  const params = useParams();
  const complaintId = params.id as string;

  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [relatedComplaints, setRelatedComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    if (complaintId) {
      fetchComplaintDetails();
    }
  }, [complaintId]);

  const fetchComplaintDetails = async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch single complaint
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/complaints/${complaintId}`);

      if (!response.ok) {
        throw new Error('Failed to fetch complaint details');
      }

      const data = await response.json();
      setComplaint(data);

      // Fetch all complaints to find related ones
      if (data.extractedEntities.length > 0) {
        const allResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/complaints`);
        const allComplaints = await allResponse.json();

        // Find related complaints (same entities)
        const related = allComplaints.filter((c: Complaint) => {
          if (c.id === complaintId) return false;
          return c.extractedEntities.some(e1 =>
            data.extractedEntities.some(e2 =>
              e1.type === e2.type && e1.value === e2.value
            )
          );
        }).slice(0, 5); // Limit to 5 related complaints

        setRelatedComplaints(related);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load complaint');
      console.error('Complaint fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  // Entity type styling
  const entityColors: Record<string, string> = {
    person: 'bg-blue-50 text-blue-900 border-blue-300',
    phone: 'bg-green-50 text-green-900 border-green-300',
    account: 'bg-purple-50 text-purple-900 border-purple-300',
    bank: 'bg-amber-50 text-amber-900 border-amber-300',
    location: 'bg-red-50 text-red-900 border-red-300',
    organization: 'bg-indigo-50 text-indigo-900 border-indigo-300',
    url: 'bg-pink-50 text-pink-900 border-pink-300',
  };

  const entityIcons: Record<string, string> = {
    person: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
    phone: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    account: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
    bank: 'M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z',
    location: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
    organization: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#1E3A5F] mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading case details...</p>
        </div>
      </div>
    );
  }

  if (error || !complaint) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-[1400px] mx-auto px-6 py-8">
          <div className="bg-red-50 border-2 border-red-200 p-8 text-center">
            <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-xl font-bold text-red-900 mb-2">Error Loading Case</h2>
            <p className="text-red-700 mb-6">{error || 'Case not found'}</p>
            <Link
              href="/dashboard"
              className="inline-block px-6 py-3 bg-[#1E3A5F] text-white font-semibold hover:bg-[#152B47] transition-colors"
            >
              Return to Dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const groupedEntities = complaint.extractedEntities.reduce((acc, entity) => {
    if (!acc[entity.type]) acc[entity.type] = [];
    acc[entity.type].push(entity.value);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-[1400px] mx-auto px-6 py-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-sm mb-6">
          <Link href="/dashboard" className="text-[#1E3A5F] hover:underline font-medium">
            Dashboard
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">Case Details</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-semibold">{complaint.id}</span>
        </nav>

        {/* Action Bar */}
        <div className="mb-6 flex justify-between items-center">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 font-semibold hover:border-[#1E3A5F] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          <div className="flex gap-3">
            <Link
              href="/network"
              className="px-4 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
            >
              View Network Graph
            </Link>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 font-semibold hover:border-[#1E3A5F] transition-colors"
            >
              Print Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Case Header */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-[#1E3A5F] text-white text-xs font-bold uppercase tracking-wide">
                      Case Report
                    </span>
                    {complaint.needsManualReview && (
                      <span className="px-3 py-1 bg-amber-500 text-white text-xs font-bold uppercase tracking-wide">
                        ⚠ Manual Review Required
                      </span>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{complaint.title}</h1>
                  <p className="text-sm font-mono text-gray-600">Case ID: {complaint.id}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1E3A5F] bg-opacity-10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-bold">District</p>
                    <p className="text-sm font-semibold text-gray-900">{complaint.district}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1E3A5F] bg-opacity-10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-bold">Filed On</p>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(complaint.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Description */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Detailed Description
              </h2>
              <div className="bg-gray-50 border border-gray-200 p-4">
                <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{complaint.description}</p>
              </div>
            </div>

            {/* Extracted Entities */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                Extracted Intelligence ({complaint.extractedEntities.length})
              </h2>

              {complaint.extractedEntities.length > 0 ? (
                <div className="space-y-4">
                  {Object.entries(groupedEntities).map(([type, values]) => (
                    <div key={type} className="border-l-4 border-[#1E3A5F] pl-4">
                      <h3 className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={entityIcons[type.toLowerCase()] || 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z'} />
                        </svg>
                        {type.charAt(0).toUpperCase() + type.slice(1)} ({values.length})
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {values.map((value, idx) => (
                          <span
                            key={idx}
                            className={`px-3 py-2 text-sm font-semibold border-2 ${
                              entityColors[type.toLowerCase()] || 'bg-gray-50 text-gray-800 border-gray-300'
                            }`}
                          >
                            {value}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-amber-50 border-2 border-amber-200 p-6 text-center">
                  <svg className="w-12 h-12 text-amber-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="text-sm font-semibold text-amber-900">No entities extracted automatically</p>
                  <p className="text-xs text-amber-700 mt-1">This case requires manual review by an officer</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Case Status */}
            <div className="bg-white border-2 border-gray-200 p-6">
              <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide">Case Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-xs font-semibold text-gray-600">Intelligence Status</span>
                  <span className={`px-2 py-1 text-xs font-bold uppercase ${
                    complaint.extractedEntities.length > 0
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {complaint.extractedEntities.length > 0 ? 'Processed' : 'Pending'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-xs font-semibold text-gray-600">Entities Extracted</span>
                  <span className="px-2 py-1 text-xs font-bold bg-blue-100 text-blue-800">
                    {complaint.extractedEntities.length}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs font-semibold text-gray-600">Network Links</span>
                  <span className="px-2 py-1 text-xs font-bold bg-purple-100 text-purple-800">
                    {relatedComplaints.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Related Cases */}
            {relatedComplaints.length > 0 && (
              <div className="bg-white border-2 border-gray-200 p-6">
                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wide flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  Related Cases ({relatedComplaints.length})
                </h3>
                <div className="space-y-3">
                  {relatedComplaints.map((related) => (
                    <Link
                      key={related.id}
                      href={`/complaint/${related.id}`}
                      className="block p-3 bg-gray-50 border border-gray-200 hover:border-[#1E3A5F] hover:bg-blue-50 transition-all"
                    >
                      <p className="text-xs font-mono text-gray-500 mb-1">{related.id}</p>
                      <p className="text-sm font-semibold text-gray-900 mb-1 line-clamp-1">{related.title}</p>
                      <p className="text-xs text-gray-600">{related.district}</p>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/network"
                  className="block mt-4 pt-3 border-t border-gray-200 text-xs font-semibold text-[#1E3A5F] hover:underline text-center"
                >
                  View Full Network Graph →
                </Link>
              </div>
            )}

            {/* Actions */}
            <div className="bg-blue-50 border-2 border-blue-200 p-6">
              <h3 className="text-sm font-bold text-blue-900 mb-4 uppercase tracking-wide">Actions</h3>
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors">
                  Update Status
                </button>
                <button className="w-full px-4 py-2 bg-white border-2 border-blue-300 text-blue-900 text-sm font-semibold hover:bg-blue-50 transition-colors">
                  Add Notes
                </button>
                <button className="w-full px-4 py-2 bg-white border-2 border-blue-300 text-blue-900 text-sm font-semibold hover:bg-blue-50 transition-colors">
                  Export Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
