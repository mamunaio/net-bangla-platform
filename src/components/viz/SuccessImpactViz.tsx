import React from "react";

export function SuccessImpactViz({ className = "" }: { className?: string }) {
  const metrics = [
    { label: "Telecom SLA Attainment", value: "99.98%", change: "+4.2%", color: "#2ee6c5" },
    { label: "Data Quality Assurance", value: "99.85%", change: "+6.1%", color: "#4d6bff" },
    { label: "Operational Friction", value: "0%", change: "-100%", color: "#a58bff" },
    { label: "Support Coverage", value: "24/7/365", change: "Full Redundancy", color: "#ffb54d" },
  ];

  return (
    <div className={`relative w-full max-w-[500px] aspect-[500/300] rounded-[30px] border border-[var(--line)] bg-[#070d26]/85 p-6 backdrop-blur-[12px] flex flex-col justify-between overflow-hidden ${className}`}>
      {/* Background glow */}
      <div
        className="absolute -right-20 -bottom-20 w-52 h-52 rounded-full bg-[#2ee6c5]/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            Verified Partner Telemetry
          </span>
          <span className="text-xs font-semibold text-[#2ee6c5] bg-[#2ee6c5]/10 px-2.5 py-1 rounded-full">
            Live Delivery
          </span>
        </div>
        <h3 className="display text-xl text-white font-bold mb-1">
          Enterprise Operational Benchmarks
        </h3>
        <p className="text-xs text-[var(--muted)]">
          Real client audited delivery metrics across telecom and digital back-office partners.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="p-3 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-[var(--muted)] font-medium leading-tight">{m.label}</span>
              <span className="text-[9px] font-bold" style={{ color: m.color }}>
                {m.change}
              </span>
            </div>
            <div className="font-display text-xl font-extrabold text-white">
              {m.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
