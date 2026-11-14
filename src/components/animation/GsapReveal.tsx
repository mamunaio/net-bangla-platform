"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface GsapRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const GsapReveal: React.FC<GsapRevealProps> = ({
  children,
  className = "",
  delay = 0,
  yOffset = 16,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Guard unsupported environment
    if (typeof window === "undefined") return;

    // Guard prefers-reduced-motion
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Guard missing IntersectionObserver API
    if (typeof window.IntersectionObserver !== "function") {
      return;
    }

    let observer: IntersectionObserver | null = null;
    let activeTween: gsap.core.Tween | null = null;

    try {
      // Check if already in viewport on mount
      const rect = el.getBoundingClientRect();
      const inViewOnMount = rect.top < window.innerHeight && rect.bottom > 0;

      if (inViewOnMount) {
        activeTween = gsap.fromTo(
          el,
          { opacity: 0.9, y: 4 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            delay: delay * 0.3,
            ease: "power2.out",
            clearProps: "all",
            onComplete: () => {
              if (el) {
                el.style.opacity = "1";
                el.style.transform = "none";
              }
            },
          }
        );
      } else {
        // Construct observer FIRST before touching styles/visibility
        observer = new IntersectionObserver(
          (entries) => {
            try {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  try {
                    if (activeTween) {
                      activeTween.kill();
                    }
                    activeTween = gsap.to(el, {
                      opacity: 1,
                      y: 0,
                      duration: 0.45,
                      delay: delay,
                      ease: "power2.out",
                      clearProps: "all",
                      onComplete: () => {
                        if (el) {
                          el.style.opacity = "1";
                          el.style.transform = "none";
                        }
                      },
                    });
                  } catch {
                    // Fallback if tween construction fails
                    if (el) {
                      el.style.opacity = "1";
                      el.style.transform = "none";
                    }
                  }
                  observer?.unobserve(entry.target);
                }
              });
            } catch (callbackErr) {
              // Catch any unexpected callback failure and restore full visibility
              console.warn("GsapReveal observer callback fallback:", callbackErr);
              if (el) {
                el.style.opacity = "1";
                el.style.transform = "none";
              }
              if (observer) {
                observer.disconnect();
                observer = null;
              }
            }
          },
          { threshold: 0.01, rootMargin: "0px 0px 150px 0px" }
        );

        observer.observe(el);

        // Safely set hidden state only after observer is successfully constructed and observing
        gsap.set(el, { opacity: 0, y: yOffset });
      }
    } catch (err) {
      // Initialization failure fallback: restore full visibility immediately
      console.warn("GsapReveal initialization fallback:", err);
      if (el) {
        el.style.opacity = "1";
        el.style.transform = "none";
      }
    }

    // Cleanup on unmount or route change
    return () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (activeTween) {
        activeTween.kill();
        activeTween = null;
      }
      // Revert inline styles so unmounted or re-rendered content is never stuck hidden
      if (el) {
        el.style.opacity = "";
        el.style.transform = "";
      }
    };
  }, [delay, yOffset]);

  return (
    <div ref={containerRef} className={`w-full ${className}`}>
      {children}
    </div>
  );
};
