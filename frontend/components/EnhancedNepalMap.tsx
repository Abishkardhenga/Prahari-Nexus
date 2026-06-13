'use client';

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface DistrictData {
  district: string;
  count: number;
  percentage: number;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  trend?: 'up' | 'down' | 'stable';
}

interface EnhancedNepalMapProps {
  districtData: DistrictData[];
  onDistrictClick: (district: string) => void;
  selectedDistrict: string | null;
  showLabels?: boolean;
  showProvinces?: boolean;
}

export default function EnhancedNepalMap({
  districtData,
  onDistrictClick,
  selectedDistrict,
  showLabels = true,
  showProvinces = true
}: EnhancedNepalMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const geoJsonLayerRef = useRef<L.GeoJSON | null>(null);
  const labelsLayerRef = useRef<L.LayerGroup | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current, {
      center: [28.3949, 84.1240],
      zoom: 7,
      minZoom: 6,
      maxZoom: 10,
      zoomControl: true,
      attributionControl: false,
      fadeAnimation: true,
      zoomAnimation: true,
      markerZoomAnimation: true,
    });

    // Add tile layer with satellite option
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    // Add zoom control to bottom-right
    map.zoomControl.setPosition('bottomright');

    // Create labels layer
    const labelsLayer = L.layerGroup().addTo(map);
    labelsLayerRef.current = labelsLayer;

    mapInstanceRef.current = map;
    setMapLoaded(true);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !mapLoaded) return;

    const updateMap = async () => {
      try {
        const response = await fetch('/nepal-districts-enhanced.json');
        const geoData = await response.json();

        // Remove old layers
        if (geoJsonLayerRef.current) {
          mapInstanceRef.current?.removeLayer(geoJsonLayerRef.current);
        }
        if (labelsLayerRef.current) {
          labelsLayerRef.current.clearLayers();
        }

        // Create district data lookup
        const dataLookup = new Map(
          districtData.map(d => [d.district.toLowerCase(), d])
        );

        // Province colors
        const provinceColors: Record<string, string> = {
          'Bagmati': '#E0E7FF',
          'Gandaki': '#DBEAFE',
          'Lumbini': '#FEF3C7',
          'Koshi': '#DCFCE7',
        };

        // Style function with animations
        const style = (feature: any) => {
          const districtName = feature.properties.name;
          const data = dataLookup.get(districtName.toLowerCase());
          const province = feature.properties.province;

          let fillColor = provinceColors[province] || '#F3F4F6';
          let fillOpacity = 0.3;
          let strokeWeight = 2;

          if (data) {
            switch (data.riskLevel) {
              case 'critical':
                fillColor = '#DC2626';
                fillOpacity = 0.85;
                break;
              case 'high':
                fillColor = '#F97316';
                fillOpacity = 0.75;
                break;
              case 'medium':
                fillColor = '#EAB308';
                fillOpacity = 0.65;
                break;
              case 'low':
                fillColor = '#22C55E';
                fillOpacity = 0.55;
                break;
            }
          }

          const isSelected = selectedDistrict?.toLowerCase() === districtName.toLowerCase();

          return {
            fillColor,
            fillOpacity,
            color: isSelected ? '#3B82F6' : '#FFFFFF',
            weight: isSelected ? 5 : strokeWeight,
            opacity: 1,
            dashArray: isSelected ? '10, 5' : '',
            className: data?.riskLevel === 'critical' ? 'pulse-district' : '',
          };
        };

        // Create GeoJSON layer
        const geoJsonLayer = L.geoJSON(geoData, {
          style,
          onEachFeature: (feature, layer) => {
            const districtName = feature.properties.name;
            const data = dataLookup.get(districtName.toLowerCase());
            const properties = feature.properties;

            // Add label if enabled
            if (showLabels && data) {
              const bounds = (layer as L.Polygon).getBounds();
              const center = bounds.getCenter();

              const labelIcon = L.divIcon({
                className: 'district-label',
                html: `
                  <div class="label-content ${data.riskLevel === 'critical' ? 'critical-label' : ''}">
                    <div class="label-count">${data.count}</div>
                    <div class="label-name">${districtName}</div>
                  </div>
                `,
                iconSize: [80, 40],
                iconAnchor: [40, 20],
              });

              const marker = L.marker(center, { icon: labelIcon });
              labelsLayerRef.current?.addLayer(marker);
            }

            // Enhanced hover effect
            layer.on({
              mouseover: (e) => {
                const target = e.target;
                if (selectedDistrict?.toLowerCase() !== districtName.toLowerCase()) {
                  target.setStyle({
                    weight: 4,
                    color: '#60A5FA',
                    fillOpacity: (target.options.fillOpacity || 0.5) + 0.15,
                  });
                }
                target.bringToFront();
              },
              mouseout: (e) => {
                if (selectedDistrict?.toLowerCase() !== districtName.toLowerCase()) {
                  geoJsonLayer.resetStyle(e.target);
                }
              },
              click: () => {
                onDistrictClick(districtName);
              },
            });

            // Enhanced tooltip with more information
            const tooltipContent = data
              ? `
                <div class="enhanced-tooltip">
                  <div class="tooltip-header ${data.riskLevel}">
                    <strong>${districtName}</strong>
                  </div>
                  <div class="tooltip-body">
                    <div class="tooltip-row">
                      <span class="tooltip-label">Province:</span>
                      <span class="tooltip-value">${properties.province}</span>
                    </div>
                    <div class="tooltip-row">
                      <span class="tooltip-label">Cases:</span>
                      <span class="tooltip-value ${data.riskLevel}">${data.count}</span>
                    </div>
                    <div class="tooltip-row">
                      <span class="tooltip-label">Risk Level:</span>
                      <span class="tooltip-value ${data.riskLevel}">${data.riskLevel.toUpperCase()}</span>
                    </div>
                    <div class="tooltip-row">
                      <span class="tooltip-label">% of Total:</span>
                      <span class="tooltip-value">${data.percentage.toFixed(1)}%</span>
                    </div>
                    ${data.trend ? `
                      <div class="tooltip-row">
                        <span class="tooltip-label">Trend:</span>
                        <span class="tooltip-value trend-${data.trend}">
                          ${data.trend === 'up' ? '↗' : data.trend === 'down' ? '↘' : '→'}
                        </span>
                      </div>
                    ` : ''}
                  </div>
                  <div class="tooltip-footer">
                    Click for details
                  </div>
                </div>
              `
              : `
                <div class="enhanced-tooltip">
                  <div class="tooltip-header no-data">
                    <strong>${districtName}</strong>
                  </div>
                  <div class="tooltip-body">
                    <div class="tooltip-row">
                      <span class="tooltip-label">Province:</span>
                      <span class="tooltip-value">${properties.province}</span>
                    </div>
                    <div class="tooltip-row">
                      <span class="tooltip-label">Capital:</span>
                      <span class="tooltip-value">${properties.capital}</span>
                    </div>
                    <div class="tooltip-row">
                      <span class="tooltip-label">Area:</span>
                      <span class="tooltip-value">${properties.area} km²</span>
                    </div>
                    <div class="no-cases">No cases reported</div>
                  </div>
                </div>
              `;

            layer.bindTooltip(tooltipContent, {
              permanent: false,
              direction: 'top',
              offset: [0, -10],
              opacity: 0.95,
              className: 'custom-tooltip',
            });
          },
        });

        geoJsonLayer.addTo(mapInstanceRef.current!);
        geoJsonLayerRef.current = geoJsonLayer;

        // Add province boundaries if enabled
        if (showProvinces) {
          // Group districts by province and draw boundaries
          const provinces = new Map<string, any[]>();
          geoData.features.forEach((feature: any) => {
            const province = feature.properties.province;
            if (!provinces.has(province)) {
              provinces.set(province, []);
            }
            provinces.get(province)!.push(feature);
          });
        }

      } catch (error) {
        console.error('Error loading map data:', error);
      }
    };

    updateMap();
  }, [districtData, selectedDistrict, onDistrictClick, showLabels, showProvinces, mapLoaded]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full rounded-lg" style={{ minHeight: '700px' }} />

      {/* Enhanced Legend */}
      <div className="absolute bottom-6 left-6 bg-white bg-opacity-98 p-5 rounded-lg shadow-2xl z-[1000] border-2 border-gray-400">
        <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 013.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          Fraud Intensity
        </h3>
        <div className="space-y-2.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-5 bg-red-600 border-2 border-red-700 rounded shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
            </div>
            <div>
              <span className="text-xs text-gray-900 font-bold">Critical</span>
              <span className="text-xs text-gray-600 block">5+ cases</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-5 bg-orange-500 border-2 border-orange-600 rounded shadow-sm"></div>
            <div>
              <span className="text-xs text-gray-900 font-bold">High Risk</span>
              <span className="text-xs text-gray-600 block">3-4 cases</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-5 bg-yellow-500 border-2 border-yellow-600 rounded shadow-sm"></div>
            <div>
              <span className="text-xs text-gray-900 font-bold">Medium</span>
              <span className="text-xs text-gray-600 block">2 cases</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-5 bg-green-500 border-2 border-green-600 rounded shadow-sm"></div>
            <div>
              <span className="text-xs text-gray-900 font-bold">Low</span>
              <span className="text-xs text-gray-600 block">1 case</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-5 bg-gray-300 border-2 border-gray-400 rounded shadow-sm"></div>
            <div>
              <span className="text-xs text-gray-900 font-bold">No Data</span>
              <span className="text-xs text-gray-600 block">0 cases</span>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t-2 border-gray-300">
          <div className="space-y-1.5 text-xs text-gray-700">
            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
              <span><strong>Click</strong> district for full details</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span><strong>Hover</strong> for quick information</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-3 h-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
              <span><strong>Zoom</strong> with scroll or controls</span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Controls - Top Right */}
      <div className="absolute top-6 right-6 flex flex-col gap-2 z-[1000]">
        <button
          onClick={() => {
            mapInstanceRef.current?.setView([28.3949, 84.1240], 7);
          }}
          className="bg-white px-4 py-2 rounded-lg shadow-lg border-2 border-gray-300 hover:bg-gray-50 transition-colors"
          title="Reset View"
        >
          <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>
      </div>

      {/* Province Labels */}
      {showProvinces && (
        <div className="absolute top-6 left-6 bg-white bg-opacity-95 px-4 py-2 rounded-lg shadow-lg border border-gray-300 z-[999]">
          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-purple-400"></div>
              <span className="font-semibold text-gray-700">Bagmati</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-blue-400"></div>
              <span className="font-semibold text-gray-700">Gandaki</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <span className="font-semibold text-gray-700">Lumbini</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="font-semibold text-gray-700">Koshi</span>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .custom-tooltip {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }

        .enhanced-tooltip {
          background: white;
          border: 2px solid #374151;
          border-radius: 8px;
          box-shadow: 0 10px 25px -5px rgb(0 0 0 / 0.3);
          overflow: hidden;
          min-width: 200px;
        }

        .tooltip-header {
          padding: 8px 12px;
          background: linear-gradient(135deg, #1E3A5F 0%, #2D5A8F 100%);
          color: white;
          font-size: 14px;
          border-bottom: 2px solid #374151;
        }

        .tooltip-header.critical {
          background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%);
        }

        .tooltip-header.high {
          background: linear-gradient(135deg, #F97316 0%, #EA580C 100%);
        }

        .tooltip-header.medium {
          background: linear-gradient(135deg, #EAB308 0%, #CA8A04 100%);
        }

        .tooltip-header.low {
          background: linear-gradient(135deg, #22C55E 0%, #16A34A 100%);
        }

        .tooltip-header.no-data {
          background: linear-gradient(135deg, #6B7280 0%, #4B5563 100%);
        }

        .tooltip-body {
          padding: 10px 12px;
        }

        .tooltip-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 4px 0;
          font-size: 12px;
          border-bottom: 1px solid #E5E7EB;
        }

        .tooltip-row:last-child {
          border-bottom: none;
        }

        .tooltip-label {
          color: #6B7280;
          font-weight: 600;
        }

        .tooltip-value {
          color: #1F2937;
          font-weight: 700;
        }

        .tooltip-value.critical {
          color: #DC2626;
        }

        .tooltip-value.high {
          color: #F97316;
        }

        .tooltip-value.medium {
          color: #EAB308;
        }

        .tooltip-value.low {
          color: #22C55E;
        }

        .tooltip-value.trend-up {
          color: #DC2626;
          font-size: 16px;
        }

        .tooltip-value.trend-down {
          color: #22C55E;
          font-size: 16px;
        }

        .tooltip-value.trend-stable {
          color: #6B7280;
          font-size: 16px;
        }

        .tooltip-footer {
          padding: 6px 12px;
          background: #F3F4F6;
          color: #6B7280;
          font-size: 11px;
          text-align: center;
          font-style: italic;
        }

        .no-cases {
          margin-top: 8px;
          padding: 8px;
          background: #FEF3C7;
          color: #92400E;
          font-size: 11px;
          font-weight: 600;
          text-align: center;
          border-radius: 4px;
        }

        .district-label {
          background: transparent !important;
          border: none !important;
        }

        .label-content {
          background: white;
          border: 2px solid #374151;
          border-radius: 6px;
          padding: 4px 8px;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
          text-align: center;
          pointer-events: none;
        }

        .label-content.critical-label {
          background: #FEE2E2;
          border-color: #DC2626;
          animation: pulse-border 2s infinite;
        }

        .label-count {
          font-size: 16px;
          font-weight: 800;
          color: #1F2937;
          line-height: 1.2;
        }

        .critical-label .label-count {
          color: #DC2626;
        }

        .label-name {
          font-size: 9px;
          font-weight: 600;
          color: #6B7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          line-height: 1;
        }

        @keyframes pulse-border {
          0%, 100% {
            border-color: #DC2626;
            box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.7);
          }
          50% {
            border-color: #F87171;
            box-shadow: 0 0 0 6px rgba(220, 38, 38, 0);
          }
        }

        .pulse-district {
          animation: pulse-fill 3s infinite;
        }

        @keyframes pulse-fill {
          0%, 100% {
            fill-opacity: 0.85;
          }
          50% {
            fill-opacity: 0.95;
          }
        }

        .leaflet-tooltip-top:before,
        .leaflet-tooltip-bottom:before,
        .leaflet-tooltip-left:before,
        .leaflet-tooltip-right:before {
          display: none;
        }
      `}</style>
    </div>
  );
}
