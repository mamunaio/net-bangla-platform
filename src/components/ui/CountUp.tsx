"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Shows the real figure at all times except for a short count when it first
 * scrolls into view. The count starts halfway, so the figure is never 0.
 */
export function CountUp({
  end,
  suffix = "",
  duration = 1200,
  className = "",
}: CountUpProps) {
  const [value, setValue] = useState(end);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let finish: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const from = Math.ceil(end / 2);
        let start: number | undefined;
        const step = (now: number) => {
          // The first frame's own clock is the start, so progress is never negative.
          start ??= now;
          const progress = Math.min(1, (now - start) / duration);
          setValue(Math.round(from + (end - from) * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
        // Frames stop in a background tab; the timer still leaves the real figure.
        finish = setTimeout(() => {
          cancelAnimationFrame(frame);
          setValue(end);
        }, duration + 200);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(finish);
    };
  }, [end, duration]);

  return (
    <b ref={elementRef} className={className}>
      {String(value).padStart(2, "0")}{suffix}
    </b>
  );
}
