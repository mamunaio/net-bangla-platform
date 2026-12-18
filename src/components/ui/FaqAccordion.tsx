"use client";

import { useId, useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  /** Kept for older callers; ignored. */
  accentColor?: string;
  className?: string;
}

export function FaqAccordion({ items, className = "" }: FaqAccordionProps) {
  const accordionId = useId();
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
    <div className={`cx-faq ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const id = `${accordionId}-faq-${index}`;

        return (
          <div key={index} className="cx-faq-item" data-open={isOpen || undefined}>
            <button
              type="button"
              onClick={() => toggle(index)}
              id={`${id}-button`}
              aria-expanded={isOpen}
              aria-controls={id}
              className="cx-faq-q"
            >
              <span>{item.question}</span>
              <span className="cx-faq-icon" aria-hidden="true">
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

            <div
              id={id}
              role="region"
              aria-labelledby={`${id}-button`}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className="faq-answer"
            >
              <div className="min-h-0 overflow-hidden">
                <p className="cx-faq-a">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
