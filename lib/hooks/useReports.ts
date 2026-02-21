"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { apiGet } from "@/lib/firebase/client";
import { ConfidenceBand, CredibilityBand, DisasterType, Region, ReportDoc } from "@/lib/types";

interface UseReportsArgs {
  disasterFilter: DisasterType[];
  confidenceFilter: ConfidenceBand[];
  credibilityFilter: CredibilityBand[];
  regionFilter: Region;
}

function confidenceBand(score: number): ConfidenceBand {
  if (score < 35) return "low";
  if (score < 70) return "medium";
  return "high";
}

export function credibilityBand(score: number): CredibilityBand {
  if (score <= 0) return "unverified";
  if (score <= 3) return "low";
  if (score <= 5) return "moderate";
  if (score <= 8) return "high";
  return "verified";
}

function inRegion(lat: number, lng: number, region: Region): boolean {
  if (region.name === "all") return true;
  const b = region.bounds;
  return lat >= b.latMin && lat <= b.latMax && lng >= b.lngMin && lng <= b.lngMax;
}

export function useReports({ disasterFilter, confidenceFilter, credibilityFilter, regionFilter }: UseReportsArgs) {
  const [reports, setReports] = useState<ReportDoc[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = useCallback(async () => {
    try {
      const result = await apiGet("/reports");
      const data = (result.data || []).map((raw: any) => ({
        id: raw.id,
        disasterType: raw.disasterType,
        severity: Number(raw.severity ?? 1),
        description: String(raw.description ?? ""),
        latitude: Number(raw.latitude),
        longitude: Number(raw.longitude),
        timestamp: raw.timestamp ? new Date(raw.timestamp) : null,
        confidenceScore: Number(raw.confidenceScore ?? 0),
        credibilityScore: Number(raw.credibilityScore ?? 0),
        panicFlag: Boolean(raw.panicFlag),
        aiValidated: Boolean(raw.aiValidated),
        clusterCount: Number(raw.clusterCount ?? 0),
        emergingZone: Boolean(raw.emergingZone),
        aiSummary: String(raw.aiSummary ?? ""),
        disasterMatch: Boolean(raw.disasterMatch)
      })) satisfies ReportDoc[];
      setReports(data);
    } catch (err) {
      console.error("Failed to fetch reports", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
    // Poll every 10 seconds for near-real-time updates (replaces Firestore onSnapshot)
    const interval = setInterval(fetchReports, 10000);
    return () => clearInterval(interval);
  }, [fetchReports]);

  const filteredReports = useMemo(
    () =>
      reports.filter(
        (report) =>
          disasterFilter.includes(report.disasterType) &&
          confidenceFilter.includes(confidenceBand(report.confidenceScore)) &&
          credibilityFilter.includes(credibilityBand(report.credibilityScore)) &&
          inRegion(report.latitude, report.longitude, regionFilter)
      ),
    [confidenceFilter, credibilityFilter, disasterFilter, regionFilter, reports]
  );

  return { reports: filteredReports, rawReports: reports, loading, refetch: fetchReports };
}
