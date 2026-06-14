'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StatsBar from '@/components/StatsBar';
import ComplaintCard from '@/components/ComplaintCard';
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

export default function DashboardPage() {
  const router = useRouter();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'linked' | 'review'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'oldest'>('recent');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    fetchComplaints();
  }, [refreshTrigger]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${getApiUrl()}/api/complaints`);

      if (!response.ok) throw new Error('Failed to fetch case records');

      const data = await response.json();
      setComplaints(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load case records');
      console.error('Complaints fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleComplaintClick = (complaint: Complaint) => {
    router.push(`/complaint/${complaint.id}`);
  };

  // Filter complaints
  const filteredComplaints = complaints.filter(complaint => {
    if (filter === 'linked') return complaint.extractedEntities.length > 0;
    if (filter === 'review') return complaint.needsManualReview;
    return true;
  });

  // Sort complaints
  const sortedComplaints = [...filteredComplaints].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortBy === 'recent' ? dateB - dateA : dateA - dateB;
  });

  return (
    <DashboardLayout>
      <div className="max-w-full">
        {/* Page Header */}
        <div className="mb-6 pb-5 border-b-2 border-gray-200 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-[#1E3A5F] mb-1">Case Dashboard</h1>
            <p className="text-sm text-gray-600">Review and manage filed reports</p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="px-4 py-2 bg-[#1E3A5F] text-white text-sm font-semibold border-2 border-[#1E3A5F] hover:bg-[#152B47] disabled:bg-gray-400 disabled:border-gray-400 transition-colors"
          >
            {loading ? 'Refreshing...' : 'Refresh Data'}
          </button>
        </div>

        {/* Stats Bar */}
        <div className="mb-8">
          <StatsBar refreshTrigger={refreshTrigger} />
        </div>

        {/* Filters and Controls */}
        <div className="bg-white border-2 border-gray-200 p-4 mb-6">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            {/* Filter Buttons */}
            <div className="flex gap-2">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wide py-2">Filter:</span>
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 text-xs font-bold uppercase border-2 transition-colors ${
                  filter === 'all'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#1E3A5F]'
                }`}
              >
                All Cases ({complaints.length})
              </button>
              <button
                onClick={() => setFilter('linked')}
                className={`px-4 py-2 text-xs font-bold uppercase border-2 transition-colors ${
                  filter === 'linked'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#1E3A5F]'
                }`}
              >
                Linked ({complaints.filter(c => c.extractedEntities.length > 0).length})
              </button>
              <button
                onClick={() => setFilter('review')}
                className={`px-4 py-2 text-xs font-bold uppercase border-2 transition-colors ${
                  filter === 'review'
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-[#1E3A5F]'
                }`}
              >
                Review Required ({complaints.filter(c => c.needsManualReview).length})
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'recent' | 'oldest')}
                className="px-3 py-2 border-2 border-gray-300 text-xs font-semibold text-gray-900 bg-white focus:border-[#1E3A5F] focus:outline-none"
              >
                <option value="recent">Most Recent</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 p-4 mb-6">
            <p className="text-red-900 font-semibold">⚠ {error}</p>
          </div>
        )}

        {/* Complaints Grid */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white border-2 border-gray-200 p-6 animate-pulse">
                <div className="h-6 bg-gray-200 w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 w-full mb-2"></div>
                <div className="h-4 bg-gray-200 w-5/6 mb-4"></div>
                <div className="flex gap-2">
                  <div className="h-6 bg-gray-200 w-16"></div>
                  <div className="h-6 bg-gray-200 w-20"></div>
                </div>
              </div>
            ))}
          </div>
        ) : sortedComplaints.length === 0 ? (
          <div className="bg-white border-2 border-gray-200 p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-bold text-gray-900 mb-2">No Cases Found</h3>
            <p className="text-sm text-gray-600">
              {filter !== 'all'
                ? 'Try adjusting the filter criteria'
                : 'No case records available in the system'}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {sortedComplaints.map(complaint => (
                <ComplaintCard
                  key={complaint.id}
                  complaint={complaint}
                  onClick={() => handleComplaintClick(complaint)}
                />
              ))}
            </div>

            {/* Results Summary */}
            <div className="mt-6 p-4 bg-white border-2 border-gray-200 text-center">
              <p className="text-xs font-semibold text-gray-700">
                Displaying {sortedComplaints.length} of {complaints.length} total cases
              </p>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
