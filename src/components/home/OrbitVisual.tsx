"use client";

import React, { forwardRef } from "react";
import { siteConfig } from "@/content/site";

export interface OrbitVisualProps {
  className?: string;
  style?: React.CSSProperties;
}

export const OrbitVisual = forwardRef<HTMLDivElement, OrbitVisualProps>(
  function OrbitVisual({ className = "", style }, ref) {
    const { orbitNodes } = siteConfig.hero;

    return (
      <div
        ref={ref}
        id="orb"
        className={`orb ${className}`}
        style={style}
        aria-hidden="true"
      >
        {/* Conic radar sweep */}
        <div className="sweep" />

        {/* Orbit paths & rotating dots */}
        <svg viewBox="0 0 520 520" aria-hidden="true" className="w-full h-full text-[#6d94ff]">
          <circle className="orbit" cx="260" cy="260" r="110" />
          <circle className="orbit" cx="260" cy="260" r="170" />
          <circle className="orbit" cx="260" cy="260" r="236" />

          {/* Dot 1: Orbit 110 (260 + 110 = 370) */}
          <g
            className="spin"
            style={
              {
                "--t": "16s",
                transformBox: "view-box",
                transformOrigin: "260px 260px",
              } as React.CSSProperties
            }
          >
            <circle cx="370" cy="260" r="6" fill="currentColor" />
          </g>

          {/* Dot 2: Orbit 170 (260 - 170 = 90) */}
          <g
            className="spin"
            style={
              {
                "--t": "28s",
                transformBox: "view-box",
                transformOrigin: "260px 260px",
              } as React.CSSProperties
            }
          >
            <circle cx="90" cy="260" r="5" fill="#2ee6c5" />
          </g>

          {/* Dot 3: Orbit 236 (260 + 236 = 496) */}
          <g
            className="spin"
            style={
              {
                "--t": "44s",
                transformBox: "view-box",
                transformOrigin: "260px 260px",
              } as React.CSSProperties
            }
          >
            <circle cx="496" cy="260" r="7" fill="#b79bff" />
          </g>
        </svg>

        {/* Core glowing logo circle */}
        <div className="core">
          <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="4" />
            <path
              d="M8 20a12 12 0 0 1 12-12M32 20a12 12 0 0 1-12 12"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Bobbing glass chip nodes */}
        {orbitNodes.map((node) => (
          <div
            key={node.label}
            className={`nd ${Number.parseInt(node.x, 10) > 50 ? "nd-right" : ""}`}
            style={
              {
                "--x": node.x,
                "--y": node.y,
                "--c": node.color,
                animationDelay: node.delay,
              } as React.CSSProperties
            }
          >
            {node.label}
          </div>
        ))}
      </div>
    );
  }
);
