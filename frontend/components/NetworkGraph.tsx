'use client';

import { useEffect, useRef, useState } from 'react';
import { getApiUrl } from '@/lib/api';

interface Node {
  id: string;
  label: string;
  district: string;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
  connections?: number;
  visible?: boolean;
}

interface Link {
  source: string | Node;
  target: string | Node;
  label: string;
}

interface GraphData {
  nodes: Node[];
  links: Link[];
}

interface NetworkStats {
  totalCases: number;
  connectedCases: number;
  fraudNetworks: number;
}

interface NetworkGraphProps {
  width?: number;
  height?: number;
  onNodeClick?: (node: Node) => void;
  onDataLoaded?: (stats: NetworkStats) => void;
}

export default function NetworkGraph({ width = 1000, height = 700, onNodeClick, onDataLoaded }: NetworkGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [allData, setAllData] = useState<GraphData>({ nodes: [], links: [] });
  const [graphData, setGraphData] = useState<GraphData>({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedNode, setDraggedNode] = useState<Node | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'connections' | 'district' | 'name'>('connections');
  const [filterDistrict, setFilterDistrict] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const animationRef = useRef<number>();
  const simulationSteps = useRef(0);

  useEffect(() => {
    fetchGraphData();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (allData.nodes.length > 0) {
      applyFiltersAndSort();
    }
  }, [allData, sortBy, filterDistrict, filterPriority, searchTerm]);

  useEffect(() => {
    if (graphData.nodes.length > 0 && canvasRef.current) {
      initializeLayout();
      startAnimation();
    }
  }, [graphData]);

  const fetchGraphData = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`${getApiUrl()}/api/network`);

      if (!response.ok) throw new Error('Failed to fetch network data');

      const data = await response.json();

      // Calculate unique connections per node (count unique related cases, not links)
      const connectionCount: Record<string, Set<string>> = {};
      data.links.forEach((link: Link) => {
        const sourceId = typeof link.source === 'string' ? link.source : link.source.id;
        const targetId = typeof link.target === 'string' ? link.target : link.target.id;

        if (!connectionCount[sourceId]) connectionCount[sourceId] = new Set();
        if (!connectionCount[targetId]) connectionCount[targetId] = new Set();

        connectionCount[sourceId].add(targetId);
        connectionCount[targetId].add(sourceId);
      });

      data.nodes.forEach((node: Node) => {
        node.connections = connectionCount[node.id]?.size || 0;
        node.visible = true;
      });

      setAllData(data);

      const connectedCases = data.nodes.filter((n: Node) => (n.connections || 0) > 0).length;
      const fraudNetworks = data.nodes.filter((n: Node) => (n.connections || 0) >= 5).length;
      onDataLoaded?.({
        totalCases: data.nodes.length,
        connectedCases,
        fraudNetworks,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load network graph');
      console.error('Network fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersAndSort = () => {
    let filtered = [...allData.nodes];

    // Apply district filter
    if (filterDistrict !== 'all') {
      filtered = filtered.filter(n => n.district === filterDistrict);
    }

    // Apply priority filter
    if (filterPriority !== 'all') {
      filtered = filtered.filter(n => {
        const connections = n.connections || 0;
        if (filterPriority === 'high') return connections >= 5;
        if (filterPriority === 'medium') return connections >= 3 && connections < 5;
        if (filterPriority === 'low') return connections < 3;
        return true;
      });
    }

    // Apply search
    if (searchTerm) {
      filtered = filtered.filter(n =>
        n.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'connections') {
      filtered.sort((a, b) => (b.connections || 0) - (a.connections || 0));
    } else if (sortBy === 'district') {
      filtered.sort((a, b) => a.district.localeCompare(b.district));
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.label.localeCompare(b.label));
    }

    // Filter links to only include visible nodes
    const visibleIds = new Set(filtered.map(n => n.id));
    const filteredLinks = allData.links.filter(link => {
      const sourceId = typeof link.source === 'string' ? link.source : link.source.id;
      const targetId = typeof link.target === 'string' ? link.target : link.target.id;
      return visibleIds.has(sourceId) && visibleIds.has(targetId);
    });

    // Recalculate connections based on filtered links only
    const filteredConnectionCount: Record<string, Set<string>> = {};
    filteredLinks.forEach(link => {
      const sourceId = typeof link.source === 'string' ? link.source : link.source.id;
      const targetId = typeof link.target === 'string' ? link.target : link.target.id;

      if (!filteredConnectionCount[sourceId]) filteredConnectionCount[sourceId] = new Set();
      if (!filteredConnectionCount[targetId]) filteredConnectionCount[targetId] = new Set();

      filteredConnectionCount[sourceId].add(targetId);
      filteredConnectionCount[targetId].add(sourceId);
    });

    // Update connection counts for filtered view
    filtered.forEach(node => {
      node.connections = filteredConnectionCount[node.id]?.size || 0;
    });

    setGraphData({ nodes: filtered, links: filteredLinks });
  };

  const initializeLayout = () => {
    const { nodes } = graphData;

    // Calculate grid dimensions
    const nodeCount = nodes.length;
    const cols = Math.ceil(Math.sqrt(nodeCount * 1.5));
    const rows = Math.ceil(nodeCount / cols);

    // Calculate cell size with generous spacing
    const padding = 100;
    const cellWidth = (width - padding * 2) / cols;
    const cellHeight = (height - padding * 2) / rows;

    // Ensure minimum spacing
    const minCellSize = 140;
    const actualCellWidth = Math.max(cellWidth, minCellSize);
    const actualCellHeight = Math.max(cellHeight, minCellSize);

    // Position nodes in grid with anti-overlap guarantee
    nodes.forEach((node, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);

      // Center of cell with small random offset for visual variety
      const jitterX = (Math.random() - 0.5) * 20;
      const jitterY = (Math.random() - 0.5) * 20;

      node.x = padding + col * actualCellWidth + actualCellWidth / 2 + jitterX;
      node.y = padding + row * actualCellHeight + actualCellHeight / 2 + jitterY;
      node.vx = 0;
      node.vy = 0;
    });

    simulationSteps.current = 0;
  };

  const applyForces = () => {
    if (simulationSteps.current++ > 200) return;

    const { nodes, links } = graphData;

    // Damping
    nodes.forEach(node => {
      node.vx = (node.vx || 0) * 0.85;
      node.vy = (node.vy || 0) * 0.85;
    });

    // Strong repulsion to prevent overlap
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const node1 = nodes[i];
        const node2 = nodes[j];

        if (!node1.x || !node1.y || !node2.x || !node2.y) continue;

        const dx = node2.x - node1.x;
        const dy = node2.y - node1.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;

        const minDistance = 120; // Increased minimum distance
        if (distance < minDistance) {
          const force = (minDistance - distance) / distance * 1.0;
          const fx = (dx / distance) * force;
          const fy = (dy / distance) * force;

          node1.vx = (node1.vx || 0) - fx;
          node1.vy = (node1.vy || 0) - fy;
          node2.vx = (node2.vx || 0) + fx;
          node2.vy = (node2.vy || 0) + fy;
        }
      }
    }

    // Gentle link attraction
    links.forEach(link => {
      const source = typeof link.source === 'string'
        ? nodes.find(n => n.id === link.source)
        : link.source;
      const target = typeof link.target === 'string'
        ? nodes.find(n => n.id === link.target)
        : link.target;

      if (source && target && source.x && source.y && target.x && target.y) {
        const dx = target.x - source.x;
        const dy = target.y - source.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;

        const optimalDistance = 150;
        const force = (distance - optimalDistance) * 0.008;

        const fx = (dx / distance) * force;
        const fy = (dy / distance) * force;

        source.vx = (source.vx || 0) + fx;
        source.vy = (source.vy || 0) + fy;
        target.vx = (target.vx || 0) - fx;
        target.vy = (target.vy || 0) - fy;
      }
    });

    // Update positions
    nodes.forEach(node => {
      if (node.fx === undefined && node !== draggedNode) {
        node.x = (node.x || 0) + (node.vx || 0);
        node.y = (node.y || 0) + (node.vy || 0);

        const radius = getNodeRadius(node);
        node.x = Math.max(radius + 30, Math.min(width - radius - 30, node.x));
        node.y = Math.max(radius + 30, Math.min(height - radius - 30, node.y));
      }
    });
  };

  const getNodeRadius = (node: Node) => {
    const connections = node.connections || 0;
    // Larger sizes for easier visibility and clicking
    if (connections >= 5) return 45;
    if (connections >= 3) return 35;
    return 28;
  };

  const getNodeColor = (node: Node) => {
    const connections = node.connections || 0;
    if (connections >= 5) return '#DC2626';
    if (connections >= 3) return '#F59E0B';
    return '#3B82F6';
  };

  const drawGraph = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    // Background
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, width, height);

    const { nodes, links } = graphData;

    // Draw links
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;

    links.forEach(link => {
      const source = typeof link.source === 'string'
        ? nodes.find(n => n.id === link.source)
        : link.source;
      const target = typeof link.target === 'string'
        ? nodes.find(n => n.id === link.target)
        : link.target;

      if (source && target && source.x && source.y && target.x && target.y) {
        ctx.beginPath();
        ctx.moveTo(source.x, source.y);
        ctx.lineTo(target.x, target.y);
        ctx.stroke();

        // Animated particle
        const dx = target.x - source.x;
        const dy = target.y - source.y;
        const progress = ((Date.now() / 15) % 100) / 100;
        const particleX = source.x + dx * progress;
        const particleY = source.y + dy * progress;

        ctx.fillStyle = '#60A5FA';
        ctx.beginPath();
        ctx.arc(particleX, particleY, 3, 0, 2 * Math.PI);
        ctx.fill();
      }
    });

    // Draw nodes
    nodes.forEach(node => {
      if (!node.x || !node.y) return;

      const radius = getNodeRadius(node);
      const color = getNodeColor(node);
      const isHovered = hoveredNode?.id === node.id;
      const isSelected = selectedNode?.id === node.id;

      // Glow
      if (isSelected || isHovered) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 20;
      }

      // Selection ring
      if (isSelected) {
        ctx.strokeStyle = '#1E40AF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius + 6, 0, 2 * Math.PI);
        ctx.stroke();
      }

      // Node circle
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fill();

      // White border
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.shadowBlur = 0;

      // Connection badge
      if ((node.connections || 0) > 0) {
        const badgeX = node.x + radius - 10;
        const badgeY = node.y - radius + 10;

        ctx.fillStyle = '#1F2937';
        ctx.beginPath();
        ctx.arc(badgeX, badgeY, 13, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(node.connections), badgeX, badgeY);
      }

      // Label
      ctx.font = 'bold 13px sans-serif';
      ctx.fillStyle = '#1F2937';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      const shortLabel = node.label.length > 16
        ? node.label.substring(0, 16) + '...'
        : node.label;

      const metrics = ctx.measureText(shortLabel);
      const padding = 5;
      const labelWidth = metrics.width + padding * 2;
      const labelHeight = 18;
      const labelX = node.x - labelWidth / 2;
      const labelY = node.y + radius + 10;

      // Label background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
      ctx.shadowBlur = 4;
      ctx.fillRect(labelX, labelY, labelWidth, labelHeight);
      ctx.shadowBlur = 0;

      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.strokeRect(labelX, labelY, labelWidth, labelHeight);

      // Label text
      ctx.fillStyle = '#1F2937';
      ctx.fillText(shortLabel, node.x, labelY + 9);

      // Hover tooltip
      if (isHovered) {
        const fullLabel = node.label;
        ctx.font = 'bold 13px sans-serif';
        const fullMetrics = ctx.measureText(fullLabel);
        const fullPadding = 10;
        const fullWidth = fullMetrics.width + fullPadding * 2;
        const fullHeight = 28;
        const fullX = node.x - fullWidth / 2;
        const fullY = node.y - radius - fullHeight - 12;

        ctx.fillStyle = '#1F2937';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
        ctx.shadowBlur = 15;
        ctx.fillRect(fullX, fullY, fullWidth, fullHeight);
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#FFFFFF';
        ctx.textBaseline = 'middle';
        ctx.fillText(fullLabel, node.x, fullY + fullHeight / 2);

        ctx.font = '11px sans-serif';
        ctx.fillStyle = '#94A3B8';
        ctx.fillText(node.district, node.x, fullY + fullHeight + 14);
      }
    });
  };

  const startAnimation = () => {
    const animate = () => {
      if (simulationSteps.current <= 200) {
        applyForces();
      }
      drawGraph();
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();
  };

  const getNodeAtPosition = (x: number, y: number): Node | null => {
    const { nodes } = graphData;
    for (let i = nodes.length - 1; i >= 0; i--) {
      const node = nodes[i];
      if (node.x && node.y) {
        const radius = getNodeRadius(node);
        const dx = x - node.x;
        const dy = y - node.y;
        if (dx * dx + dy * dy <= radius * radius) {
          return node;
        }
      }
    }
    return null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const node = getNodeAtPosition(x, y);

    if (node) {
      setIsDragging(true);
      setDraggedNode(node);
      node.fx = x;
      node.fy = y;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (isDragging && draggedNode) {
      draggedNode.x = x;
      draggedNode.y = y;
      draggedNode.fx = x;
      draggedNode.fy = y;
    } else {
      const node = getNodeAtPosition(x, y);
      setHoveredNode(node);
      if (canvasRef.current) {
        canvasRef.current.style.cursor = node ? 'pointer' : 'default';
      }
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // If we weren't dragging (just clicked), navigate to complaint detail
    if (!isDragging && draggedNode === null) {
      const node = getNodeAtPosition(x, y);
      if (node && onNodeClick) {
        onNodeClick(node);
      }
    }

    // Reset drag state
    if (draggedNode) {
      draggedNode.fx = null;
      draggedNode.fy = null;
    }
    setIsDragging(false);
    setDraggedNode(null);
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const node = getNodeAtPosition(x, y);

    if (node) {
      setSelectedNode(node);
      if (onNodeClick) {
        onNodeClick(node);
      }
    } else {
      setSelectedNode(null);
    }
  };

  const resetFilters = () => {
    setSortBy('connections');
    setFilterDistrict('all');
    setFilterPriority('all');
    setSearchTerm('');
  };

  const districts = [...new Set(allData.nodes.map(n => n.district))].sort();

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-red-50 border border-red-200">
        <div className="text-center p-8">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-red-700 font-semibold mb-2 text-lg">Failed to Load Network</p>
          <p className="text-red-600 text-sm mb-4">{error}</p>
          <button onClick={fetchGraphData} className="px-6 py-2 bg-red-600 text-white hover:bg-red-700">
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-50 border border-slate-200">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-700 font-medium">Loading network graph...</p>
        </div>
      </div>
    );
  }

  if (allData.nodes.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-50 border border-slate-200">
        <div className="text-center p-8">
          <svg className="w-20 h-20 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No Network Data</h3>
          <p className="text-slate-600">Submit complaints with shared entities to see connections</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-white border border-slate-200">
      {/* Filter Panel */}
      <div className="absolute top-4 left-4 z-10">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="bg-white border border-slate-300 shadow-md px-4 py-2 hover:bg-slate-50 flex items-center gap-2 font-medium text-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Sort & Filter ({graphData.nodes.length} cases)
        </button>

        {showFilters && (
          <div className="mt-2 bg-white border border-slate-300 shadow-lg p-4 w-80">
            {/* Search */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-700 mb-1">Search Cases</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or ID..."
                className="w-full px-3 py-2 border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Sort */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-700 mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="connections">Connections (High to Low)</option>
                <option value="district">District (A-Z)</option>
                <option value="name">Case Name (A-Z)</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-700 mb-1">Priority Level</label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Priorities</option>
                <option value="high">High (5+ connections)</option>
                <option value="medium">Medium (3-4 connections)</option>
                <option value="low">Low (1-2 connections)</option>
              </select>
            </div>

            {/* District Filter */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-700 mb-1">District</label>
              <select
                value={filterDistrict}
                onChange={(e) => setFilterDistrict(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Districts</option>
                {districts.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <button
              onClick={resetFilters}
              className="w-full px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 text-sm font-medium"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Info Bar */}
      <div className="absolute top-4 right-4 bg-white border border-slate-300 shadow-md px-4 py-2 z-10 flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-slate-700">{graphData.nodes.length} / {allData.nodes.length} Cases</span>
        </div>
        <button onClick={fetchGraphData} className="hover:text-blue-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleClick}
      />
    </div>
  );
}
