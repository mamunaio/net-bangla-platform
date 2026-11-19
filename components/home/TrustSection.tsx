"use client";

import React from "react";

interface TrustSectionProps {
  onDownloadProfile: () => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ onDownloadProfile }) => {
  return (
    <section className="section container" id="company" aria-labelledby="company-title">
      <div className="card company-card">
        <div className="company-copy">
          <p className="eyebrow">Your long-term partner</p>
          <h2 id="company-title">
            Built on trust.<br />Focused on progress.
          </h2>
          <p>
            Dedicated talent, accountable delivery and technology shaped around your business.
          </p>

          <dl className="values">
            <div>
              <dt>Reliability</dt>
              <dd>Consistent service and dependable delivery.</dd>
            </div>
            <div>
              <dt>Continuous innovation</dt>
              <dd>Modern tools and smarter ways to work.</dd>
            </div>
            <div>
              <dt>Quality governance</dt>
              <dd>Structured processes for secure, high-quality delivery.</dd>
            </div>
          </dl>

          <button
            type="button"
            className="button button-dark cursor-pointer"
            onClick={onDownloadProfile}
          >
            Meet Net Bangla{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-download" />
            </svg>
          </button>
        </div>

        <div className="company-images">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="company-main"
            src="/home/meeting-main.jpg"
            alt="Business team sharing ideas in a meeting"
            width={2000}
            height={1333}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="company-inset"
            src="/home/meeting-inset.jpg"
            alt="Customer service specialists at work"
            width={2000}
            height={1500}
          />
        </div>
      </div>
    </section>
  );
};
