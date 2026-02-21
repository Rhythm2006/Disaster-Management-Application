"use client";

import dynamic from "next/dynamic";
import { ReportDoc } from "@/lib/types";

const MapCanvas = dynamic(() => import("@/components/dashboard/MapCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-command-panel text-sm text-slate-400">
      Loading map engine...
    </div>
  )
});

interface MapViewProps {
  reports: ReportDoc[];
  onMapClick: (lat: number, lng: number) => void;
}

export default function MapView({ reports, onMapClick }: MapViewProps) {
  return (
    <section className="relative h-full flex-1 overflow-hidden">
      <MapCanvas reports={reports} onMapClick={onMapClick} />
    </section>
  );
}
