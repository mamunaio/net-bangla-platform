import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { legalPagesContent } from "@/content/legal";
import { siteConfig } from "@/content/site";

const security = legalPagesContent.dataSecurity;
const path = "/data-security";
const title = "Data Security | Net Bangla Ltd";
const description = "Learn how Net Bangla approaches information security, client data handling, and business continuity for BPO, finance, and IT services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

export default function DataSecurityPage() {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880")}`;

  return (
    <main id="data-security-page" className="cx-page">
      <PageHero
        titlePrefix="Data"
        titleHighlight="Security"
        description={description}
        breadcrumbs={[{ label: security.title }]}
        primaryCta={{ label: "Report a security concern", href: "#security-contact" }}
      />

      <div className="cx-section cx-section-alt">
        <div className="cx-wrap cx-legal">
          <aside className="cx-legal-toc">
            <nav aria-label="Data security contents">
              <h2>On this page</h2>
              <ul>
                {security.sections.map(({ id, heading }) => (
                  <li key={id}><a href={`#${id}`}>{heading}</a></li>
                ))}
                <li><a href="#security-contact">Report a security concern</a></li>
              </ul>
            </nav>
          </aside>

          <article className="cx-legal-body">
            <div className="cx-legal-sections">
              {security.sections.map(({ id, heading, content }) => (
                <section key={id} id={id} className="cx-legal-section" aria-labelledby={`${id}-title`}>
                  <h2 id={`${id}-title`}>{heading}</h2>
                  <p>{content}</p>
                </section>
              ))}
              <section id="security-contact" className="cx-legal-section" aria-labelledby="security-contact-title">
                <h2 id="security-contact-title">Report a security concern</h2>
                <p>Contact us to raise a concern or ask about security requirements for your project. Include a short description and a way for our team to reach you.</p>
                <address className="cx-legal-address">
                  <a href={`mailto:${siteConfig.email}?subject=Security%20concern`}>{siteConfig.email}</a>
                  <a href={phoneHref}>{siteConfig.phone}</a>
                </address>
                <a href="/privacy-policy" className="cx-service-link">Read our Privacy Policy</a>
              </section>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
