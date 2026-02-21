"use client";

import { useCallback, useMemo, useState } from "react";
import {
    Shield,
    MapPin,
    Phone,
    ChevronDown,
    AlertTriangle,
    CheckCircle,
    Lightbulb,
    XCircle,
    Package,
    Users,
    Navigation
} from "lucide-react";
import { DisasterType, ReportDoc } from "@/lib/types";
import { getGuidance, getNearestShelters, type Shelter, type RescueSuggestion } from "@/lib/shelterData";

interface ShelterPanelProps {
    reports: ReportDoc[];
}

const priorityColors: Record<string, { bg: string; text: string; border: string }> = {
    immediate: { bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
    high: { bg: "#fff7ed", text: "#ea580c", border: "#fed7aa" },
    medium: { bg: "#fefce8", text: "#ca8a04", border: "#fef08a" },
    advisory: { bg: "#eff6ff", text: "#2563eb", border: "#bfdbfe" }
};

const shelterTypeIcons: Record<string, string> = {
    school: "🏫",
    community: "🏘️",
    government: "🏛️",
    hospital: "🏥",
    religious: "🕌",
    military: "⛺"
};

function ShelterCard({ shelter }: { shelter: Shelter }) {
    const [loadingDir, setLoadingDir] = useState(false);

    const handleGetDirections = useCallback(() => {
        setLoadingDir(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const url = `https://www.google.com/maps/dir/${latitude},${longitude}/${shelter.lat},${shelter.lng}`;
                    window.open(url, "_blank");
                    setLoadingDir(false);
                },
                () => {
                    const url = `https://www.google.com/maps/dir//${shelter.lat},${shelter.lng}`;
                    window.open(url, "_blank");
                    setLoadingDir(false);
                },
                { enableHighAccuracy: true, timeout: 5000 }
            );
        } else {
            const url = `https://www.google.com/maps/dir//${shelter.lat},${shelter.lng}`;
            window.open(url, "_blank");
            setLoadingDir(false);
        }
    }, [shelter.lat, shelter.lng]);

    return (
        <div className="rounded-lg border border-neutral-200 bg-white p-3 transition-all hover:shadow-md">
            <div className="flex items-start gap-2.5">
                <span className="text-lg">{shelterTypeIcons[shelter.type] || "📍"}</span>
                <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-neutral-800">{shelter.name}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-neutral-400">
                        <span className="flex items-center gap-1">
                            <MapPin size={9} />
                            {shelter.distance}
                        </span>
                        <span className="flex items-center gap-1">
                            <Users size={9} />
                            {shelter.capacity} capacity
                        </span>
                        <span className="flex items-center gap-1">
                            <Phone size={9} />
                            {shelter.contact}
                        </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                        {shelter.facilities.map((f) => (
                            <span
                                key={f}
                                className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[9px] text-neutral-500"
                            >
                                {f}
                            </span>
                        ))}
                    </div>
                    <button
                        onClick={handleGetDirections}
                        disabled={loadingDir}
                        className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-full bg-neutral-900 px-2.5 py-1.5 text-[10px] font-semibold text-white transition-all hover:bg-neutral-700 disabled:opacity-50"
                    >
                        <Navigation size={10} className={loadingDir ? "animate-spin" : ""} />
                        {loadingDir ? "Locating..." : "Get Directions"}
                    </button>
                </div>
            </div>
        </div>
    );
}

function RescueCard({ suggestion }: { suggestion: RescueSuggestion }) {
    const colors = priorityColors[suggestion.priority] || priorityColors.advisory;
    return (
        <div
            className="rounded-lg border p-3"
            style={{ background: colors.bg, borderColor: colors.border }}
        >
            <div className="flex items-start gap-2.5">
                <span className="text-base">{suggestion.icon}</span>
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                        <p className="text-xs font-semibold" style={{ color: colors.text }}>
                            {suggestion.title}
                        </p>
                        <span
                            className="rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider"
                            style={{ background: `${colors.text}15`, color: colors.text }}
                        >
                            {suggestion.priority}
                        </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">{suggestion.description}</p>
                </div>
            </div>
        </div>
    );
}

