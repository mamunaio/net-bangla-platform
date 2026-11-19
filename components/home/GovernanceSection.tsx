"use client";

import React from "react";

interface GovernanceSectionProps {
  onOpenCertificate: (cert: "basis" | "bacco") => void;
  onInquiry: (msg: string) => void;
}

export const GovernanceSection: React.FC<GovernanceSectionProps> = ({
  onOpenCertificate,
  onInquiry,
}) => {
  return (
    <section className="section container" id="governance" aria-labelledby="governance-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Governance &amp; industry connections</p>
          <h2 id="governance-title">
            A foundation<br />of accountability.
          </h2>
        </div>
      </div>

      <div className="credential-grid">
        {/* 1. BTRC */}
        <a
          className="card credential cursor-pointer"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onInquiry("Please share your BTRC regulatory registration information.");
          }}
        >
          <div>
            <h3>BTRC</h3>
            <p>Regulatory registration</p>
          </div>
          <span className="icon-button" aria-hidden="true">
            <svg className="icon">
              <use href="#i-next" />
            </svg>
          </span>
        </a>

        {/* 2. BASIS */}
        <button
          type="button"
          className="card credential cursor-pointer"
          onClick={() => onOpenCertificate("basis")}
        >
          <span>
            <strong>BASIS</strong>
            <span className="credential-description">Industry membership</span>
          </span>
          <span className="icon-button" aria-hidden="true">
            <svg className="icon">
              <use href="#i-next" />
            </svg>
          </span>
        </button>

        {/* 3. BACCO */}
        <button
          type="button"
          className="card credential cursor-pointer"
          onClick={() => onOpenCertificate("bacco")}
        >
          <span>
            <strong>BACCO</strong>
            <span className="credential-description">Industry membership</span>
          </span>
          <span className="icon-button" aria-hidden="true">
            <svg className="icon">
              <use href="#i-next" />
            </svg>
          </span>
        </button>
      </div>

      <a
        className="text-link compliance-link cursor-pointer"
        href="#contact"
        onClick={(e) => {
          e.preventDefault();
          onInquiry("I would like to request your compliance information and membership documents.");
        }}
      >
        Request compliance information{" "}
        <svg className="icon" aria-hidden="true">
          <use href="#i-arrow" />
        </svg>
      </a>
    </section>
  );
};
