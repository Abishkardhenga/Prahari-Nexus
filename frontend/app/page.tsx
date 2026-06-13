'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [stats, setStats] = useState({ total: 0, linked: 0, districts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/stats`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-slate-100 border border-slate-300 flex items-center justify-center">
              <Image src="/logo.png" alt="Nepal Police" width={48} height={48} className="object-contain" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Prahari Nexus
              </h1>
              <p className="text-sm text-slate-600">
                Nepal Police Intelligence Analysis System
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview Text */}
        <div className="mb-8">
          <p className="text-slate-700 leading-relaxed">
            Intelligence platform for fraud detection, pattern analysis, and network visualization. For authorized Nepal Police officers and government personnel.
          </p>
        </div>

        {/* Statistics */}
        <div className="bg-white border border-slate-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">System Overview</h2>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">
                {loading ? '—' : stats.total}
              </div>
              <div className="text-sm text-slate-600">
                Total Cases Processed
              </div>
            </div>

            <div className="border-l border-slate-200 pl-8">
              <div className="text-3xl font-bold text-slate-900 mb-1">
                {loading ? '—' : stats.linked}
              </div>
              <div className="text-sm text-slate-600">
                Network Connections
              </div>
            </div>

            <div className="border-l border-slate-200 pl-8">
              <div className="text-3xl font-bold text-slate-900 mb-1">
                {loading ? '—' : stats.districts}
              </div>
              <div className="text-sm text-slate-600">
                Districts Monitored
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link href="/dashboard" className="block bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Case Dashboard</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  View and manage all fraud cases. Filter by status, district, and investigation stage.
                </p>
              </div>
            </div>
          </Link>

          <Link href="/submit" className="block bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">File New Report</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Submit a new fraud complaint with AI-powered entity extraction and automatic case linking.
                </p>
              </div>
            </div>
          </Link>

          <Link href="/network" className="block bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 013.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Intelligence Graph</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Visualize fraud networks and connections between suspects, accounts, and cases.
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Heatmap Card */}
        <Link href="/heatmap" className="block bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 013.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Geographic Heatmap</h3>
                <p className="text-sm text-slate-600">
                  District-wise fraud intensity mapping across Nepal
                </p>
              </div>
            </div>
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </Link>

        {/* Features */}
        <div className="bg-white border border-slate-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">System Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <div className="text-slate-600 mt-1">•</div>
              <div>
                <h3 className="font-medium text-slate-900 mb-1">AI Entity Extraction</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Automatic extraction of persons, phone numbers, accounts, banks, and locations from fraud reports
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="text-slate-600 mt-1">•</div>
              <div>
                <h3 className="font-medium text-slate-900 mb-1">Pattern Recognition</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Identify relationships between cases through shared entities and common patterns
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="text-slate-600 mt-1">•</div>
              <div>
                <h3 className="font-medium text-slate-900 mb-1">Graph Database</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Neo4j-powered network analysis for fraud ring detection and criminal network visualization
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="text-slate-600 mt-1">•</div>
              <div>
                <h3 className="font-medium text-slate-900 mb-1">District Coverage</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Monitoring across all 77 districts of Nepal with geographic hotspot identification
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="bg-amber-50 border border-amber-200 p-4 text-center">
          <p className="text-sm text-amber-900">
            <span className="font-semibold">Restricted Access:</span> For Nepal Police officers and authorized government personnel only
          </p>
        </div>
      </div>
    </div>
  );
}
