import React from "react";

const ORBITS = [
  { r: 26, duration: "6s", dotRadius: 5 },
  { r: 48, duration: "10s", dotRadius: 4.4 },
  { r: 70, duration: "14s", dotRadius: 3.8 },
];

export function MarketingOrbits({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 230 150"
      aria-hidden="true"
      fill="none"
    >
      {ORBITS.map((item, i) => (
        <React.Fragment key={i}>
          <circle className="orbit" cx="115" cy="75" r={item.r} />
          <g
            className="spin"
            style={
              {
                "--t": item.duration,
                transformBox: "view-box",
                transformOrigin: "115px 75px",
              } as React.CSSProperties
            }
          >
            <circle cx={115 + item.r} cy="75" r={item.dotRadius} fill="currentColor" />
          </g>
        </React.Fragment>
      ))}
      <circle className="pulse" cx="115" cy="75" r="9" fill="currentColor" />
    </svg>
  );
}
