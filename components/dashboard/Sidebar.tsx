"use client";

import { useMemo } from "react";
import { Droplets, Mountain, Flame, Wind, MapPin, Map } from "lucide-react";
import AuthPanel from "@/components/dashboard/AuthPanel";
import { ConfidenceBand, CredibilityBand, DISASTER_TYPES, DisasterType, Region, REGIONS, ReportDoc } from "@/lib/types";
import { credibilityBand } from "@/lib/hooks/useReports";

interface AuthUser {
  id: string;
  email: string;
}

interface SidebarProps {
  selectedDisasters: DisasterType[];
  selectedConfidence: ConfidenceBand[];
  selectedCredibility: CredibilityBand[];
  selectedRegion: Region;
  onToggleDisaster: (value: DisasterType) => void;
  onToggleConfidence: (value: ConfidenceBand) => void;
  onToggleCredibility: (value: CredibilityBand) => void;
  onSelectRegion: (region: Region) => void;
  onRequestSubmit: () => void;
  submissionArmed: boolean;
  user: AuthUser | null;
  onAuthChange: (user: AuthUser | null, token: string | null) => void;
  reports: ReportDoc[];
}

const disasterIcons: Record<DisasterType, React.ElementType> = {
  Flood: Droplets,
  Earthquake: Mountain,
  Fire: Flame,
  Cyclone: Wind
};

const disasterColors: Record<DisasterType, string> = {
  Flood: "#3b82f6",
  Earthquake: "#f59e0b",
  Fire: "#ef4444",
  Cyclone: "#8b5cf6"
};

const confidenceOptions: { value: ConfidenceBand; label: string; color: string }[] = [
  { value: "low", label: "Low", color: "#facc15" },
  { value: "medium", label: "Medium", color: "#fb923c" },
  { value: "high", label: "High", color: "#ef4444" }
];

const credibilityOptions: { value: CredibilityBand; label: string; color: string }[] = [
  { value: "unverified", label: "Unverified", color: "#94a3b8" },
  { value: "low", label: "Low", color: "#f87171" },
  { value: "moderate", label: "Moderate", color: "#fbbf24" },
  { value: "high", label: "High", color: "#34d399" },
  { value: "verified", label: "Verified", color: "#3b82f6" }
];

export default function Sidebar({
  selectedDisasters,
  selectedConfidence,
  selectedCredibility,
  selectedRegion,
  onToggleDisaster,
  onToggleConfidence,
  onToggleCredibility,
  onSelectRegion,
  onRequestSubmit,
  submissionArmed,
  user,
  onAuthChange,
  reports
}: SidebarProps) {
  const disasterCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const type of DISASTER_TYPES) {
      counts[type] = reports.filter((r) => r.disasterType === type).length;
    }
    return counts;
  }, [reports]);

  const maxCount = useMemo(() => Math.max(1, ...Object.values(disasterCounts)), [disasterCounts]);

  const credibilityCounts = useMemo(() => {
    const counts: Record<CredibilityBand, number> = { unverified: 0, low: 0, moderate: 0, high: 0, verified: 0 };
    for (const r of reports) {
      counts[credibilityBand(r.credibilityScore)]++;
    }
    return counts;
  }, [reports]);

  return (
    <aside className="flex w-full flex-col gap-3 overflow-y-auto border-b border-neutral-200 bg-white p-4 lg:h-full lg:max-w-[280px] lg:border-b-0 lg:border-r">
      {/* Disaster Type Filters */}
      <div>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-900">
          Filters
        </h2>
        <p className="mt-1.5 text-[10px] uppercase tracking-wider text-neutral-400">Disaster Type</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {DISASTER_TYPES.map((type) => {
            const active = selectedDisasters.includes(type);
            const Icon = disasterIcons[type];
            const color = disasterColors[type];
            return (
              <button
                key={type}
                onClick={() => onToggleDisaster(type)}
                className="group flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium transition-all duration-200"
                style={{
                  borderColor: active ? `${color}60` : "#e5e5e5",
                  background: active ? `${color}10` : "#fafafa",
                  color: active ? color : "#737373"
                }}
              >
                <Icon size={14} className="shrink-0" />
                <span className="truncate">{type}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Region Filter */}
      <div>
        <div className="flex items-center gap-1.5">
          <Map size={11} className="text-neutral-400" />
          <p className="text-[10px] uppercase tracking-wider text-neutral-400">Region</p>
        </div>
        <select
          value={selectedRegion.name}
          onChange={(e) => {
            const region = REGIONS.find((r) => r.name === e.target.value);
            if (region) onSelectRegion(region);
          }}
          className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs text-neutral-700 outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-100"
        >
          {REGIONS.map((region) => (
            <option key={region.name} value={region.name}>
              {region.label}
            </option>
          ))}
        </select>
      </div>

      {/* Confidence Filters */}
      <div>
        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Confidence</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {confidenceOptions.map((option) => {
            const active = selectedConfidence.includes(option.value);
            return (
              <button
                key={option.value}
                onClick={() => onToggleConfidence(option.value)}
                className="rounded-lg border px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider transition-all duration-200"
                style={{
                  borderColor: active ? `${option.color}60` : "#e5e5e5",
                  background: active ? `${option.color}12` : "#fafafa",
                  color: active ? option.color : "#a3a3a3"
                }}
              >
                {active && (
                  <span
                    className="mr-1 inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: option.color }}
                  />
                )}
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Credibility Filters */}
      <div>
        <p className="text-[10px] uppercase tracking-wider text-neutral-400">Credibility Score</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {credibilityOptions.map((option) => {
            const active = selectedCredibility.includes(option.value);
            const count = credibilityCounts[option.value];
            return (
              <button
                key={option.value}
                onClick={() => onToggleCredibility(option.value)}
                className="rounded-lg border px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-wider transition-all duration-200"
                style={{
                  borderColor: active ? `${option.color}60` : "#e5e5e5",
                  background: active ? `${option.color}10` : "#fafafa",
                  color: active ? option.color : "#a3a3a3"
                }}
              >
                {active && (
                  <span
                    className="mr-1 inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: option.color }}
                  />
                )}
                {option.label}
                {count > 0 && (
                  <span className="ml-1 opacity-60">({count})</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Stats Panel */}
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
          Distribution
        </p>
        <div className="space-y-2.5">
          {DISASTER_TYPES.map((type) => {
            const count = disasterCounts[type];
            const pct = maxCount > 0 ? (count / maxCount) * 100 : 0;
            const color = disasterColors[type];
            return (
              <div key={type}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10px] text-neutral-500">{type}</span>
                  <span className="text-[10px] font-semibold" style={{ color }}>
                    {count}
                  </span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-neutral-200">
                  <div
                    className="progress-fill h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Submit Report */}
      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3">
        <button
          onClick={onRequestSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-900 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-700"
        >
          <MapPin size={14} />
          Submit Report
        </button>
        <p className="mt-2 text-[10px] leading-relaxed text-neutral-400">
          {submissionArmed
            ? "Click any map location to pin report."
            : user
              ? "Click to arm, then select location."
              : "Sign in required before submitting."}
        </p>
      </div>

      {/* Auth */}
      <div className="mt-auto">
        <AuthPanel user={user} onAuthChange={onAuthChange} />
      </div>
    </aside>
  );
}
