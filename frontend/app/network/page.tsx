'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import NetworkGraph from '@/components/NetworkGraph';
import DashboardLayout from '@/components/DashboardLayout';

interface SelectedNode {
  id: string;
  label: string;
  district: string;
}

interface NetworkStats {
  totalCases: number;
  connectedCases: number;
  fraudNetworks: number;
}

export default function NetworkPage() {
  const router = useRouter();
  const [selectedNode, setSelectedNode] = useState<SelectedNode | null>(null);
  const [graphKey, setGraphKey] = useState(0);
  const [showHelp, setShowHelp] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stats, setStats] = useState<NetworkStats>({
    totalCases: 0,
    connectedCases: 0,
    fraudNetworks: 0,
  });

  const handleNodeClick = (node: any) => {
    setSelectedNode(node as SelectedNode);
    router.push(`/complaint/${node.id}`);
  };

  const handleRefresh = () => {
    setGraphKey(prev => prev + 1);
    setSelectedNode(null);
  };

  const handleViewComplaint = () => {
    if (selectedNode) {
      router.push(`/complaint/${selectedNode.id}`);
    }
  };

  return (
    <>
      {isFullscreen ? (
        // Fullscreen Mode
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          {/* Fullscreen Header */}
          <div className="flex items-center justify-between px-6 py-3 bg-slate-900 text-white border-b border-slate-700">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-bold">Network Graph - Fullscreen</h1>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-slate-300">
                  Total <strong className="text-white ml-1">{stats.totalCases}</strong>
                </span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-300">
                  Connected <strong className="text-orange-400 ml-1">{stats.connectedCases}</strong>
                </span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-300">
                  Networks <strong className="text-red-400 ml-1">{stats.fraudNetworks}+</strong>
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsFullscreen(false)}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 transition-colors flex items-center gap-2 text-sm"
              title="Exit Fullscreen"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Exit Fullscreen
            </button>
          </div>

          {/* Fullscreen Graph */}
          <div className="flex-1 p-4 overflow-hidden">
            <NetworkGraph
              key={graphKey}
              width={typeof window !== 'undefined' ? window.innerWidth - 32 : 1600}
              height={typeof window !== 'undefined' ? window.innerHeight - 100 : 800}
              onNodeClick={handleNodeClick}
              onDataLoaded={setStats}
            />
          </div>
        </div>
      ) : (
        // Normal Mode
        <DashboardLayout>
          <div className="max-w-full">
        {/* Page Header */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Network Graph</h1>
            <p className="text-slate-600 text-sm mt-1">Visual network analysis of fraud connections</p>
          </div>
          <button
            onClick={() => setShowHelp(!showHelp)}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {showHelp ? 'Hide Guide' : 'Show Guide'}
          </button>
        </div>

        {/* Collapsible Help Section */}
        {showHelp && (
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* How to Use */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900">How to Use This Graph</h3>
              </div>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Click on any circle</p>
                    <p className="text-xs text-slate-600">Opens full case details</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Look at connections</p>
                    <p className="text-xs text-slate-600">Lines show related fraud cases</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Check the number badge</p>
                    <p className="text-xs text-slate-600">Shows how many cases are connected</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Priority */}
            <div className="bg-white border-2 border-slate-200 p-5">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Case Priority</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-red-600 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">High Priority (Red)</p>
                    <p className="text-xs text-slate-600">5+ connected cases - Fraud ring</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-orange-400 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Medium Priority (Orange)</p>
                    <p className="text-xs text-slate-600">2-4 connected cases</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-500 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Low Priority (Blue)</p>
                    <p className="text-xs text-slate-600">Single or unlinked case</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Network Summary */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-slate-700 p-5 text-white">
              <h3 className="text-lg font-bold mb-4">Network Summary</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-400 mb-1">Total Cases</p>
                  <p className="text-4xl font-bold">{stats.totalCases}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Connected Cases</p>
                  <p className="text-4xl font-bold text-orange-400">{stats.connectedCases}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Fraud Networks</p>
                  <p className="text-4xl font-bold text-red-400">{stats.fraudNetworks}+</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Intelligence Graph Card */}
        <div className="bg-white border-2 border-slate-300 mb-6">
          {/* Compact toolbar navbar */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 border-b border-slate-200 bg-slate-50">
            {/* Stats */}
            <div className="flex items-center gap-3 text-xs">
              <span className="text-slate-500">
                Total <strong className="text-slate-900 ml-1">{stats.totalCases}</strong>
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500">
                Connected <strong className="text-orange-500 ml-1">{stats.connectedCases}</strong>
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500">
                Networks <strong className="text-red-500 ml-1">{stats.fraudNetworks}+</strong>
              </span>
            </div>

            <div className="hidden sm:block w-px h-4 bg-slate-300" />

            {/* Priority legend */}
            <div className="flex items-center gap-3 text-xs">
              <span className="text-slate-500 font-medium">Priority:</span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-red-500 inline-block" />
                <span className="text-slate-600">High 5+</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-orange-400 inline-block" />
                <span className="text-slate-600">Med 3-4</span>
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-blue-500 inline-block" />
                <span className="text-slate-600">Low 1-2</span>
              </span>
            </div>

            {/* Action buttons — pushed to right */}
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={() => setIsFullscreen(true)}
                className="px-2.5 py-1 bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1.5 text-xs"
                title="Fullscreen Mode"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                Fullscreen
              </button>
              <button
                onClick={handleRefresh}
                className="px-2.5 py-1 bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
            </div>
          </div>

          <div className="p-4">
            <NetworkGraph
              key={graphKey}
              width={typeof window !== 'undefined' ? Math.min(window.innerWidth - 320, 1600) : 1000}
              height={700}
              onNodeClick={handleNodeClick}
              onDataLoaded={setStats}
            />
          </div>
        </div>

        {/* Selected Case Details */}
        {selectedNode && (
          <div className="mt-6 bg-white border-2 border-blue-500 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Selected Case</h3>
                  <p className="text-sm text-slate-600">Click "View Full Details" to see complete information</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Case ID</p>
                <p className="text-sm font-mono bg-slate-100 px-3 py-2 border border-slate-300">
                  {selectedNode.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Case Title</p>
                <p className="text-base font-semibold text-slate-900">{selectedNode.label}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500 uppercase font-semibold mb-2">District</p>
                <span className="inline-flex items-center gap-2 text-base font-medium text-slate-900">
                  <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {selectedNode.district}
                </span>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <button
                onClick={handleViewComplaint}
                className="flex-1 px-6 py-3 bg-blue-600 text-white hover:bg-blue-700 transition-colors text-base font-semibold flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Full Details
              </button>
              <button
                onClick={() => setSelectedNode(null)}
                className="px-6 py-3 bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors text-base font-semibold"
              >
                Clear Selection
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
      )}
    </>
  );
}
