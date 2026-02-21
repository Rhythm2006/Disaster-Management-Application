"use client";

import { useEffect } from "react";
import L from "leaflet";
import "leaflet.heat";
import { useMap } from "react-leaflet";
import { ReportDoc } from "@/lib/types";

interface HeatmapLayerProps {
  reports: ReportDoc[];
}

export default function HeatmapLayer({ reports }: HeatmapLayerProps) {
  const map = useMap();

  useEffect(() => {
    const points = reports
      .filter((report) => Number.isFinite(report.latitude) && Number.isFinite(report.longitude))
      .map((report) => {
        const weight = Math.max(0.05, Math.min(1, (report.severity * Math.max(report.confidenceScore, 10)) / 500));
        return [report.latitude, report.longitude, weight] as [number, number, number];
      });

    const layer = (L as typeof L & {
      heatLayer: (
        latlngs: [number, number, number][],
        options?: Record<string, unknown>
      ) => L.Layer;
    }).heatLayer(points, {
      radius: 24,
      blur: 18,
      maxZoom: 10,
      minOpacity: 0.32,
      gradient: {
        0.2: "#facc15",
        0.45: "#fb923c",
        0.75: "#ef4444",
        1.0: "#b91c1c"
      }
    });

    layer.addTo(map);

    return () => {
      map.removeLayer(layer);
    };
  }, [map, reports]);

  return null;
}
