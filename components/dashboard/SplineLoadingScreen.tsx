"use client";

import { useEffect, useState } from "react";

interface SplineLoadingScreenProps {
  visible: boolean;
}

const loadingStages = [
  "Connecting to intelligence grid…",
  "Syncing real-time reports…",
  "Initializing AI validation engine…",
  "Loading map data…",
  "Ready."
];

export default function SplineLoadingScreen({ visible }: SplineLoadingScreenProps) {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (!visible) {
      setStageIndex(0);
      return;
    }
    const interval = setInterval(() => {
      setStageIndex((prev) => (prev < loadingStages.length - 1 ? prev + 1 : prev));
    }, 220);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[1200] flex items-center justify-center bg-white transition-opacity duration-700 ${visible ? "opacity-100" : "invisible opacity-0"
        }`}
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
          }}
        />
      </div>

      {/* Center content */}
      <div className="relative rounded-2xl border border-neutral-200 bg-white px-10 py-7 text-center shadow-lg">
        {/* Spinner ring */}
        <div className="relative mx-auto mb-5 h-10 w-10">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: "2px solid #e5e5e5",
              borderTopColor: "#171717",
              animation: "spin 0.9s linear infinite"
            }}
          />
          <div
            className="absolute inset-1 rounded-full"
            style={{
              border: "2px solid #f5f5f5",
              borderBottomColor: "#737373",
              animation: "spin 1.4s linear infinite reverse"
            }}
          />
        </div>

        {/* Loading text */}
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-600">
          {loadingStages[stageIndex]}
        </p>

        {/* Progress dots */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {loadingStages.map((_, i) => (
            <div
              key={i}
              className="h-1 rounded-full transition-all duration-300"
              style={{
                width: i <= stageIndex ? 16 : 6,
                background: i <= stageIndex ? "#171717" : "#e5e5e5"
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
