'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getApiUrl } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';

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

interface RelatedComplaint extends Complaint {
  sharedEntities?: Entity[];
}

export default function ComplaintDetailPage() {
  const router = useRouter();
  const params = useParams();
  const complaintId = params.id as string;

  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [relatedComplaints, setRelatedComplaints] = useState<RelatedComplaint[]>([]);
  const [activeTab, setActiveTab] = useState<'details' | 'entities' | 'related'>('details');

  useEffect(() => {
    if (complaintId) {
      fetchComplaintDetails();
    }
  }, [complaintId]);

  const fetchComplaintDetails = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${getApiUrl()}/api/complaints/${complaintId}`);

      if (!response.ok) {
        throw new Error('Failed to fetch complaint details');
      }

      const data = await response.json();
      setComplaint(data);

      if (data.extractedEntities.length > 0) {
        const allResponse = await fetch(`${getApiUrl()}/api/complaints`);
        const allComplaints = await allResponse.json();

        const related = allComplaints
          .map((c: Complaint) => {
            if (c.id === complaintId) return null;
            // Only show related cases from the SAME district
            if (c.district !== data.district) return null;

            // Find shared entities between current complaint and this complaint
            const sharedEntities = c.extractedEntities.filter((e1: any) =>
              data.extractedEntities.some((e2: any) =>
                e1.type === e2.type && e1.value === e2.value
              )
            );

            if (sharedEntities.length === 0) return null;

            return {
              ...c,
              sharedEntities
            };
          })
          .filter((c: any): c is RelatedComplaint => c !== null)
          .slice(0, 8);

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
      hour12: true,
    });
  };

  const entityIcons: Record<string, string> = {
    person: '👤',
    phone: '📞',
    account: '💳',
    bank: '🏦',
    location: '📍',
    organization: '🏢',
    url: '🔗',
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="bg-slate-50 flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-700">Loading case details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !complaint) {
    return (
      <DashboardLayout>
        <div className="bg-slate-50">
          <main className="max-w-7xl mx-auto px-6 py-12">
            <div className="bg-white border border-red-200 p-8 text-center">
              <div className="w-16 h-16 bg-red-50 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-2">Case Not Found</h2>
              <p className="text-slate-600 mb-6">{error || 'The requested case does not exist in the system'}</p>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Return to Dashboard
              </Link>
            </div>
          </main>
        </div>
      </DashboardLayout>
    );
  }

  const groupedEntities = complaint.extractedEntities.reduce((acc, entity) => {
    if (!acc[entity.type]) acc[entity.type] = [];
    acc[entity.type].push(entity.value);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <DashboardLayout>
      <div className="bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 border border-slate-300 flex items-center justify-center">
                <Image src="/logo.png" alt="Nepal Police" width={32} height={32} className="object-contain" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-slate-500 uppercase">Case</span>
                  {complaint.needsManualReview && (
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-xs font-medium">
                      Review Required
                    </span>
                  )}
                </div>
                <h1 className="text-xl font-semibold text-slate-900">{complaint.title}</h1>
                <p className="text-sm text-slate-500 font-mono">ID: {complaint.id}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => router.back()}
                className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back
              </button>
              <Link
                href="/network"
                className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                Network Graph
              </Link>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 p-4">
                <p className="text-xs text-slate-500 mb-1">District</p>
                <p className="text-lg font-semibold text-slate-900">{complaint.district}</p>
              </div>

              <div className="bg-white border border-slate-200 p-4">
                <p className="text-xs text-slate-500 mb-1">Entities Extracted</p>
                <p className="text-lg font-semibold text-slate-900">{complaint.extractedEntities.length}</p>
              </div>

              <div className="bg-white border border-slate-200 p-4">
                <p className="text-xs text-slate-500 mb-1">Related Cases</p>
                <p className="text-lg font-semibold text-slate-900">{relatedComplaints.length}</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white border border-slate-200">
              <div className="border-b border-slate-200 flex">
                {(['details', 'entities', 'related'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === tab
                        ? 'border-slate-900 text-slate-900'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === 'details' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-medium text-slate-900 mb-3">Description</h3>
                      <div className="bg-slate-50 border border-slate-200 p-4">
                        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{complaint.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="border border-slate-200 p-4">
                        <p className="text-xs text-slate-500 mb-1">Filed On</p>
                        <p className="text-sm font-medium text-slate-900">{formatDate(complaint.createdAt)}</p>
                      </div>
                      <div className="border border-slate-200 p-4">
                        <p className="text-xs text-slate-500 mb-1">Case Type</p>
                        <p className="text-sm font-medium text-slate-900">Fraud Investigation</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'entities' && (
                  <div className="space-y-6">
                    {complaint.extractedEntities.length > 0 ? (
                      <>
                        {Object.entries(groupedEntities).map(([type, values]) => {
                          const icon = entityIcons[type.toLowerCase()] || '📋';
                          return (
                            <div key={type} className="space-y-3">
                              <h4 className="text-sm font-medium text-slate-700 flex items-center gap-2">
                                <span>{icon}</span>
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                                <span className="ml-2 px-2 py-0.5 bg-slate-100 text-slate-600 text-xs">
                                  {values.length}
                                </span>
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {values.map((value, idx) => (
                                  <div
                                    key={idx}
                                    className="bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-700"
                                  >
                                    {value}
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </>
                    ) : (
                      <div className="bg-amber-50 border border-amber-200 p-8 text-center">
                        <p className="text-sm font-medium text-amber-900 mb-1">No Entities Extracted</p>
                        <p className="text-xs text-amber-700">This case requires manual review</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'related' && (
                  <div className="space-y-4">
                    {relatedComplaints.length > 0 ? (
                      relatedComplaints.map((related) => (
                        <Link
                          key={related.id}
                          href={`/complaint/${related.id}`}
                          className="block bg-white border border-slate-200 hover:border-slate-300 p-4 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <p className="text-xs text-slate-500 font-mono mb-1">{related.id}</p>
                              <p className="text-sm font-medium text-slate-900 mb-2">{related.title}</p>
                              <div className="flex items-center gap-4 text-xs text-slate-600 mb-3">
                                <span>{related.district}</span>
                                <span>•</span>
                                <span>{new Date(related.createdAt).toLocaleDateString()}</span>
                                <span>•</span>
                                <span>{related.extractedEntities.length} entities</span>
                              </div>
                            </div>
                          </div>

                          {/* Show WHY they're connected */}
                          {related.sharedEntities && related.sharedEntities.length > 0 && (
                            <div className="bg-blue-50 border border-blue-200 p-3 mt-2">
                              <p className="text-xs font-medium text-blue-900 mb-2">
                                🔗 Connected by {related.sharedEntities.length} shared {related.sharedEntities.length === 1 ? 'entity' : 'entities'}:
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {related.sharedEntities.map((entity, idx) => {
                                  const icon = entityIcons[entity.type] || '📋';
                                  return (
                                    <div
                                      key={idx}
                                      className="inline-flex items-center gap-1 bg-white border border-blue-300 px-2 py-1 text-xs"
                                    >
                                      <span>{icon}</span>
                                      <span className="font-medium text-blue-900">{entity.type}:</span>
                                      <span className="text-blue-700">{entity.value}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </Link>
                      ))
                    ) : (
                      <div className="bg-slate-50 border border-slate-200 p-8 text-center">
                        <p className="text-sm text-slate-600">No related cases found</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 p-6">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Entity Summary</h3>
              <div className="space-y-3">
                {Object.entries(groupedEntities).map(([type, values]) => (
                  <div key={type} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                    <span className="font-medium text-slate-900">{values.length}</span>
                  </div>
                ))}
                {Object.keys(groupedEntities).length === 0 && (
                  <p className="text-sm text-slate-500">No entities extracted</p>
                )}
              </div>
            </div>

            {relatedComplaints.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 p-6">
                <h3 className="text-sm font-semibold text-blue-900 mb-3">Network Analysis</h3>
                <p className="text-sm text-blue-800 mb-4">
                  This case is connected to {relatedComplaints.length} other case{relatedComplaints.length !== 1 ? 's' : ''} through shared entities.
                </p>

                {/* Connection breakdown */}
                <div className="bg-white border border-blue-200 p-3 mb-4 space-y-2">
                  <p className="text-xs font-medium text-slate-700 mb-2">Connections by type:</p>
                  {(() => {
                    const connectionTypes: Record<string, number> = {};
                    relatedComplaints.forEach(rc => {
                      rc.sharedEntities?.forEach(e => {
                        connectionTypes[e.type] = (connectionTypes[e.type] || 0) + 1;
                      });
                    });
                    return Object.entries(connectionTypes).map(([type, count]) => (
                      <div key={type} className="flex items-center justify-between text-xs">
                        <span className="text-slate-600 flex items-center gap-1">
                          <span>{entityIcons[type] || '📋'}</span>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </span>
                        <span className="font-medium text-blue-900">{count} connection{count !== 1 ? 's' : ''}</span>
                      </div>
                    ));
                  })()}
                </div>

                <Link
                  href="/network"
                  className="block w-full px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 text-center text-sm transition-colors"
                >
                  View Network Graph
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
      </div>
    </DashboardLayout>
  );
}
