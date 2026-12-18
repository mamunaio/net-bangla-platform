import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  id?: string;
}

/** A plain white panel with a hairline border (the name is historical). */
export function GlassCard({ children, className = "", style, onClick, id }: GlassCardProps) {
  return (
    <div id={id} onClick={onClick} style={style} className={`cx-panel ${className}`}>
      {children}
    </div>
  );
}
