export const DISASTER_TYPES = ["Flood", "Earthquake", "Fire", "Cyclone"] as const;

export type DisasterType = (typeof DISASTER_TYPES)[number];

export type ConfidenceBand = "low" | "medium" | "high";

export type CredibilityBand = "unverified" | "low" | "moderate" | "high" | "verified";

export const CREDIBILITY_BANDS = ["unverified", "low", "moderate", "high", "verified"] as const;

export interface Region {
  name: string;
  label: string;
  bounds: { latMin: number; latMax: number; lngMin: number; lngMax: number };
}

export const REGIONS: Region[] = [
  { name: "all", label: "All Regions", bounds: { latMin: -90, latMax: 90, lngMin: -180, lngMax: 180 } },
  { name: "north", label: "North India", bounds: { latMin: 26, latMax: 37, lngMin: 73, lngMax: 82 } },
  { name: "south", label: "South India", bounds: { latMin: 8, latMax: 16, lngMin: 74, lngMax: 81 } },
  { name: "east", label: "East India", bounds: { latMin: 20, latMax: 28, lngMin: 82, lngMax: 97 } },
  { name: "west", label: "West India", bounds: { latMin: 15, latMax: 27, lngMin: 68, lngMax: 76 } },
  { name: "central", label: "Central India", bounds: { latMin: 20, latMax: 27, lngMin: 76, lngMax: 84 } },
  { name: "northeast", label: "Northeast", bounds: { latMin: 22, latMax: 29, lngMin: 89, lngMax: 97 } },
];

export interface ReportDoc {
  id: string;
  disasterType: DisasterType;
  severity: number;
  description: string;
  latitude: number;
  longitude: number;
  timestamp: Date | null;
  confidenceScore: number;
  credibilityScore: number;
  panicFlag: boolean;
  aiValidated: boolean;
  clusterCount: number;
  emergingZone: boolean;
  aiSummary: string;
  disasterMatch: boolean;
}

export interface ReportDraft {
  disasterType: DisasterType;
  severity: number;
  description: string;
  latitude: number;
  longitude: number;
}
