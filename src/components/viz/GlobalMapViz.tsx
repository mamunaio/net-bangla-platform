import React from "react";

export function GlobalMapViz({ className = "" }: { className?: string }) {
  // Approximate coordinates on an abstract 600x320 SVG grid:
  // Montreal: x=140, y=110
  // Odense: x=325, y=95
  // Dhaka: x=465, y=170

  return (
    <div className={`relative w-full max-w-[560px] aspect-[600/320] rounded-[30px] border border-[var(--line)] bg-[#070d26]/80 p-4 backdrop-blur-[12px] flex items-center justify-center overflow-hidden ${className}`}>
      {/* Background coordinate grid */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 600 320"
        fill="none"
        className="w-full h-full text-[#4d6bff]"
        aria-label="Global Presence Map connecting Dhaka, Odense, and Montreal"
      >
        <defs>
          <linearGradient id="curveGradient1" x1="140" y1="110" x2="325" y2="95" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4d6bff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#2ee6c5" />
            <stop offset="100%" stopColor="#4d6bff" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="curveGradient2" x1="325" y1="95" x2="465" y2="170" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2ee6c5" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#4d6bff" />
            <stop offset="100%" stopColor="#2ee6c5" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Abstract continental reference dots */}
        <g opacity="0.25" fill="currentColor">
          {/* North America */}
          <circle cx="120" cy="90" r="3" /><circle cx="140" cy="110" r="3" /><circle cx="160" cy="130" r="3" /><circle cx="100" cy="120" r="3" />
          {/* Europe */}
          <circle cx="310" cy="90" r="3" /><circle cx="325" cy="95" r="3" /><circle cx="340" cy="115" r="3" /><circle cx="300" cy="120" r="3" />
          {/* Asia / Bangladesh */}
          <circle cx="450" cy="150" r="3" /><circle cx="465" cy="170" r="3" /><circle cx="480" cy="160" r="3" /><circle cx="490" cy="190" r="3" />
        </g>

        {/* Curved connecting flight paths */}
        <path
          d="M 140 110 Q 230 40 325 95"
          stroke="url(#curveGradient1)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          className="animate-[dash_20s_linear_infinite]"
        />
        <path
          d="M 325 95 Q 410 80 465 170"
          stroke="url(#curveGradient2)"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          className="animate-[dash_20s_linear_infinite]"
        />

        {/* Montreal Node */}
        <g transform="translate(140, 110)">
          <circle r="16" fill="#4d6bff" opacity="0.15" className="animate-ping" />
          <circle r="7" fill="#4d6bff" stroke="#fff" strokeWidth="2" />
          <text x="-10" y="-14" fill="#cfd8f5" fontSize="11" fontWeight="600" textAnchor="end" className="display">
            Montreal, CA
          </text>
        </g>

        {/* Odense Node */}
        <g transform="translate(325, 95)">
          <circle r="16" fill="#2ee6c5" opacity="0.15" className="animate-ping" />
          <circle r="7" fill="#2ee6c5" stroke="#fff" strokeWidth="2" />
          <text x="0" y="-14" fill="#cfd8f5" fontSize="11" fontWeight="600" textAnchor="middle" className="display">
            Odense, DK
          </text>
        </g>

        {/* Dhaka HQ Node (Featured Larger) */}
        <g transform="translate(465, 170)">
          <circle r="22" fill="#4d6bff" opacity="0.2" className="animate-pulse" />
          <circle r="10" fill="#2b4bff" stroke="#2ee6c5" strokeWidth="2.5" />
          <circle r="4" fill="#fff" />
          <text x="14" y="5" fill="#fff" fontSize="13" fontWeight="800" className="display">
            Dhaka HQ (400+ Seats)
          </text>
          <text x="14" y="20" fill="#2ee6c5" fontSize="10" fontWeight="600">
            24/7 Redundant Hub
          </text>
        </g>
      </svg>
    </div>
  );
}
