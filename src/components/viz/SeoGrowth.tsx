import React from "react";

const BAR_ITEMS = [
  { x: 30, height: 30 },
  { x: 66, height: 48 },
  { x: 102, height: 42 },
  { x: 138, height: 76 },
  { x: 174, height: 100 },
];

export function SeoGrowth({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 230 150"
      aria-hidden="true"
      fill="none"
    >
      {BAR_ITEMS.map((item, i) => (
        <rect
          key={i}
          className="vb"
          x={item.x}
          y={130 - item.height}
          width="24"
          height={item.height}
          rx="6"
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
      <polyline
        className="vl"
        points="42,92 78,74 114,80 150,44 186,18"
      />
      <circle className="pulse" cx="186" cy="18" r="5" fill="currentColor" />
    </svg>
  );
}
