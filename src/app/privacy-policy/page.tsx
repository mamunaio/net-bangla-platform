import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { legalPagesContent } from "@/content/legal";
import { siteConfig } from "@/content/site";

const policy = legalPagesContent.privacy;
const path = "/privacy-policy";
const description = "Learn how Net Bangla Limited handles personal information, how it is used and protected, and how to contact us about your data.";

export const metadata: Metadata = {
  title: "Privacy Policy | Net Bangla Ltd",
  description,
  alternates: { canonical: path },
  openGraph: { title: "Privacy Policy | Net Bangla Ltd", description, url: path, siteName: siteConfig.name, type: "website" },
};

export default function PrivacyPolicyPage() {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880")}`;

  return (
    <main id="privacy-policy-page" className="cx-page">
      <PageHero
        titlePrefix="Privacy"
        titleHighlight="Policy"
        description={description}
        breadcrumbs={[{ label: policy.title }]}
      />

      <div className="cx-section cx-section-alt">
        <div className="cx-wrap cx-legal">
          <aside className="cx-legal-toc">
            <nav aria-label="Privacy policy contents">
              <h2>On this page</h2>
              <ul>
                {policy.sections.map(({ id, heading }) => (
                  <li key={id}><a href={`#${id}`}>{heading}</a></li>
                ))}
                <li><a href="#privacy-contact">Contact us</a></li>
              </ul>
            </nav>
          </aside>

          <article className="cx-legal-body">
            <p className="cx-legal-date">Policy date <time dateTime="2025-11-26">{policy.lastUpdated}</time></p>
            <div className="cx-legal-sections">
              {policy.sections.map(({ id, heading, content, details }) => (
                <section key={id} id={id} className="cx-legal-section" aria-labelledby={`${id}-title`}>
                  <h2 id={`${id}-title`}>{heading}</h2>
                  <p>{content}</p>
                  {details && (
                    <ul className="cx-legal-list">
                      {details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  )}
                </section>
              ))}
              <section id="privacy-contact" className="cx-legal-section" aria-labelledby="privacy-contact-title">
                <h2 id="privacy-contact-title">Contact us</h2>
                <p>For questions about this policy or to make a request about your personal data, contact Net Bangla Limited.</p>
                <address className="cx-legal-address">
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                  <a href={phoneHref}>{siteConfig.phone}</a>
                  <span>{siteConfig.footer.locations[0].address}, Bangladesh</span>
                </address>
              </section>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
