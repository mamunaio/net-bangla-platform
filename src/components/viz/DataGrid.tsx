import React from "react";

export function DataGrid({ className }: { className?: string }) {
  const cells = Array.from({ length: 32 }, (_, i) => {
    const row = Math.floor(i / 8);
    const col = i % 8;
    const delay = (((i * 7) % 13) * 0.2).toFixed(2);
    return {
      x: 20 + col * 25,
      y: 16 + row * 30,
      delay: `${delay}s`,
    };
  });

  return (
    <svg
      className={className}
      viewBox="0 0 230 150"
      aria-hidden="true"
      fill="none"
    >
      {cells.map((cell, i) => (
        <rect
          key={i}
          className="cell"
          x={cell.x}
          y={cell.y}
          width="20"
          height="22"
          rx="6"
          style={{ "--d": cell.delay } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}
