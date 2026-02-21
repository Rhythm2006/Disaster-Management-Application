"use client";

import { useEffect, useMemo, useState } from "react";
import { BarChart3, Globe, ShieldCheck, Zap } from "lucide-react";
import LiveFeed from "@/components/dashboard/LiveFeed";
import MapView from "@/components/dashboard/MapView";
import ReportModal from "@/components/dashboard/ReportModal";
import ShelterPanel from "@/components/dashboard/ShelterPanel";
import Sidebar from "@/components/dashboard/Sidebar";
import SplineLoadingScreen from "@/components/dashboard/SplineLoadingScreen";
import { apiGet, apiPost } from "@/lib/firebase/client";
import { useReports } from "@/lib/hooks/useReports";
import { ConfidenceBand, CREDIBILITY_BANDS, CredibilityBand, DISASTER_TYPES, DisasterType, Region, REGIONS, ReportDraft } from "@/lib/types";

interface AuthUser {
  id: string;
  email: string;
}

const defaultConfidence: ConfidenceBand[] = ["low", "medium", "high"];
const defaultCredibility: CredibilityBand[] = [...CREDIBILITY_BANDS];

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  delay
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
  delay: number;
}) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-sm animate-fadeInUp"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{ background: `${color}15`, color }}
      >
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <p className="stat-value text-lg font-bold text-neutral-900">{value}</p>
        <p className="truncate text-[10px] uppercase tracking-wider text-neutral-400">{label}</p>
      </div>
    </div>
  );
}

function ThreatLevelBar({ level }: { level: number }) {
  const label =
    level < 20 ? "LOW" : level < 40 ? "GUARDED" : level < 60 ? "ELEVATED" : level < 80 ? "HIGH" : "SEVERE";
  const color =
    level < 20
      ? "#10b981"
      : level < 40
        ? "#f59e0b"
        : level < 60
          ? "#f97316"
          : level < 80
            ? "#ef4444"
            : "#dc2626";

  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] uppercase tracking-wider text-neutral-400">Threat</span>
      <div className="threat-bar flex-1">
        <div
          className="threat-indicator"
          style={{ left: `${Math.min(level, 97)}%`, color, borderColor: color }}
        />
      </div>
      <span className="text-[10px] font-semibold tracking-wider" style={{ color }}>
        {label}
      </span>
    </div>
  );
}

