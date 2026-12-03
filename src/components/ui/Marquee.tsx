import React from "react";

interface MarqueeProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
}

export function Marquee({
  id,
  children,
  className = "",
  reverse = false,
  pauseOnHover = true,
}: MarqueeProps) {
  return (
    <div
      id={id}
      className={`mq ${reverse ? "r" : ""} ${pauseOnHover ? "hover:[&>div]:[animation-play-state:paused]" : ""} ${className}`}
    >
      <div className="flex gap-[18px] w-max py-[18px]">
        {children}
        <div aria-hidden="true" className="mq-copy contents">{children}</div>
      </div>
    </div>
  );
}
