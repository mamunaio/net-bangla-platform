"use client";

import React from "react";

interface FacilitySectionProps {
  onScheduleVisit: () => void;
}

export const FacilitySection: React.FC<FacilitySectionProps> = ({ onScheduleVisit }) => {
  return (
    <section className="section container facility-section" id="facility" aria-labelledby="facility-title">
      <div className="centered-heading">
        <p className="eyebrow">Inside Net Bangla</p>
        <h2 id="facility-title">
          See the people.<br />Experience the operation.
        </h2>
        <p>An inside look at our BPO and contact center facility in Aftabnagar, Dhaka.</p>
      </div>

      <a
        className="video-preview group"
        href="https://www.youtube.com/watch?v=DU1KdB1n12E"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Watch Net Bangla's facility tour on YouTube, opens in a new tab"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/home/video-thumb.jpg"
          alt="Net Bangla Limited corporate film preview"
          width={1280}
          height={720}
        />
        <span className="video-scrim" />
        <span className="play-button">
          <svg className="icon" aria-hidden="true">
            <use href="#i-play" />
          </svg>
        </span>
        <span className="video-caption">
          Net Bangla · Facility tour <small>Watch on YouTube</small>
        </span>
        <span className="video-duration">2:24</span>
      </a>

      <div className="video-capabilities">
        <span>
          <svg className="icon" aria-hidden="true">
            <use href="#i-headset" />
          </svg>
          BPO &amp; Contact Center
        </span>
        <span>
          <svg className="icon" aria-hidden="true">
            <use href="#i-layers" />
          </svg>
          IT &amp; Data Infrastructure
        </span>
        <span>
          <svg className="icon" aria-hidden="true">
            <use href="#i-users" />
          </svg>
          Multi-sector Delivery
        </span>
      </div>

      <a
        href="#contact"
        className="button button-dark"
        onClick={(e) => {
          e.preventDefault();
          onScheduleVisit();
        }}
      >
        Schedule a facility visit{" "}
        <svg className="icon" aria-hidden="true">
          <use href="#i-arrow" />
        </svg>
      </a>
    </section>
  );
};
