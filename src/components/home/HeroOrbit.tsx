"use client";

import { useEffect, useRef } from "react";
import { OrbitVisual } from "./OrbitVisual";

const tiltQuery = "(min-width: 981px) and (hover: hover) and (prefers-reduced-motion: no-preference)";

/** Orbit graphic with a light pointer tilt on large screens. */
export function HeroOrbit() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orb = orbRef.current;
    const section = orb?.closest("section");
    if (!orb || !section) return;

    const media = window.matchMedia(tiltQuery);
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      orb.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    };

    const handleMove = (event: PointerEvent) => {
      if (!media.matches) return;
      const rect = section.getBoundingClientRect();
      x = (event.clientX - rect.left) / rect.width - 0.5;
      y = (event.clientY - rect.top) / rect.height - 0.5;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      orb.style.transform = "";
    };

    section.addEventListener("pointermove", handleMove);
    section.addEventListener("pointerleave", reset);
    media.addEventListener("change", reset);
    return () => {
      section.removeEventListener("pointermove", handleMove);
      section.removeEventListener("pointerleave", reset);
      media.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return <OrbitVisual ref={orbRef} />;
}
