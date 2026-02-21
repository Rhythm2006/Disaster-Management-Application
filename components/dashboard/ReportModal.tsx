"use client";

import { FormEvent, useEffect, useState } from "react";
import { MapPin, X, CheckCircle } from "lucide-react";
import { DISASTER_TYPES, DisasterType, ReportDraft } from "@/lib/types";

interface AuthUser {
  id: string;
  email: string;
}

interface ReportModalProps {
  open: boolean;
  location: { lat: number; lng: number } | null;
  user: AuthUser | null;
  onClose: () => void;
  onSubmit: (draft: ReportDraft) => Promise<void>;
}

export default function ReportModal({ open, location, user, onClose, onSubmit }: ReportModalProps) {
  const [disasterType, setDisasterType] = useState<DisasterType>("Flood");
  const [severity, setSeverity] = useState(3);
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDisasterType("Flood");
    setSeverity(3);
    setDescription("");
    setError(null);
    setSuccess(false);
  }, [open]);

  if (!open || !location) return null;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    setBusy(true);
    setError(null);

    try {
      await onSubmit({
        disasterType,
        severity,
        description,
        latitude: location.lat,
        longitude: location.lng
      });
      setSuccess(true);
      setTimeout(onClose, 1200);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Submission failed";
      setError(message);
    } finally {
      setBusy(false);
    }
  };

  const severityLabels = ["", "Minor", "Moderate", "Significant", "Major", "Catastrophic"];

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg animate-expandIn rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl">
        {success ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center animate-expandIn">
            <CheckCircle size={48} className="text-emerald-500" />
            <p className="text-sm font-semibold text-neutral-900">Report Submitted</p>
            <p className="text-xs text-neutral-500">AI validation is now processing your report.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-900">Submit Disaster Report</h3>
                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-neutral-400">
                  <MapPin size={10} />
                  <span>
                    {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-5">
              {/* Disaster Type */}
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Disaster Type
                </span>
                <select
                  value={disasterType}
                  onChange={(event) => setDisasterType(event.target.value as DisasterType)}
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-700 outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-100"
                >
                  {DISASTER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              {/* Severity */}
              <label className="block">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                    Severity
                  </span>
                  <span className="text-xs font-semibold text-neutral-700">
                    {severity}/5 — {severityLabels[severity]}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={severity}
                  onChange={(event) => setSeverity(Number(event.target.value))}
                  className="mt-2 w-full"
                />
              </label>

              {/* Description */}
              <label className="block">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  Description{" "}
                  <span className="font-normal normal-case tracking-normal text-neutral-300">(optional)</span>
                </span>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={500}
                  rows={3}
                  placeholder="Observed water level, tremor intensity, smoke spread…"
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm outline-none placeholder:text-neutral-300 transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-100"
                />
              </label>

              {error ? (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-[11px] text-red-600">{error}</p>
              ) : null}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-neutral-200 px-4 py-2.5 text-[11px] font-medium text-neutral-500 transition hover:border-neutral-400 hover:text-neutral-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-full bg-neutral-900 px-5 py-2.5 text-[11px] font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {busy ? "Submitting…" : "Submit Report"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
