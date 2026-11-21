import React from "react";

const WAVE_HEIGHTS = [20, 44, 28, 60, 36, 72, 24, 24, 72, 36, 60, 28, 44, 20];

export function ContactWaves({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 230 150"
      aria-hidden="true"
      fill="none"
    >
      <g transform="translate(115 75)">
        <circle className="rg" r="12" />
        <circle className="rg" r="12" style={{ animationDelay: "1.05s" }} />
        <circle className="rg" r="12" style={{ animationDelay: "2.1s" }} />
        <circle r="8" fill="currentColor" />
      </g>
      {WAVE_HEIGHTS.map((height, i) => {
        const yOffset = height / 2;
        return (
          <rect
            key={i}
            className="wv"
            x={14 + i * 15}
            y={75 - yOffset}
            width="4"
            height={height}
            rx="2"
            style={{ animationDelay: `${i * 0.11}s` }}
          />
        );
      })}
    </svg>
  );
}
