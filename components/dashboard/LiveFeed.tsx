"use client";

import { useState } from "react";
import { AlertTriangle, ChevronDown, ShieldCheck, Clock } from "lucide-react";
import { ReportDoc } from "@/lib/types";
import { formatRelativeTime, getConfidenceColor } from "@/lib/reportUtils";

interface LiveFeedProps {
  reports: ReportDoc[];
}

function severityClass(severity: number): string {
  if (severity <= 1) return "severity-1";
  if (severity <= 2) return "severity-2";
  if (severity <= 3) return "severity-3";
  if (severity <= 4) return "severity-4";
  return "severity-5";
}

function ReportCard({ report, index }: { report: ReportDoc; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const confidenceColor = getConfidenceColor(report.confidenceScore);

  return (
    <article
      className="cursor-pointer overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md animate-fadeInUp"
      style={{
        borderLeftWidth: 3,
        borderLeftColor: confidenceColor,
        animationDelay: `${index * 60}ms`
      }}
      onClick={() => setExpanded((prev) => !prev)}
    >
      <div className="p-3">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`severity-dot ${severityClass(report.severity)}`} />
            <p className="text-sm font-semibold text-neutral-800">{report.disasterType}</p>
          </div>
          <div className="flex items-center gap-1.5 text-neutral-400">
            <Clock size={11} />
            <p className="text-[10px]">{formatRelativeTime(report.timestamp)}</p>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="mt-2 flex items-center gap-3">
          <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-500">
            Sev {report.severity}/5
          </span>
          <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-medium" style={{ color: confidenceColor }}>
            Conf {Math.round(report.confidenceScore)}
          </span>
          <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-500">
            Cred {report.credibilityScore}/10
          </span>
        </div>

        {/* Status Badges */}
        <div className="mt-2.5 flex items-center gap-2">
          {report.aiValidated ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
              <ShieldCheck size={10} /> AI Validated
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-600">
              <Clock size={10} /> Pending AI
            </span>
          )}
          {report.panicFlag && (
            <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-600">
              <AlertTriangle size={10} /> Panic
            </span>
          )}
          {report.emergingZone && (
            <span className="inline-flex items-center gap-1 rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-600">
              Emerging
            </span>
          )}

          {/* Expand indicator */}
          <ChevronDown
            size={12}
            className={`ml-auto text-neutral-400 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </div>

        {/* Expanded Content */}
        {expanded && (
          <div className="mt-3 animate-expandIn border-t border-neutral-100 pt-3">
            {report.description ? (
              <p className="text-xs leading-relaxed text-neutral-500">{report.description}</p>
            ) : (
              <p className="text-xs italic text-neutral-400">No description provided.</p>
            )}

            {/* AI Verdict */}
            {report.aiValidated && report.aiSummary && (
              <div
                className={`mt-2.5 rounded-lg border px-3 py-2 ${report.disasterMatch
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-red-200 bg-red-50"
                  }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mb-1">
                  🤖 AI Verdict
                </p>
                <p
                  className={`text-[11px] leading-relaxed ${report.disasterMatch ? "text-emerald-700" : "text-red-700"
                    }`}
                >
                  {report.aiSummary}
                </p>
              </div>
            )}

            <div className="mt-2 flex items-center gap-2 text-[10px] text-neutral-400">
              <span>Lat {report.latitude.toFixed(4)}</span>
              <span>·</span>
              <span>Lng {report.longitude.toFixed(4)}</span>
              {report.clusterCount > 0 && (
                <>
                  <span>·</span>
                  <span>Cluster: {report.clusterCount}</span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function LiveFeed({ reports }: LiveFeedProps) {
  return (
    <div className="flex h-full w-full flex-col p-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-900">
            Live Feed
          </h2>
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
            <span className="inline-block h-1.5 w-1.5 animate-livePulse rounded-full bg-emerald-500" />
            LIVE
          </span>
        </div>
        <span className="text-[10px] text-neutral-400">{reports.length} reports</span>
      </div>
      <p className="mt-1 text-[10px] text-neutral-400">Real-time validated citizen intelligence</p>

      {/* Feed */}
      <div className="mt-3 flex-1 space-y-2 overflow-y-auto pr-1">
        {reports.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-center text-xs text-neutral-400">
            No reports match current filters.
          </div>
        ) : null}

        {reports.map((report, index) => (
          <ReportCard key={report.id} report={report} index={index} />
        ))}
      </div>
    </div>
  );
}
