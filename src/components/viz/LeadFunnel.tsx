import React from "react";

const DROP_POINTS = [44, 72, 100, 130, 160, 188];

export function LeadFunnel({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 230 150"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M26 16H204L140 98V136H90V98Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeOpacity="0.5"
      />
      {DROP_POINTS.map((x, i) => (
        <circle
          key={i}
          className="dp"
          cx={x}
          cy="24"
          r="4.5"
          style={
            {
              "--x": `${115 - x}px`,
              animationDelay: `${i * 0.45}s`,
            } as React.CSSProperties
          }
        />
      ))}
      <circle className="pulse" cx="115" cy="140" r="5" fill="currentColor" />
    </svg>
  );
}