export default function ShelterPanel({ reports }: ShelterPanelProps) {
    const activeDisaster = useMemo<DisasterType | null>(() => {
        if (reports.length === 0) return null;
        const counts: Record<string, number> = {};
        for (const r of reports) {
            counts[r.disasterType] = (counts[r.disasterType] || 0) + 1;
        }
        return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0] as DisasterType;
    }, [reports]);

    const centroid = useMemo(() => {
        if (reports.length === 0) return { lat: 28.6139, lng: 77.209 };
        const sum = reports.reduce(
            (acc, r) => ({ lat: acc.lat + r.latitude, lng: acc.lng + r.longitude }),
            { lat: 0, lng: 0 }
        );
        return { lat: sum.lat / reports.length, lng: sum.lng / reports.length };
    }, [reports]);

    const [selectedDisaster, setSelectedDisaster] = useState<DisasterType | null>(null);
    const disaster = selectedDisaster || activeDisaster;

    const [expandedSection, setExpandedSection] = useState<string | null>("rescue");

    if (!disaster) {
        return (
            <div className="flex h-full flex-col items-center justify-center border-t border-neutral-200 bg-white p-6 text-center lg:border-l lg:border-t-0">
                <Shield size={32} className="mb-3 text-neutral-300" />
                <p className="text-xs text-neutral-400">No active reports to generate shelter guidance.</p>
            </div>
        );
    }

    const guidance = getGuidance(disaster);
    const shelters = getNearestShelters(disaster, centroid.lat, centroid.lng);

    const disasterOptions: DisasterType[] = ["Flood", "Earthquake", "Fire", "Cyclone"];

    const sections = [
        { id: "rescue", title: "Rescue Suggestions", icon: AlertTriangle, count: guidance.rescueSuggestions.length },
        { id: "shelters", title: "Nearest Shelters", icon: MapPin, count: shelters.length },
        { id: "kit", title: "Emergency Kit", icon: Package, count: guidance.emergencyKit.length },
        { id: "dos", title: "Do's & Don'ts", icon: Lightbulb, count: guidance.doList.length + guidance.dontList.length }
    ];

    return (
        <div className="flex h-full w-full flex-col">
            {/* Header */}
            <div className="shrink-0 border-b border-neutral-200 p-4 pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-900">
                            Rescue Intel
                        </h2>
                        <span className="flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-600">
                            <Shield size={9} />
                            ACTIVE
                        </span>
                    </div>
                </div>

                {/* Disaster type selector */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {disasterOptions.map((type) => {
                        const active = disaster === type;
                        return (
                            <button
                                key={type}
                                onClick={() => setSelectedDisaster(type)}
                                className="rounded-full border px-2.5 py-1 text-[10px] font-medium transition-all duration-200"
                                style={{
                                    borderColor: active ? "#171717" : "#e5e5e5",
                                    background: active ? "#171717" : "#fafafa",
                                    color: active ? "#fff" : "#737373"
                                }}
                            >
                                {type}
                            </button>
                        );
                    })}
                </div>

                {/* Evacuation tip */}
                <div className="mt-2.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2">
                    <p className="text-[10px] leading-relaxed text-amber-700">
                        <strong className="text-amber-800">⚡ Tip:</strong> {guidance.evacuationTip}
                    </p>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 pt-2">
                {sections.map((section) => {
                    const isOpen = expandedSection === section.id;
                    const Icon = section.icon;

                    return (
                        <div key={section.id} className="mb-2">
                            <button
                                onClick={() => setExpandedSection(isOpen ? null : section.id)}
                                className="flex w-full items-center justify-between rounded-lg py-2 text-left transition-colors hover:bg-neutral-50"
                            >
                                <div className="flex items-center gap-2">
                                    <Icon size={13} className="text-neutral-400" />
                                    <span className="text-[11px] font-semibold text-neutral-700">{section.title}</span>
                                    <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[9px] text-neutral-400">
                                        {section.count}
                                    </span>
                                </div>
                                <ChevronDown
                                    size={12}
                                    className={`text-neutral-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                                />
                            </button>

                            {isOpen && (
                                <div className="space-y-2 pb-2 animate-expandIn">
                                    {section.id === "rescue" &&
                                        guidance.rescueSuggestions.map((s, i) => <RescueCard key={i} suggestion={s} />)}

                                    {section.id === "shelters" &&
                                        shelters.map((s, i) => <ShelterCard key={i} shelter={s} />)}

                                    {section.id === "kit" && (
                                        <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
                                            <ul className="space-y-1.5">
                                                {guidance.emergencyKit.map((item, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-[11px] text-neutral-600">
                                                        <Package size={10} className="shrink-0 text-neutral-400" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {section.id === "dos" && (
                                        <div className="space-y-2">
                                            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                                                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                                                    ✓ Do
                                                </p>
                                                <ul className="space-y-1.5">
                                                    {guidance.doList.map((item, i) => (
                                                        <li key={i} className="flex items-start gap-2 text-[11px] text-emerald-700">
                                                            <CheckCircle size={10} className="mt-0.5 shrink-0 text-emerald-500" />
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                                                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-red-700">
                                                    ✗ Don&apos;t
                                                </p>
                                                <ul className="space-y-1.5">
                                                    {guidance.dontList.map((item, i) => (
                                                        <li key={i} className="flex items-start gap-2 text-[11px] text-red-700">
                                                            <XCircle size={10} className="mt-0.5 shrink-0 text-red-500" />
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
