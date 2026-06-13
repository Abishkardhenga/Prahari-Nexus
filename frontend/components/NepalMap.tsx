'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface DistrictData {
  district: string;
  count: number;
  percentage: number;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
}

interface NepalMapProps {
  districtData: DistrictData[];
  onDistrictClick: (district: string) => void;
  selectedDistrict: string | null;
}

export default function NepalMap({ districtData, onDistrictClick, selectedDistrict }: NepalMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const geoJsonLayerRef = useRef<L.GeoJSON | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map only once
    if (!mapInstanceRef.current) {
      const map = L.map(mapRef.current, {
        center: [28.3949, 84.1240], // Center of Nepal
        zoom: 7,
        minZoom: 6,
        maxZoom: 10,
        zoomControl: true,
        attributionControl: false,
      });

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    // Load GeoJSON and update colors
    const updateMap = async () => {
      try {
        const response = await fetch('/nepal-districts.json');
        const geoData = await response.json();

        // Remove old layer if exists
        if (geoJsonLayerRef.current) {
          mapInstanceRef.current?.removeLayer(geoJsonLayerRef.current);
        }

        // Create district data lookup
        const dataLookup = new Map(
          districtData.map(d => [d.district.toLowerCase(), d])
        );

        // Style function
        const style = (feature: any) => {
          const districtName = feature.properties.name;
          const data = dataLookup.get(districtName.toLowerCase());

          let fillColor = '#6B7280'; // Gray for no data
          let fillOpacity = 0.3;

          if (data) {
            switch (data.riskLevel) {
              case 'critical':
                fillColor = '#DC2626'; // Red
                fillOpacity = 0.8;
                break;
              case 'high':
                fillColor = '#F97316'; // Orange
                fillOpacity = 0.7;
                break;
              case 'medium':
                fillColor = '#EAB308'; // Yellow
                fillOpacity = 0.6;
                break;
              case 'low':
                fillColor = '#22C55E'; // Green
                fillOpacity = 0.5;
                break;
            }
          }

          const isSelected = selectedDistrict?.toLowerCase() === districtName.toLowerCase();

          return {
            fillColor,
            fillOpacity,
            color: isSelected ? '#3B82F6' : '#FFFFFF',
            weight: isSelected ? 4 : 2,
            opacity: 1,
          };
        };

        // Create GeoJSON layer
        const geoJsonLayer = L.geoJSON(geoData, {
          style,
          onEachFeature: (feature, layer) => {
            const districtName = feature.properties.name;
            const data = dataLookup.get(districtName.toLowerCase());

            // Hover effect
            layer.on({
              mouseover: (e) => {
                const layer = e.target;
                if (selectedDistrict?.toLowerCase() !== districtName.toLowerCase()) {
                  layer.setStyle({
                    weight: 3,
                    color: '#60A5FA',
                  });
                }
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

            // Tooltip
            const tooltipContent = data
              ? `<div class="font-bold text-sm">${districtName}</div>
                 <div class="text-xs">Cases: ${data.count}</div>
                 <div class="text-xs capitalize">Risk: ${data.riskLevel}</div>`
              : `<div class="font-bold text-sm">${districtName}</div>
                 <div class="text-xs">No cases reported</div>`;

            layer.bindTooltip(tooltipContent, {
              permanent: false,
              direction: 'top',
              className: 'district-tooltip',
            });
          },
        });

        geoJsonLayer.addTo(mapInstanceRef.current!);
        geoJsonLayerRef.current = geoJsonLayer;
      } catch (error) {
        console.error('Error loading map data:', error);
      }
    };

    updateMap();

    // Cleanup
    return () => {
      // Don't destroy map on component update, only on unmount
    };
  }, [districtData, selectedDistrict, onDistrictClick]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapRef} className="w-full h-full rounded-lg" style={{ minHeight: '600px' }} />

      {/* Custom Legend */}
      <div className="absolute bottom-6 left-6 bg-white bg-opacity-95 p-4 rounded-lg shadow-lg z-[1000] border-2 border-gray-300">
        <h3 className="text-sm font-bold text-gray-900 mb-3">Fraud Intensity</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-4 bg-red-600 border border-gray-400"></div>
            <span className="text-xs text-gray-700 font-semibold">Critical (5+)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-4 bg-orange-500 border border-gray-400"></div>
            <span className="text-xs text-gray-700 font-semibold">High (3-4)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-4 bg-yellow-500 border border-gray-400"></div>
            <span className="text-xs text-gray-700 font-semibold">Medium (2)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-4 bg-green-500 border border-gray-400"></div>
            <span className="text-xs text-gray-700 font-semibold">Low (1)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-4 bg-gray-500 border border-gray-400"></div>
            <span className="text-xs text-gray-700 font-semibold">No Data</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-300">
          <p className="text-xs text-gray-600">
            <strong>Click</strong> district for details<br />
            <strong>Hover</strong> for quick info
          </p>
        </div>
      </div>

      <style jsx global>{`
        .district-tooltip {
          background: white !important;
          border: 2px solid #374151 !important;
          border-radius: 0.375rem !important;
          padding: 0.5rem !important;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1) !important;
        }
        .leaflet-tooltip-top:before,
        .leaflet-tooltip-bottom:before,
        .leaflet-tooltip-left:before,
        .leaflet-tooltip-right:before {
          border-top-color: #374151 !important;
        }
      `}</style>
    </div>
  );
}
