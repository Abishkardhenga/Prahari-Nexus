'use client';

import { useState } from 'react';
import NetworkGraph from '@/components/NetworkGraph';

export default function NetworkDemo() {
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const handleNodeClick = (node: any) => {
    setSelectedNode(node);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Network Graph Demo
          </h1>
          <p className="text-gray-600">
            Interactive force-directed graph showing complaint connections
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Graph */}
          <div className="lg:col-span-3">
            <NetworkGraph
              width={typeof window !== 'undefined' ? Math.min(window.innerWidth - 100, 1000) : 1000}
              height={600}
              onNodeClick={handleNodeClick}
            />
          </div>

          {/* Selected Node Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {selectedNode ? 'Selected Complaint' : 'Graph Info'}
              </h3>

              {selectedNode ? (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">ID</p>
                    <p className="text-sm font-mono text-gray-900">{selectedNode.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Title</p>
                    <p className="text-sm text-gray-900">{selectedNode.label}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">District</p>
                    <p className="text-sm text-gray-900">{selectedNode.district}</p>
                  </div>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="w-full mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                  >
                    Clear Selection
                  </button>
                </div>
              ) : (
                <div className="space-y-3 text-sm text-gray-600">
                  <p>
                    <strong>Nodes:</strong> Each circle represents a complaint
                  </p>
                  <p>
                    <strong>Links:</strong> Lines connect complaints with shared entities
                  </p>
                  <p>
                    <strong>Colors:</strong> Different colors represent different districts
                  </p>
                  <p className="pt-3 border-t border-gray-200">
                    <strong>Interaction:</strong><br />
                    • Click nodes to view details<br />
                    • Drag to reposition<br />
                    • Scroll to zoom<br />
                    • Hover for labels
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Features</h2>
          <ul className="grid md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Force-directed graph layout for natural clustering</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Color-coded nodes by district</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Animated particle flow on links</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Interactive node selection and hover</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Auto-zoom to fit all nodes</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span>Real-time data from Neo4j backend</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
