"use client";

import React from "react";

interface DeliverySectionProps {
  onOpenService: (key: string) => void;
}

export const DeliverySection: React.FC<DeliverySectionProps> = ({ onOpenService }) => {
  return (
    <section className="section container" aria-labelledby="support-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">How we support your business</p>
          <h2 id="support-title">
            A stronger foundation<br />for sustainable growth.
          </h2>
        </div>
      </div>

      <div className="support-grid">
        <article className="card support-card">
          <svg className="icon" aria-hidden="true">
            <use href="#i-headset" />
          </svg>
          <h3>
            Omnichannel<br />customer care
          </h3>
          <p>Support across voice, chat, email and connected customer channels.</p>
          <button
            type="button"
            className="text-link cursor-pointer"
            onClick={() => onOpenService("cx")}
          >
            Explore customer care{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </button>
        </article>

        <article className="card support-card">
          <svg className="icon" aria-hidden="true">
            <use href="#i-layers" />
          </svg>
          <h3>
            Quality &amp;<br />confidentiality
          </h3>
          <p>Clear supervision, quality processes and confidentiality-led delivery.</p>
          <a className="text-link" href="#governance">
            Our credentials{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </article>

        <article className="card support-card">
          <svg className="icon" aria-hidden="true">
            <use href="#i-users" />
          </svg>
          <h3>
            Dedicated<br />specialist teams
          </h3>
          <p>Focused teams aligned with your workflows, goals and service needs.</p>
          <a className="text-link" href="#contact">
            Discuss your team{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </article>
      </div>

      <div className="card delivery-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/home/delivery-specialists.jpg"
          alt="Contact center specialists handling customer conversations"
          width={2000}
          height={1500}
        />
        <div className="delivery-copy">
          <p className="eyebrow">Dedicated delivery</p>
          <h2>
            Every conversation.<br />Carefully managed.
          </h2>
          <p>
            Customer service and business support backed by trained teams and dedicated supervision.
          </p>
          <div className="tags">
            <span>Omnichannel support</span>
            <span>Dedicated talent</span>
            <span>Quality oversight</span>
          </div>
          <button
            type="button"
            className="button button-dark cursor-pointer"
            onClick={() => onOpenService("cx")}
          >
            Explore BPO solutions{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </button>
          <a href="tel:+8801970711632" className="phone-link">
            <svg className="icon" aria-hidden="true">
              <use href="#i-phone" />
            </svg>
            +88 01970 711632
          </a>
        </div>
      </div>
    </section>
  );
};
