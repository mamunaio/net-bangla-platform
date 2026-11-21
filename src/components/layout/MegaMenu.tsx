"use client";

import React, { useRef, useState, useCallback } from "react";
import Link from "next/link";
import { megaMenuData } from "@/content/services";
import { ContactWaves } from "@/components/viz/ContactWaves";
import { LeadFunnel } from "@/components/viz/LeadFunnel";
import { SeoGrowth } from "@/components/viz/SeoGrowth";
import { MarketingOrbits } from "@/components/viz/MarketingOrbits";
import { DataGrid } from "@/components/viz/DataGrid";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile?: boolean;
}

export function MegaMenu({ isOpen, onClose, isMobile = false }: MegaMenuProps) {
  const [activeDivisionIndex, setActiveDivisionIndex] = useState(0);
  const megaRef = useRef<HTMLDivElement>(null);

  // Spotlight mouse effect
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!megaRef.current) return;
    const rect = megaRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    megaRef.current.style.setProperty("--mx", `${mx}px`);
    megaRef.current.style.setProperty("--my", `${my}px`);
  }, []);

  const renderViz = (vizType: string) => {
    switch (vizType) {
      case "waves":
        return <ContactWaves className="viz" />;
      case "funnel":
        return <LeadFunnel className="viz" />;
      case "growth":
        return <SeoGrowth className="viz" />;
      case "orbits":
        return <MarketingOrbits className="viz" />;
      case "grid":
        return <DataGrid className="viz" />;
      default:
        return null;
    }
  };

  if (isMobile) {
    if (!isOpen) return null;
    return (
      <div className="mega-mobile mt-3 rounded-2xl bg-[#070d26] border border-[rgba(255,255,255,0.09)] p-4 text-[#f3f6ff]">
        <div className="flex flex-col gap-2">
          {megaMenuData.divisions.map((div, i) => (
            <div key={div.id} className="border-b border-[rgba(255,255,255,0.06)] pb-3">
              <button
                type="button"
                onClick={() =>
                  setActiveDivisionIndex(activeDivisionIndex === i ? -1 : i)
                }
                className="w-full flex items-center justify-between py-2 text-left font-display font-semibold text-lg"
                style={{ color: activeDivisionIndex === i ? div.color : "#cfd8f5" }}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: div.color }}
                  />
                  {div.title}
                </span>
                <span className="text-xs text-[var(--p-mute)] bg-[rgba(255,255,255,0.06)] px-2 py-0.5 rounded-full">
                  {div.services.length}
                </span>
              </button>
              {activeDivisionIndex === i && (
                <div className="pl-4 pt-2 pb-1 space-y-2">
                  <p className="text-xs text-[#8f9cc8] mb-2">{div.description}</p>
                  <ul className="space-y-1.5">
                    {div.services.map((svc) => (
                      <li key={svc}>
                        <Link
                          href={`/services/${div.id}#${svc.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                          prefetch={false}
                          onClick={onClose}
                          className="text-sm text-[#dde4ff] hover:text-white flex items-center justify-between py-1"
                        >
                          {svc}
                          <svg
                            className="w-3.5 h-3.5 opacity-60"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M7 17 17 7M8 7h9v9" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.08)] text-xs text-[#8f9cc8]">
          <p className="mb-2">
            <b className="text-white">AI Automation</b> – agents that take over repetitive support.
          </p>
          <div className="flex gap-2">
            <Link
              href="/#contact"
              onClick={onClose}
              className="px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.2)] text-white text-xs"
            >
              See how it works
            </Link>
            <Link
              href="/#contact"
              onClick={onClose}
              className="px-3 py-1.5 rounded-full bg-white text-[#070d26] font-semibold text-xs"
            >
              Consultation
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={megaRef}
      id="mega"
      role="region"
      aria-label="Services Mega Menu"
      onMouseMove={handleMouseMove}
      className={`mega ${isOpen ? "open" : ""}`}
      style={{ pointerEvents: isOpen ? "auto" : "none" }}
    >
      <div className="menu">
        {/* Left Column: Division List */}
        <div className="list">
          {megaMenuData.divisions.map((division, i) => {
            const isActive = activeDivisionIndex === i;
            return (
              <div
                key={division.id}
                className={`dv ${isActive ? "active" : ""}`}
                style={{ "--c": division.color } as React.CSSProperties}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveDivisionIndex(i)}
                  onFocus={() => setActiveDivisionIndex(i)}
                  onClick={() => setActiveDivisionIndex(i)}
                  aria-expanded={isActive}
                >
                  <i />
                  <span>{division.title}</span>
                  <small>{division.services.length}</small>
                </button>

                {/* Right Detail Pane */}
                <div
                  className="pane"
                  style={
                    {
                      "--c": division.color,
                    } as React.CSSProperties
                  }
                >
                  <div className="head">
                    <div>
                      <Link href={`/services/${division.id}`} onClick={onClose} className="hover:underline">
                        <h3 className="display">{division.title} ↗</h3>
                      </Link>
                      <p>{division.description}</p>
                    </div>
                    {renderViz(division.vizType)}
                  </div>

                  <ul className="svc">
                    {division.services.map((service, j) => (
                      <li
                        key={service}
                        style={{ "--i": j } as React.CSSProperties}
                      >
                        <Link
                          href={`/services/${division.id}#${service.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                          prefetch={false}
                          onClick={onClose}
                        >
                          {service}
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M7 17 17 7M8 7h9v9" />
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer announcement banner */}
      <div className="mfoot">
        <span className="new">New</span>
        <p>
          <b>AI Automation</b> – agents that take over repetitive support and outreach,
          trained on your playbook.
        </p>
        <Link href="/#contact" onClick={onClose} className="btn ghost">
          See how it works
        </Link>
        <Link href="/#contact" onClick={onClose} className="btn">
          Book a free consultation
        </Link>
      </div>
    </div>
  );
}
