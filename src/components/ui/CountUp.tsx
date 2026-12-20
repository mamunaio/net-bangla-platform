"use client";

import React, { useEffect, useRef, useState } from "react";

interface CountUpProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Hydration-safe counter.
 * Renders the final target value in the server HTML for screen readers and no-JS.
 * When scrolled into view, smoothly counts up from 0 once.
 */
export function CountUp({
  end,
  suffix = "",
  duration = 1600,
  className = "",
}: CountUpProps) {
  const [displayValue, setDisplayValue] = useState<number>(end);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Start with 0 once mounted in browser
    setDisplayValue(0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            observer.unobserve(entry.target);

            const startTime = performance.now();
            let animationFrameId: number;

            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime;
              const progress = Math.min(1, elapsed / duration);
              // Ease-out cubic: 1 - (1 - k)^3
              const eased = 1 - Math.pow(1 - progress, 3);
              const currentVal = Math.round(end * eased);

              setDisplayValue(currentVal);

              if (progress < 1) {
                animationFrameId = requestAnimationFrame(animate);
              } else {
                setDisplayValue(end);
              }
            };

            animationFrameId = requestAnimationFrame(animate);

            return () => {
              cancelAnimationFrame(animationFrameId);
            };
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [end, duration, hasAnimated]);

  return (
    <b ref={elementRef} className={className} data-n={end} data-s={suffix}>
      {String(displayValue).padStart(2, "0")}
      {hasAnimated && displayValue === end ? suffix : !hasAnimated ? suffix : ""}
    </b>
  );
}
