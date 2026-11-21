"use client";

import React, { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}

/**
 * Progressive enhancement Reveal wrapper.
 * By default with no JS, children are completely visible.
 * Once mounted and IntersectionObserver fires, the smooth .in animation activates.
 */
export function Reveal({
  children,
  className = "",
  threshold = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Mark document as JS ready so CSS reveal takes effect smoothly
    document.documentElement.classList.add("js");

    const element = ref.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      element.classList.add("in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  return (
    <div ref={ref} className={`rv ${className}`}>
      {children}
    </div>
  );
}
