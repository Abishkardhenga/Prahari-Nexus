'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { getApiUrl } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';

// Dynamically import enhanced map component (no SSR for Leaflet)
const EnhancedNepalMap = dynamic(() => import('@/components/EnhancedNepalMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[700px] bg-gray-800 flex items-center justify-center rounded-lg border-2 border-gray-700">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
        <p className="text-white font-semibold text-lg">Loading Enhanced Map...</p>
        <p className="text-gray-400 text-sm mt-2">Preparing interactive visualization</p>
      </div>
    </div>
  ),
});

interface Complaint {
  id: string;
  title: string;
  description: string;
  district: string;
  createdAt: string;
  extractedEntities: any[];
  needsManualReview?: boolean;
}

interface DistrictData {
  district: string;
  count: number;
  percentage: number;
  cases: Complaint[];
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  trend?: 'up' | 'down' | 'stable';
}

export default function HeatmapPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [districtData, setDistrictData] = useState<DistrictData[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<string>('all');
  const [showLabels, setShowLabels] = useState(true);
  const [showProvinces, setShowProvinces] = useState(true);
  const [viewMode, setViewMode] = useState<'map' | 'grid'>('map');

  useEffect(() => {
    fetchData();

    if (autoRefresh) {
      const interval = setInterval(() => {
        fetchData();
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const fetchData = async () => {
    try {
      const response = await fetch(`${getApiUrl()}/api/complaints`);
      const data = await response.json();
      setComplaints(data);
      processDistrictData(data);
      setLastUpdate(new Date());
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const processDistrictData = (data: Complaint[]) => {
    const districtMap = new Map<string, Complaint[]>();

    data.forEach(complaint => {
      const existing = districtMap.get(complaint.district) || [];
      districtMap.set(complaint.district, [...existing, complaint]);
    });

    const processed: DistrictData[] = Array.from(districtMap.entries()).map(([district, cases]) => {
      const count = cases.length;
      const percentage = (count / data.length) * 100;

      let riskLevel: 'critical' | 'high' | 'medium' | 'low' = 'low';
      if (count >= 5) riskLevel = 'critical';
      else if (count >= 3) riskLevel = 'high';
      else if (count >= 2) riskLevel = 'medium';

      // Simple trend calculation (could be enhanced with historical data)
      const trend: 'up' | 'down' | 'stable' = count >= 5 ? 'up' : count <= 1 ? 'stable' : 'up';

      return { district, count, percentage, cases, riskLevel, trend };
    });

    processed.sort((a, b) => b.count - a.count);
    setDistrictData(processed);
  };

  // Filtered districts based on search and risk filter
  const filteredDistricts = useMemo(() => {
    return districtData.filter(d => {
      const matchesSearch = d.district.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRisk = riskFilter === 'all' || d.riskLevel === riskFilter;
      return matchesSearch && matchesRisk;
    });
  }, [districtData, searchQuery, riskFilter]);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  const getRiskBorderColor = (level: string) => {
    switch (level) {
      case 'critical': return 'border-red-600';
      case 'high': return 'border-orange-500';
      case 'medium': return 'border-yellow-500';
      case 'low': return 'border-green-500';
      default: return 'border-gray-400';
    }
  };

  const totalCases = complaints.length;
  const criticalDistricts = districtData.filter(d => d.riskLevel === 'critical').length;
  const highRiskDistricts = districtData.filter(d => d.riskLevel === 'high').length;
  const avgCasesPerDistrict = districtData.length > 0 ? (totalCases / districtData.length).toFixed(1) : '0';

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-500 mx-auto mb-6"></div>
          <p className="text-white font-bold text-xl">Loading Intelligence Data...</p>
          <p className="text-gray-400 mt-2">Analyzing fraud patterns across Nepal</p>
        </div>
      </div>
    );
  }

  const selectedDistrictData = selectedDistrict
    ? districtData.find(d => d.district.toLowerCase() === selectedDistrict.toLowerCase())
    : null;

  return (
    <DashboardLayout>
    <div className="bg-gray-900">
      {/* Enhanced Top Bar */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 border-b-2 border-gray-700">
        <div className="max-w-[1800px] mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center rounded-lg shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 013.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  Fraud Intelligence Heatmap
                  <span className="px-2 py-1 bg-blue-600 text-xs rounded font-bold">ENHANCED</span>
                </h1>
                <p className="text-sm text-gray-400">Geographic Distribution & Pattern Analysis</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
                <p className="text-xs text-gray-400">Last Updated</p>
                <p className="text-sm font-bold text-white">{lastUpdate.toLocaleTimeString()}</p>
              </div>

              <button
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                  autoRefresh
                    ? 'bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-600/50'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <span className="flex items-center gap-2">
                  {autoRefresh ? (
                    <>
                      <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                      LIVE
                    </>
                  ) : (
                    <>
                      <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                      PAUSED
                    </>
                  )}
                </span>
              </button>

              <button
                onClick={fetchData}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-all rounded-lg shadow-lg shadow-blue-600/50 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>

              <Link
                href="/dashboard"
                className="px-4 py-2 bg-gray-700 text-white text-sm font-semibold hover:bg-gray-600 transition-colors rounded-lg"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-[1800px] mx-auto px-6 py-6">
        {/* Enhanced Statistics Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 border-2 border-blue-500 rounded-lg shadow-xl transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-5xl font-bold text-white">{totalCases}</span>
            </div>
            <p className="text-blue-100 font-semibold text-lg">Total Cases</p>
            <p className="text-xs text-blue-200 mt-1">Nationwide fraud reports</p>
          </div>

          <div className="bg-gradient-to-br from-red-600 to-red-700 p-6 border-2 border-red-500 rounded-lg shadow-xl transform hover:scale-105 transition-transform relative overflow-hidden">
            <div className="absolute inset-0 bg-red-400 opacity-10 animate-pulse"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <span className="text-5xl font-bold text-white">{criticalDistricts}</span>
              </div>
              <p className="text-red-100 font-semibold text-lg">Critical Zones</p>
              <p className="text-xs text-red-200 mt-1">Requires immediate attention</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-6 border-2 border-orange-500 rounded-lg shadow-xl transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-5xl font-bold text-white">{highRiskDistricts}</span>
            </div>
            <p className="text-orange-100 font-semibold text-lg">High Risk</p>
            <p className="text-xs text-orange-200 mt-1">Elevated fraud activity</p>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-purple-700 p-6 border-2 border-purple-500 rounded-lg shadow-xl transform hover:scale-105 transition-transform">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-white bg-opacity-20 rounded-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <span className="text-5xl font-bold text-white">{avgCasesPerDistrict}</span>
            </div>
            <p className="text-purple-100 font-semibold text-lg">Avg per District</p>
            <p className="text-xs text-purple-200 mt-1">Cases per affected area</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Map Section with Controls */}
          <div className="col-span-2 space-y-4">
            {/* Search and Filter Bar */}
            <div className="bg-gray-800 border-2 border-gray-700 p-4 rounded-lg">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Search districts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 pl-10 bg-gray-900 border-2 border-gray-700 text-white rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                  <svg className="absolute left-3 top-3 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>

                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="px-4 py-2 bg-gray-900 border-2 border-gray-700 text-white rounded-lg focus:border-blue-500 focus:outline-none font-semibold"
                >
                  <option value="all">All Risk Levels</option>
                  <option value="critical">🔴 Critical</option>
                  <option value="high">🟠 High</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="low">🟢 Low</option>
                </select>

                <div className="flex gap-2 bg-gray-900 border-2 border-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('map')}
                    className={`px-3 py-1 rounded ${viewMode === 'map' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    Map
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1 rounded ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    Grid
                  </button>
                </div>
              </div>

              {/* Map Controls */}
              <div className="flex gap-3 mt-3">
                <label className="flex items-center gap-2 text-sm text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showLabels}
                    onChange={(e) => setShowLabels(e.target.checked)}
                    className="w-4 h-4"
                  />
                  Show Labels
                </label>
                <label className="flex items-center gap-2 text-sm text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showProvinces}
                    onChange={(e) => setShowProvinces(e.target.checked)}
                    className="w-4 h-4"
                  />
                  Show Provinces
                </label>
              </div>
            </div>

            {/* Map or Grid View */}
            <div className="bg-gray-800 border-2 border-gray-700 p-6 rounded-lg">
              {viewMode === 'map' ? (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-white mb-1">Enhanced Interactive Map</h2>
                      <p className="text-sm text-gray-400">Click districts to explore fraud patterns</p>
                    </div>
                  </div>

                  <div className="bg-gray-900 rounded-lg overflow-hidden border-2 border-gray-700">
                    <EnhancedNepalMap
                      districtData={filteredDistricts}
                      onDistrictClick={setSelectedDistrict}
                      selectedDistrict={selectedDistrict}
                      showLabels={showLabels}
                      showProvinces={showProvinces}
                    />
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {filteredDistricts.map((district) => (
                    <button
                      key={district.district}
                      onClick={() => setSelectedDistrict(district.district)}
                      className={`${getRiskColor(district.riskLevel)} bg-opacity-80 hover:bg-opacity-100 p-4 rounded-lg border-2 ${getRiskBorderColor(district.riskLevel)} transition-all ${
                        selectedDistrict === district.district ? 'ring-4 ring-blue-500 scale-105' : ''
                      }`}
                    >
                      <p className="text-sm font-bold text-white mb-1">{district.district}</p>
                      <p className="text-2xl font-bold text-white">{district.count}</p>
                      <p className="text-xs text-white opacity-80">{district.percentage.toFixed(1)}%</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Enhanced Sidebar */}
          <div className="col-span-1 space-y-4">
            {selectedDistrictData ? (
              <>
                <div className={`bg-gray-800 border-2 ${getRiskBorderColor(selectedDistrictData.riskLevel)} p-6 rounded-lg`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{selectedDistrictData.district}</h3>
                      <p className="text-sm text-gray-400">Detailed Analysis</p>
                    </div>
                    <button
                      onClick={() => setSelectedDistrict(null)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className={`${getRiskColor(selectedDistrictData.riskLevel)} bg-opacity-20 border-2 ${getRiskBorderColor(selectedDistrictData.riskLevel)} p-4 rounded-lg mb-4`}>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Risk Assessment</p>
                    <p className="text-2xl font-bold text-white uppercase">{selectedDistrictData.riskLevel}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-gray-900 p-3 rounded-lg">
                      <p className="text-xs text-gray-400 mb-1">Total Cases</p>
                      <p className="text-2xl font-bold text-white">{selectedDistrictData.count}</p>
                    </div>

                    <div className="bg-gray-900 p-3 rounded-lg">
                      <p className="text-xs text-gray-400 mb-2">Share of Total</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-700 h-3 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${getRiskColor(selectedDistrictData.riskLevel)} transition-all duration-500`}
                            style={{ width: `${selectedDistrictData.percentage}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold text-white">{selectedDistrictData.percentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800 border-2 border-gray-700 p-6 rounded-lg max-h-[500px] overflow-y-auto">
                  <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wide flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Cases ({selectedDistrictData.cases.length})
                  </h4>

                  <div className="space-y-3">
                    {selectedDistrictData.cases.map((complaint) => (
                      <Link
                        key={complaint.id}
                        href={`/complaint/${complaint.id}`}
                        className="block bg-gray-900 border-2 border-gray-700 p-4 hover:border-blue-500 hover:bg-gray-850 transition-all rounded-lg"
                      >
                        <p className="text-xs text-gray-500 mb-1 font-mono">{complaint.id}</p>
                        <p className="text-sm font-semibold text-white mb-2 line-clamp-2">{complaint.title}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">
                            {new Date(complaint.createdAt).toLocaleDateString()}
                          </span>
                          <span className="text-xs text-blue-400 font-semibold flex items-center gap-1">
                            View
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-gray-800 border-2 border-gray-700 p-12 text-center rounded-lg">
                <svg className="w-20 h-20 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 013.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-gray-400 text-sm mb-2 font-semibold">Select a District</p>
                <p className="text-gray-500 text-xs">Click on any district to view detailed fraud intelligence</p>
              </div>
            )}

            {/* Top Districts Ranking */}
            <div className="bg-gray-800 border-2 border-gray-700 p-6 rounded-lg">
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wide flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Top Districts
              </h4>
              <div className="space-y-2">
                {filteredDistricts.slice(0, 5).map((district, index) => (
                  <button
                    key={district.district}
                    onClick={() => setSelectedDistrict(district.district)}
                    className={`w-full flex items-center justify-between p-3 bg-gray-900 hover:bg-gray-700 transition-all rounded-lg ${
                      selectedDistrict === district.district ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-gray-500 w-6">#{index + 1}</span>
                      <div className="text-left">
                        <p className="text-sm font-semibold text-white">{district.district}</p>
                        <p className="text-xs text-gray-400">{district.count} cases • {district.percentage.toFixed(1)}%</p>
                      </div>
                    </div>
                    <div className={`w-4 h-4 ${getRiskColor(district.riskLevel)} rounded-full ${district.riskLevel === 'critical' ? 'animate-pulse' : ''}`}></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Status */}
            <div className="bg-gray-800 border-2 border-gray-700 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {autoRefresh ? (
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  ) : (
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                  )}
                  <span className="text-sm font-semibold text-white">
                    {autoRefresh ? 'Live Monitoring' : 'Monitoring Paused'}
                  </span>
                </div>
                <span className="text-xs text-gray-500">30s interval</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </DashboardLayout>
  );
}
