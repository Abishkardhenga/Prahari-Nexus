'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import NetworkGraph from '@/components/NetworkGraph';

interface SelectedNode {
  id: string;
  label: string;
  district: string;
}

export default function NetworkPage() {
  const router = useRouter();
  const [selectedNode, setSelectedNode] = useState<SelectedNode | null>(null);
  const [graphKey, setGraphKey] = useState(0);

  const handleNodeClick = (node: any) => {
    setSelectedNode(node as SelectedNode);
  };

  const handleRefresh = () => {
    setGraphKey(prev => prev + 1);
    setSelectedNode(null);
  };

  const handleViewComplaint = () => {
    if (selectedNode) {
      // TODO: Navigate to complaint detail page or open modal
      router.push(`/dashboard`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Fraud Network</h1>
              <p className="text-gray-600 mt-1">Visualize connections between complaints</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleRefresh}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Graph Section */}
          <div className="xl:col-span-3">
            <NetworkGraph
              key={graphKey}
              width={typeof window !== 'undefined' ? Math.min(window.innerWidth - 500, 1200) : 1000}
              height={700}
              onNodeClick={handleNodeClick}
            />
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            {/* Selected Node Details */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {selectedNode ? 'Complaint Details' : 'Select a Node'}
              </h3>

              {selectedNode ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Complaint ID</p>
                    <p className="text-sm font-mono text-gray-900 bg-gray-50 px-2 py-1 rounded">
                      {selectedNode.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Title</p>
                    <p className="text-sm text-gray-900 font-medium">{selectedNode.label}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">District</p>
                    <span className="inline-flex items-center gap-1 text-sm text-gray-900">
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {selectedNode.district}
                    </span>
                  </div>

                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    <button
                      onClick={handleViewComplaint}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      View Full Details
                    </button>
                    <button
                      onClick={() => setSelectedNode(null)}
                      className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                    >
                      Clear Selection
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                  <p className="text-sm text-gray-600">
                    Click on a node in the graph to view complaint details
                  </p>
                </div>
              )}
            </div>

            {/* How to Use */}
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-sm font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                How to Use
              </h3>
              <ul className="space-y-2 text-xs text-blue-800">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span><strong>Click</strong> on nodes to view details</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span><strong>Drag</strong> nodes to reposition</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span><strong>Scroll</strong> to zoom in/out</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span><strong>Hover</strong> over links to see shared entities</span>
                </li>
              </ul>
            </div>

            {/* Legend */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Graph Legend</h3>
              <div className="space-y-2 text-xs text-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  <span>Complaint (colored by district)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-0.5 bg-gray-400"></div>
                  <span>Connection via shared entity</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                    <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                  </div>
                  <span>Animated flow particles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
