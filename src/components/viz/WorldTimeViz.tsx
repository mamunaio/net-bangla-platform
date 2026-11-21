"use client";

import React, { useState, useEffect } from "react";
import { GlassCard } from "@/components/ui/GlassCard";

interface OfficeTime {
  city: string;
  country: string;
  timeZone: string;
  flag: string;
  status: string;
  color: string;
}

const OFFICES: OfficeTime[] = [
  {
    city: "Dhaka",
    country: "Bangladesh (HQ)",
    timeZone: "Asia/Dhaka",
    flag: "🇧🇩",
    status: "24/7 Active Operations Floor",
    color: "#2ee6c5",
  },
  {
    city: "Odense",
    country: "Denmark (EU Office)",
    timeZone: "Europe/Copenhagen",
    flag: "🇩🇰",
    status: "Client Success & EU Compliance",
    color: "#4d6bff",
  },
  {
    city: "Montreal",
    country: "Canada (North America)",
    timeZone: "America/Toronto",
    flag: "🇨🇦",
    status: "Strategic Advisory & Consulting",
    color: "#ffb54d",
  },
];

export function WorldTimeViz({ className = "" }: { className?: string }) {
  // Hydration-safe initial state with placeholder or deterministic output
  const [times, setTimes] = useState<{ [city: string]: string }>({
    Dhaka: "--:--:--",
    Odense: "--:--:--",
    Montreal: "--:--:--",
  });

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const updated: { [city: string]: string } = {};

      OFFICES.forEach((office) => {
        try {
          updated[office.city] = new Intl.DateTimeFormat("en-US", {
            timeZone: office.timeZone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          }).format(now);
        } catch {
          updated[office.city] = "Available";
        }
      });

      setTimes(updated);
    };

    updateTimes();
    const timer = setInterval(updateTimes, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 w-full ${className}`}>
      {OFFICES.map((office) => (
        <GlassCard
          key={office.city}
          className="p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--line)]"
        >
          {/* Top City / Country */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-xl mr-2" role="img" aria-label={office.country}>
                {office.flag}
              </span>
              <b className="display text-xl text-white font-bold">{office.city}</b>
            </div>
            <span
              className="w-2.5 h-2.5 rounded-full inline-block animate-pulse"
              style={{
                backgroundColor: office.color,
                boxShadow: `0 0 10px ${office.color}`,
              }}
              aria-hidden="true"
            />
          </div>

          {/* Live Clock Display */}
          <div className="font-mono text-2xl md:text-3xl text-white font-extrabold tracking-tight mb-2">
            {times[office.city]}
          </div>

          <p className="text-xs text-[var(--muted)] mb-3">{office.country}</p>

          <div className="pt-3 border-t border-[rgba(255,255,255,0.06)] text-xs font-medium text-[#cfd8f5]">
            {office.status}
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
