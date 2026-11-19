"use client";

import React from "react";

interface HeroSectionProps {
  onDownloadProfile: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onDownloadProfile }) => {
  return (
    <>
      <section className="hero container" aria-labelledby="hero-title">
        <p className="eyebrow">Business outsourcing &amp; technology</p>
        <h1 id="hero-title">
          <span>Empowering businesses.</span>
          <span>With expert</span>
          <span>outsourcing.</span>
        </h1>
        <p className="hero-description">
          Connected people, processes and technology to help<br className="desktop-break" /> your business operate better and grow.
        </p>
        <div className="button-row">
          <a className="button button-dark" href="#contact">
            Schedule a meeting{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
          <button
            type="button"
            className="button button-soft cursor-pointer"
            onClick={onDownloadProfile}
          >
            View business profile
          </button>
        </div>
        <p className="hero-note">Bangladesh roots. Global delivery.</p>
      </section>

      <div className="ecosystem container" aria-label="Industry and technology connections">
        <p className="eyebrow">Industry &amp; technology connections</p>
        <div className="ecosystem-logos">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/home/basis-logo.png"
            width={120}
            height={44}
            alt="BASIS"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/home/bacco-logo.png"
            width={120}
            height={44}
            alt="BACCO"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/home/infobip-logo.webp"
            width={120}
            height={44}
            alt="infobip"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/home/serimag-logo.webp"
            width={120}
            height={44}
            alt="Serimag"
          />
        </div>
      </div>
    </>
  );
};
