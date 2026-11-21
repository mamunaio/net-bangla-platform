import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  id?: string;
}

export function GlassCard({
  children,
  className = "",
  style,
  onClick,
  id,
}: GlassCardProps) {
  return (
    <div
      id={id}
      onClick={onClick}
      style={style}
      className={`gl rounded-[30px] border border-[var(--line)] bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] backdrop-blur-[12px] ${className}`}
    >
      {children}
    </div>
  );
}
