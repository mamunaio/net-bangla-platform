"use client";

import { useEffect } from "react";

/**
 * Eases mouse-wheel scrolling of the page. Touch, keyboard and scrollbar
 * scrolling stay native, and nothing changes for reduced-motion users.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!query.matches) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    // Whether an element between the pointer and the page can scroll this way itself.
    const innerScroller = (start: EventTarget | null, deltaY: number) => {
      let node = start instanceof Element ? start : null;
      while (node && node !== document.body && node !== document.documentElement) {
        if (node instanceof HTMLDialogElement) return true;
        const { overflowY } = getComputedStyle(node);
        if ((overflowY === "auto" || overflowY === "scroll") && node.scrollHeight > node.clientHeight) {
          const atTop = node.scrollTop <= 0;
          const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
          if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const step = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: "instant" });
      frame = current === target ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.deltaX !== 0 && Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (innerScroller(event.target, event.deltaY)) return;
      event.preventDefault();
      if (!frame) current = target = window.scrollY;
      const delta = event.deltaMode === 1 ? event.deltaY * 40 : event.deltaMode === 2 ? event.deltaY * window.innerHeight : event.deltaY;
      target = Math.max(0, Math.min(maxScroll(), target + delta));
      if (!frame) frame = requestAnimationFrame(step);
    };

    // Keyboard, scrollbar and anchor jumps move the page directly: follow them.
    const onScroll = () => {
      if (!frame) current = target = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
