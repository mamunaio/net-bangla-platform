import React from "react";

export function ServicesMatrixViz({ className = "" }: { className?: string }) {
  const nodes = [
    { label: "Contact Center", color: "#5b7bff", x: 100, y: 70 },
    { label: "Lead Gen", color: "#2ee6c5", x: 300, y: 70 },
    { label: "SEO Growth", color: "#a58bff", x: 200, y: 150 },
    { label: "Digital Mktg", color: "#ffb54d", x: 100, y: 230 },
    { label: "Data & F&A", color: "#ff6f9f", x: 300, y: 230 },
  ];

  return (
    <div className={`relative w-full max-w-[480px] aspect-[480/300] rounded-[30px] border border-[var(--line)] bg-[#070d26]/80 p-4 backdrop-blur-[12px] flex items-center justify-center overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 400 300"
        fill="none"
        className="w-full h-full"
        aria-label="Integrated Services Matrix Visual"
      >
        {/* Connecting central lines */}
        <g stroke="rgba(255,255,255,0.12)" strokeWidth="1.5">
          <line x1="100" y1="70" x2="300" y2="70" />
          <line x1="100" y1="70" x2="200" y2="150" />
          <line x1="300" y1="70" x2="200" y2="150" />
          <line x1="200" y1="150" x2="100" y2="230" />
          <line x1="200" y1="150" x2="300" y2="230" />
          <line x1="100" y1="230" x2="300" y2="230" />
        </g>

        {/* Central Core */}
        <circle cx="200" cy="150" r="48" fill="#4d6bff" opacity="0.12" className="animate-pulse" />
        <circle cx="200" cy="150" r="32" fill="#040817" stroke="#4d6bff" strokeWidth="2" />
        <text x="200" y="147" fill="#fff" fontSize="10" fontWeight="800" textAnchor="middle" className="display">
          ONE SYSTEM
        </text>
        <text x="200" y="161" fill="#2ee6c5" fontSize="8" fontWeight="600" textAnchor="middle">
          24/7 Delivery
        </text>

        {/* Outer division nodes */}
        {nodes.map((node) => (
          <g key={node.label} transform={`translate(${node.x}, ${node.y})`}>
            <circle r="14" fill={node.color} opacity="0.2" />
            <circle r="8" fill="#070d26" stroke={node.color} strokeWidth="2.5" />
            <text
              x="0"
              y="25"
              fill="#cfd8f5"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
              className="display"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
