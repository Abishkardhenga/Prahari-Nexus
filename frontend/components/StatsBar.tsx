'use client';

import { useEffect, useState } from 'react';

interface Stats {
  total: number;
  linked: number;
  districts: number;
}

interface StatsBarProps {
  refreshTrigger?: number; // Optional prop to trigger refresh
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
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/stats`);

      if (!response.ok) throw new Error('Failed to fetch stats');

      const data = await response.json();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load stats');
      console.error('Stats fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700 text-sm">⚠️ {error}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Total Complaints */}
      <StatCard
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        }
        title="Total Complaints"
        value={stats.total}
        loading={loading}
        color="blue"
        subtitle="Submitted reports"
      />

      {/* Linked Complaints */}
      <StatCard
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        }
        title="Linked Complaints"
        value={stats.linked}
        loading={loading}
        color="green"
        subtitle="Connected via entities"
        percentage={stats.total > 0 ? Math.round((stats.linked / stats.total) * 100) : 0}
      />

      {/* Districts */}
      <StatCard
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        }
        title="Active Districts"
        value={stats.districts}
        loading={loading}
        color="purple"
        subtitle="Regions affected"
      />
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: number;
  loading: boolean;
  color: 'blue' | 'green' | 'purple';
  subtitle: string;
  percentage?: number;
}

function StatCard({ icon, title, value, loading, color, subtitle, percentage }: StatCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200'
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 transition-all hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>

          {loading ? (
            <div className="h-10 w-24 bg-gray-200 animate-pulse rounded"></div>
          ) : (
            <div className="flex items-baseline gap-2">
              <h3 className="text-4xl font-bold text-gray-900">{value.toLocaleString()}</h3>
              {percentage !== undefined && (
                <span className="text-sm font-medium text-gray-500">({percentage}%)</span>
              )}
            </div>
          )}

          <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
        </div>

        <div className={`p-3 rounded-lg border ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
