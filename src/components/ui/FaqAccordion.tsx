"use client";

import React, { useState } from "react";
import { GlassCard } from "./GlassCard";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  accentColor?: string;
  className?: string;
}

export function FaqAccordion({
  items,
  accentColor = "#4d6bff",
  className = "",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // FAQPage JSON-LD schema for rich search results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={`space-y-3.5 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const id = `faq-${index}`;

        return (
          <GlassCard
            key={index}
            className={`transition-all duration-300 overflow-hidden ${
              isOpen ? "border-[rgba(255,255,255,0.2)] shadow-lg" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={id}
              className="w-full text-left p-6 flex items-center justify-between gap-4 font-display font-bold text-lg md:text-xl text-[#f1f4ff] hover:text-white transition-colors"
            >
              <span>{item.question}</span>
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center flex-none bg-[rgba(255,255,255,0.06)] transition-transform duration-300"
                style={{
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  color: isOpen ? accentColor : "inherit",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            {isOpen && (
              <div
                id={id}
                role="region"
                className="px-6 pb-6 pt-1 text-[var(--muted)] text-base md:text-lg leading-relaxed border-t border-[rgba(255,255,255,0.06)] mt-1 animate-fadeIn"
              >
                {item.answer}
              </div>
            )}
          </GlassCard>
        );
      })}
    </div>
  );
}
