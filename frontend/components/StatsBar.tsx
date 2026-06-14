'use client';

import { useEffect, useState } from 'react';
import { getApiUrl } from '@/lib/api';

interface Stats {
  total: number;
  linked: number;
  districts: number;
}

interface StatsBarProps {
  refreshTrigger?: number;
}

export default function StatsBar({ refreshTrigger = 0 }: StatsBarProps) {
  const [stats, setStats] = useState<Stats>({ total: 0, linked: 0, districts: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, [refreshTrigger]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${getApiUrl()}/api/stats`);

      if (!response.ok) throw new Error('Failed to fetch statistics');

      const data = await response.json();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load statistics');
      console.error('Stats fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="bg-red-50 border-2 border-red-200 p-4">
        <p className="text-red-900 text-sm font-semibold">⚠ {error}</p>
      </div>
    );
  }

  const linkageRate = stats.total > 0 ? Math.round((stats.linked / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {/* Total Cases */}
      <StatCard
        label="Total Cases Filed"
        value={stats.total}
        loading={loading}
        color="border-gray-300"
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        }
      />

      {/* Linked Cases */}
      <StatCard
        label="Linked Cases"
        value={stats.linked}
        loading={loading}
        color="border-blue-300"
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        }
        subtitle={`${linkageRate}% of total cases`}
      />

      {/* Districts */}
      <StatCard
        label="Active Districts"
        value={stats.districts}
        loading={loading}
        color="border-green-300"
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        }
        subtitle="Geographic coverage"
      />

      {/* Linkage Rate */}
      <StatCard
        label="Linkage Rate"
        value={`${linkageRate}%`}
        loading={loading}
        color="border-purple-300"
        icon={
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        }
        subtitle="Pattern detection"
      />
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
  loading: boolean;
  color: string;
  icon: React.ReactNode;
  subtitle?: string;
}

function StatCard({ label, value, loading, color, icon, subtitle }: StatCardProps) {
  return (
    <div className={`bg-white border-2 ${color} p-5`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wide mb-2">{label}</p>
          {loading ? (
            <div className="h-10 w-20 bg-gray-200 animate-pulse"></div>
          ) : (
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
            </div>
          )}
          {subtitle && !loading && (
            <p className="text-xs text-gray-600 mt-1 font-medium">{subtitle}</p>
          )}
        </div>

        <div className="w-12 h-12 bg-gray-50 border border-gray-300 flex items-center justify-center text-gray-600">
          {icon}
        </div>
      </div>
    </div>
  );
}
