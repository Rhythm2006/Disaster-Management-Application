import { ConfidenceBand } from "@/lib/types";

export function getConfidenceBand(score: number): ConfidenceBand {
  if (score < 35) return "low";
  if (score < 70) return "medium";
  return "high";
}

export function getConfidenceColor(score: number): string {
  const band = getConfidenceBand(score);
  if (band === "low") return "#facc15";
  if (band === "medium") return "#fb923c";
  return "#ef4444";
}

export function formatRelativeTime(timestamp: Date | null): string {
  if (!timestamp) return "Pending timestamp";
  const diffMs = Date.now() - timestamp.getTime();
  const diffMin = Math.round(diffMs / 60000);

  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;

  const hours = Math.round(diffMin / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.round(hours / 24);
  return `${days}d ago`;
}
