import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export const CATEGORY_COLORS: Record<string, string> = {
  ROADS:        '#E53E3E',
  WATER:        '#3182CE',
  ELECTRICITY:  '#D69E2E',
  GARBAGE:      '#38A169',
  DRAINAGE:     '#805AD5',
  STREETLIGHTS: '#DD6B20',
  PARKS:        '#0A9B6A',
  HEALTH:       '#E91E8C',
  EDUCATION:    '#00B4D8',
  SAFETY:       '#FF6B00',
  OTHER:        '#718096',
};

export interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  category: string;
  title: string;
  status: string;
}

interface WardMapProps {
  points: MapPoint[];
  onSelect?: (id: string) => void;
  center?: [number, number];
  zoom?: number;
  style?: CSSProperties;
}

export const WardMap = ({ points, onSelect, center = [20.5937, 78.9629], zoom = 5, style }: WardMapProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.CircleMarker[]>([]);

  // Init map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapRef.current = L.map(containerRef.current, {
      center,
      zoom,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OSM</a> © <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(mapRef.current);

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers when points change
  useEffect(() => {
    if (!mapRef.current) return;

    // Remove existing markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    points.forEach(pt => {
      if (!pt.lat || !pt.lng) return;
      const color = CATEGORY_COLORS[pt.category] || '#718096';
      const isOpen = pt.status === 'OPEN' || pt.status === 'ESCALATED';

      const marker = L.circleMarker([pt.lat, pt.lng], {
        radius: isOpen ? 10 : 7,
        fillColor: color,
        color: pt.status === 'ESCALATED' ? '#FF6B00' : '#1B2A6B',
        weight: pt.status === 'ESCALATED' ? 3 : 1.5,
        fillOpacity: 0.85,
      });

      marker.bindPopup(`
        <div style="font-family:'Noto Sans',sans-serif;min-width:180px">
          <div style="font-weight:700;font-size:13px;margin-bottom:6px;color:#0F1923">${pt.title}</div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            <span style="padding:2px 8px;border-radius:999px;background:${color}20;color:${color};font-size:11px;font-weight:700">${pt.category}</span>
            <span style="padding:2px 8px;border-radius:999px;background:#f0f4ff;color:#1B2A6B;font-size:11px;font-weight:600">${pt.status}</span>
          </div>
        </div>
      `, { maxWidth: 240 });

      if (onSelect) {
        marker.on('click', () => onSelect(pt.id));
      }

      marker.addTo(mapRef.current!);
      markersRef.current.push(marker);
    });
  }, [points, onSelect]);

  return (
    <div
      ref={containerRef}
      style={{
        height: '100%',
        width: '100%',
        borderRadius: 'var(--radius-lg)',
        minHeight: 400,
        ...style,
      }}
    />
  );
};
