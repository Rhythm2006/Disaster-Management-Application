"use client";

import L, { DivIcon } from "leaflet";
import { useRef, useState, useCallback } from "react";
import { Search, X, Loader2, MapPin } from "lucide-react";
import {
  Circle,
  CircleMarker,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
  useMapEvents
} from "react-leaflet";
import HeatmapLayer from "@/components/dashboard/HeatmapLayer";
import { ReportDoc } from "@/lib/types";
import { getConfidenceColor } from "@/lib/reportUtils";

interface MapCanvasProps {
  reports: ReportDoc[];
  onMapClick: (lat: number, lng: number) => void;
}

const indiaCenter: [number, number] = [22.9734, 78.6569];

const pulseIcon: DivIcon = L.divIcon({
  className: "",
  html: '<div class="emerging-pulse"></div>',
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

function ClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(event) {
      onMapClick(event.latlng.lat, event.latlng.lng);
    }
  });

  return null;
}

const disasterEmojis: Record<string, string> = {
  Flood: "🌊",
  Earthquake: "💥",
  Fire: "🔥",
  Cyclone: "🌀"
};

// --- Geocoding Search Result ---
interface GeoResult {
  display_name: string;
  lat: string;
  lon: string;
}

// --- Location Search Bar inside the Map ---
function LocationSearch({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  const map = useMap();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      L.DomEvent.disableClickPropagation(node);
      L.DomEvent.disableScrollPropagation(node);
    }
  }, []);

  const search = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";
      const res = await fetch(`${API_BASE}/geocode?q=${encodeURIComponent(q)}`);
      const data: GeoResult[] = await res.json();
      setResults(data);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleInputChange = (val: string) => {
    setQuery(val);
    setOpen(true);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(val), 350);
  };

  const handleSelect = (result: GeoResult) => {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    map.flyTo([lat, lng], 13, { duration: 1.2 });
    onMapClick(lat, lng);
    setQuery(result.display_name.split(",")[0]);
    setResults([]);
    setOpen(false);
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className="absolute left-1/2 top-3 z-[1000] w-[min(90%,380px)] -translate-x-1/2"
    >
      {/* Search Input */}
      <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 shadow-lg transition-all focus-within:border-neutral-400 focus-within:ring-2 focus-within:ring-neutral-100">
        <Search size={14} className="shrink-0 text-neutral-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder="Search location to pin report..."
          className="flex-1 bg-transparent text-xs text-neutral-700 outline-none placeholder:text-neutral-400"
        />
        {loading && <Loader2 size={14} className="shrink-0 animate-spin text-neutral-500" />}
        {query && !loading && (
          <button onClick={handleClear} className="shrink-0 text-neutral-400 hover:text-neutral-700">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {open && results.length > 0 && (
        <div className="mt-1.5 max-h-[220px] overflow-y-auto rounded-xl border border-neutral-200 bg-white shadow-xl">
          {results.map((result, i) => (
            <button
              key={i}
              onClick={() => handleSelect(result)}
              className="flex w-full items-start gap-2.5 border-b border-neutral-100 px-3 py-2.5 text-left transition-colors last:border-b-0 hover:bg-neutral-50"
            >
              <MapPin size={12} className="mt-0.5 shrink-0 text-neutral-400" />
              <span className="text-[11px] leading-snug text-neutral-600">
                {result.display_name}
              </span>
            </button>
          ))}
        </div>
      )}

      {open && query.length >= 2 && results.length === 0 && !loading && (
        <div className="mt-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-3 text-center text-[11px] text-neutral-400 shadow-xl">
          No locations found for &ldquo;{query}&rdquo;
        </div>
      )}
    </div>
  );
}

export default function MapCanvas({ reports, onMapClick }: MapCanvasProps) {
  return (
    <MapContainer center={indiaCenter} zoom={5} style={{ height: "100%", width: "100%" }} preferCanvas>
      {/* Light theme map tiles */}
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
      />
      <ClickHandler onMapClick={onMapClick} />
      <LocationSearch onMapClick={onMapClick} />
      <HeatmapLayer reports={reports} />

      {reports.map((report) => {
        const confidenceColor = getConfidenceColor(report.confidenceScore);

        return (
          <CircleMarker
            key={report.id}
            center={[report.latitude, report.longitude]}
            radius={Math.max(7, report.severity * 2)}
            pathOptions={{
              color: report.aiValidated ? "#3b82f6" : confidenceColor,
              weight: report.aiValidated ? 2 : 1.2,
              fillColor: confidenceColor,
              fillOpacity: 0.7
            }}
          >
            <Popup>
              <div style={{ color: "#262626", minWidth: 180, lineHeight: 1.6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                  <span style={{ fontSize: 16 }}>{disasterEmojis[report.disasterType] || "⚠️"}</span>
                  <strong style={{ fontSize: 13 }}>{report.disasterType}</strong>
                </div>
                <div style={{ display: "flex", gap: 8, fontSize: 11, color: "#737373" }}>
                  <span>Sev {report.severity}/5</span>
                  <span>·</span>
                  <span>Conf {Math.round(report.confidenceScore)}</span>
                  <span>·</span>
                  <span>Cred {report.credibilityScore}/10</span>
                </div>
                <div style={{
                  marginTop: 6,
                  fontSize: 11,
                  color: report.aiValidated ? "#16a34a" : "#ca8a04",
                  fontWeight: 600
                }}>
                  {report.aiValidated ? "✓ AI Validated" : "⏳ Pending AI"}
                </div>
                {report.description ? (
                  <div style={{ marginTop: 6, fontSize: 11, color: "#a3a3a3", borderTop: "1px solid #e5e5e5", paddingTop: 6 }}>
                    {report.description}
                  </div>
                ) : null}
              </div>
            </Popup>
          </CircleMarker>
        );
      })}

      {reports
        .filter((report) => report.emergingZone)
        .map((report) => (
          <Circle
            key={`${report.id}-zone`}
            center={[report.latitude, report.longitude]}
            radius={1000}
            pathOptions={{ color: "#ef4444", fillColor: "#ef4444", fillOpacity: 0.06, weight: 1, dashArray: "4 4" }}
          />
        ))}

      {reports
        .filter((report) => report.emergingZone)
        .map((report) => (
          <Marker
            key={`${report.id}-pulse`}
            position={[report.latitude, report.longitude]}
            icon={pulseIcon}
            interactive={false}
          />
        ))}
    </MapContainer>
  );
}
