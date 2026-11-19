"use client";

import React, { useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "The comprehensive support provided by Net Bangla Limited covers our Telecom Surveys, Data Entry, R&D, and VAS Projects.",
    name: "ROBI Axiata Limited",
    area: "Telecom operations",
  },
  {
    quote:
      "We engaged Net Bangla Limited for essential Data Analysis services to optimize our telecom performance here in Hong Kong.",
    name: "Asia Telecom",
    area: "Data analysis",
  },
  {
    quote: "Net Bangla Limited has been a valuable partner for Tabriz Trade Link.",
    name: "Tabriz Trade Link",
    area: "IT & digital support",
  },
];

export const TestimonialsSection: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);

  const handlePrev = () => {
    setQuoteIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setQuoteIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const first = TESTIMONIALS[quoteIndex];
  const second = TESTIMONIALS[(quoteIndex + 1) % TESTIMONIALS.length];

  return (
    <section className="section container testimonials" aria-labelledby="testimonial-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Client perspectives</p>
          <h2 id="testimonial-title">
            Partnerships,<br />in their words.
          </h2>
        </div>
        <div className="carousel-controls">
          <button
            type="button"
            className="icon-button cursor-pointer"
            onClick={handlePrev}
            aria-label="Previous client perspectives"
          >
            <svg className="icon flip" aria-hidden="true">
              <use href="#i-next" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-button cursor-pointer"
            onClick={handleNext}
            aria-label="Next client perspectives"
          >
            <svg className="icon" aria-hidden="true">
              <use href="#i-next" />
            </svg>
          </button>
        </div>
      </div>

      <div className="quote-grid" id="quote-grid">
        <figure className="card quote-card">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <blockquote>{first.quote}</blockquote>
          <figcaption>
            <strong>{first.name}</strong>
            <span>{first.area}</span>
          </figcaption>
        </figure>

        <figure className="card quote-card">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>
          <blockquote>{second.quote}</blockquote>
          <figcaption>
            <strong>{second.name}</strong>
            <span>{second.area}</span>
          </figcaption>
        </figure>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {first.name} and {second.name}.
      </p>
    </section>
  );
};
