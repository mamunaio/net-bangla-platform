"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ServiceDetailsSection({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    function openLinkedService() {
      const slug = window.location.hash.slice(1);
      if (!slug) return;

      const cards = section.current?.querySelectorAll<HTMLDetailsElement>("details[id]");
      const card = cards && Array.from(cards).find((item) => item.id === slug);
      if (card) card.open = true;
    }

    const navigation = (window as Window & { navigation?: EventTarget }).navigation;
    const frame = window.requestAnimationFrame(openLinkedService);
    window.addEventListener("hashchange", openLinkedService);
    navigation?.addEventListener("currententrychange", openLinkedService);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openLinkedService);
      navigation?.removeEventListener("currententrychange", openLinkedService);
    };
  }, []);

  return (
    <section
      ref={section}
      id="division-services"
      className="services-section scroll-mt-24 border-t border-[var(--line)]"
    >
      {children}
    </section>
  );
}
