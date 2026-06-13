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
      router.push(`/complaint/${selectedNode.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Intelligence Graph</h1>
            <p className="text-slate-600 text-sm mt-1">Visual network analysis of fraud connections</p>
          </div>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Graph Section */}
          <div className="xl:col-span-3">
            <NetworkGraph
              key={graphKey}
              width={typeof window !== 'undefined' ? Math.min(window.innerWidth - 450, 1200) : 1000}
              height={700}
              onNodeClick={handleNodeClick}
            />
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            {/* Selected Node Details */}
            <div className="bg-white border border-slate-200 p-6">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">
                {selectedNode ? 'Case Details' : 'Select a Case'}
              </h3>

              {selectedNode ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Case ID</p>
                    <p className="text-sm font-mono text-slate-900 bg-slate-50 border border-slate-200 px-2 py-1">
                      {selectedNode.id}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 mb-1">Title</p>
                    <p className="text-sm text-slate-900 font-medium">{selectedNode.label}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 mb-1">District</p>
                    <span className="inline-flex items-center gap-1 text-sm text-slate-900">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {selectedNode.district}
                    </span>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-2">
                    <button
                      onClick={handleViewComplaint}
                      className="w-full px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 transition-colors text-sm font-medium"
                    >
                      View Full Details
                    </button>
                    <button
                      onClick={() => setSelectedNode(null)}
                      className="w-full px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors text-sm"
                    >
                      Clear Selection
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <svg className="w-12 h-12 text-slate-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                  <p className="text-sm text-slate-600">
                    Click on a case in the graph
                  </p>
                </div>
              )}
            </div>

            {/* Priority Cases */}
            <div className="bg-amber-50 border border-amber-200 p-6">
              <h3 className="text-sm font-semibold text-amber-900 mb-3 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                Detection Alert
              </h3>
              <p className="text-sm text-amber-800 mb-2">
                <strong>Red nodes</strong> indicate cases with 5+ connections.
              </p>
              <p className="text-xs text-amber-700">
                These are potential fraud rings requiring immediate investigation.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
