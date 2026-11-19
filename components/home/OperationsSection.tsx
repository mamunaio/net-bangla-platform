import React from "react";

export const OperationsSection: React.FC = () => {
  return (
    <section className="section container" id="operations" aria-labelledby="operations-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Built for operational reliability</p>
          <h2 id="operations-title">
            Ready for<br />enterprise scale.
          </h2>
        </div>
        <p className="section-intro">
          Dedicated infrastructure, accountable teams and connected service delivery.
        </p>
      </div>

      <div className="operations-grid">
        <figure className="card facility-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="facility-image"
            src="/home/operations-workstations.jpg"
            alt="Open-plan operations workspace"
            width={550}
            height={245}
          />
          <figcaption>
            <h3>400+ workstations.</h3>
            <p>Aftabnagar, Dhaka</p>
          </figcaption>
        </figure>

        <div className="card confidence-card">
          <h3>Confidence, built in.</h3>
          <div className="principle-list">
            <div className="principle">
              <svg className="icon" aria-hidden="true">
                <use href="#i-shield" />
              </svg>
              <div>
                <h4>Governance &amp; confidentiality</h4>
                <p>NDA-led confidentiality to protect your information.</p>
              </div>
            </div>

            <div className="principle">
              <svg className="icon" aria-hidden="true">
                <use href="#i-users" />
              </svg>
              <div>
                <h4>Dedicated supervision</h4>
                <p>Managed delivery teams for consistent, quality operations.</p>
              </div>
            </div>

            <div className="principle">
              <svg className="icon" aria-hidden="true">
                <use href="#i-layers" />
              </svg>
              <div>
                <h4>Operational continuity</h4>
                <p>Resilient infrastructure and structured service delivery.</p>
              </div>
            </div>
          </div>

          <a className="button button-soft" href="#facility">
            Explore our facility{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