export default function DashboardApp() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [showLoading, setShowLoading] = useState(true);
  const [selectedDisasters, setSelectedDisasters] = useState<DisasterType[]>([...DISASTER_TYPES]);
  const [selectedConfidence, setSelectedConfidence] = useState<ConfidenceBand[]>(defaultConfidence);
  const [selectedCredibility, setSelectedCredibility] = useState<CredibilityBand[]>(defaultCredibility);
  const [selectedRegion, setSelectedRegion] = useState<Region>(REGIONS[0]);
  const [reportLocation, setReportLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submissionArmed, setSubmissionArmed] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [rightTab, setRightTab] = useState<"feed" | "rescue">("feed");

  useEffect(() => {
    const startedAt = Date.now();
    const savedToken = localStorage.getItem("auth_token");

    if (savedToken) {
      apiGet("/auth/me", savedToken)
        .then((result: any) => {
          setUser(result.user);
          setToken(savedToken);
        })
        .catch(() => {
          localStorage.removeItem("auth_token");
        })
        .finally(() => {
          setReady(true);
          const elapsed = Date.now() - startedAt;
          setTimeout(() => setShowLoading(false), Math.max(0, 1100 - elapsed));
        });
    } else {
      setReady(true);
      const elapsed = Date.now() - startedAt;
      setTimeout(() => setShowLoading(false), Math.max(0, 1100 - elapsed));
    }
  }, []);

  const handleAuthChange = (newUser: AuthUser | null, newToken: string | null) => {
    setUser(newUser);
    setToken(newToken);
  };

  const { reports, rawReports, refetch } = useReports({
    disasterFilter: selectedDisasters,
    confidenceFilter: selectedConfidence,
    credibilityFilter: selectedCredibility,
    regionFilter: selectedRegion
  });

  const orderedReports = useMemo(
    () => [...reports].sort((a, b) => (b.timestamp?.getTime() ?? 0) - (a.timestamp?.getTime() ?? 0)),
    [reports]
  );

  const dashStats = useMemo(() => {
    const total = rawReports.length;
    const emergingCount = rawReports.filter((r) => r.emergingZone).length;
    const highThreats = rawReports.filter((r) => r.confidenceScore >= 70).length;
    const aiValidatedCount = rawReports.filter((r) => r.aiValidated).length;
    const aiCoverage = total > 0 ? Math.round((aiValidatedCount / total) * 100) : 0;
    const avgConfidence = total > 0 ? Math.round(rawReports.reduce((sum, r) => sum + r.confidenceScore, 0) / total) : 0;

    return { total, emergingCount, highThreats, aiCoverage, avgConfidence };
  }, [rawReports]);

  const toggleDisaster = (value: DisasterType) => {
    setSelectedDisasters((prev) => {
      const exists = prev.includes(value);
      if (exists && prev.length > 1) return prev.filter((item) => item !== value);
      if (!exists) return [...prev, value];
      return prev;
    });
  };

  const toggleConfidence = (value: ConfidenceBand) => {
    setSelectedConfidence((prev) => {
      const exists = prev.includes(value);
      if (exists && prev.length > 1) return prev.filter((item) => item !== value);
      if (!exists) return [...prev, value];
      return prev;
    });
  };

  const toggleCredibility = (value: CredibilityBand) => {
    setSelectedCredibility((prev) => {
      const exists = prev.includes(value);
      if (exists && prev.length > 1) return prev.filter((item) => item !== value);
      if (!exists) return [...prev, value];
      return prev;
    });
  };

  const handleMapClick = (lat: number, lng: number) => {
    setReportLocation({ lat, lng });
    setModalOpen(true);
    setSubmissionArmed(false);
    setSubmitError(null);
  };

  const handleSubmitReport = async (draft: ReportDraft) => {
    setSubmitError(null);

    await apiPost("/reports", {
      disasterType: draft.disasterType,
      severity: draft.severity,
      description: draft.description,
      latitude: draft.latitude,
      longitude: draft.longitude
    }, token ?? undefined);

    refetch();
  };

  return (
    <main className="relative h-screen overflow-hidden bg-neutral-50">
      <SplineLoadingScreen visible={showLoading || !ready} />

      <div className="flex h-full flex-col">
        {/* Stats Header */}
        <header className="shrink-0 border-b border-neutral-200 bg-white px-4 py-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
            <div className="grid flex-1 grid-cols-2 gap-2 lg:grid-cols-4">
              <StatCard icon={BarChart3} label="Total Reports" value={dashStats.total} color="#3b82f6" delay={0} />
              <StatCard icon={Globe} label="Emerging Zones" value={dashStats.emergingCount} color="#f97316" delay={50} />
              <StatCard icon={ShieldCheck} label="High Threats" value={dashStats.highThreats} color="#ef4444" delay={100} />
              <StatCard icon={Zap} label="AI Coverage" value={`${dashStats.aiCoverage}%`} color="#10b981" delay={150} />
            </div>
          </div>
          <div className="mt-2">
            <ThreatLevelBar level={dashStats.avgConfidence} />
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
          <Sidebar
            selectedDisasters={selectedDisasters}
            selectedConfidence={selectedConfidence}
            selectedCredibility={selectedCredibility}
            selectedRegion={selectedRegion}
            onToggleDisaster={toggleDisaster}
            onToggleConfidence={toggleConfidence}
            onToggleCredibility={toggleCredibility}
            onSelectRegion={setSelectedRegion}
            onRequestSubmit={() => setSubmissionArmed(true)}
            submissionArmed={submissionArmed}
            user={user}
            onAuthChange={handleAuthChange}
            reports={rawReports}
          />

          <div className="relative min-h-[52vh] flex-1 lg:min-h-0">
            <MapView reports={orderedReports} onMapClick={handleMapClick} />
            {submissionArmed ? (
              <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-xs font-medium text-neutral-700 shadow-md">
                <span className="mr-2 inline-block h-1.5 w-1.5 animate-livePulse rounded-full bg-blue-500" />
                Submission armed — click location on map
              </div>
            ) : null}
            {submitError ? (
              <div className="pointer-events-none absolute left-4 top-16 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-xs text-red-600 shadow-md">
                {submitError}
              </div>
            ) : null}
          </div>

          {/* Right Panel — Tabbed: Feed / Rescue */}
          <div className="flex h-[34vh] w-full flex-col border-t border-neutral-200 bg-white lg:h-full lg:max-w-[340px] lg:border-l lg:border-t-0">
            {/* Tabs */}
            <div className="flex shrink-0 border-b border-neutral-200">
              <button
                onClick={() => setRightTab("feed")}
                className={`flex-1 py-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${rightTab === "feed"
                  ? "border-b-2 border-neutral-900 text-neutral-900"
                  : "text-neutral-400 hover:text-neutral-600"
                  }`}
              >
                Live Feed
              </button>
              <button
                onClick={() => setRightTab("rescue")}
                className={`flex-1 py-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${rightTab === "rescue"
                  ? "border-b-2 border-neutral-900 text-neutral-900"
                  : "text-neutral-400 hover:text-neutral-600"
                  }`}
              >
                Rescue Intel
              </button>
            </div>
            {/* Tab Content */}
            <div className="flex-1 overflow-hidden">
              {rightTab === "feed" ? (
                <LiveFeed reports={orderedReports} />
              ) : (
                <ShelterPanel reports={orderedReports} />
              )}
            </div>
          </div>
        </div>
      </div>

      <ReportModal
        open={modalOpen}
        location={reportLocation}
        user={user}
        onClose={() => {
          setModalOpen(false);
          setReportLocation(null);
        }}
        onSubmit={async (draft) => {
          try {
            await handleSubmitReport(draft);
          } catch (err) {
            const message = err instanceof Error ? err.message : "Submission failed";
            setSubmitError(message);
            throw err;
          }
        }}
      />
    </main>
  );
}
