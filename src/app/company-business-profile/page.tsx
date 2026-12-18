import type { Metadata } from "next";
import Link from "next/link";

import { ArrowUpRight, Download, FileText } from "lucide-react";
import { divisionIcon } from "@/components/corporate/divisionIcons";
import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { divisionsData } from "@/content/services";
import { siteConfig } from "@/content/site";

const path = "/company-business-profile";
const pdf = siteConfig.header.cta.href;
const title = "Company Business Profile | Net Bangla Ltd";
const description = "Explore Net Bangla Limited’s outsourcing and technology services, company credentials, and downloadable business profile.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

const profileQuestions = [
  { question: "What does the company profile cover?", answer: "The company profile introduces Net Bangla Limited and its business and technology services. This page also links to the individual service divisions and published credentials." },
  { question: "How can I save a copy of the profile?", answer: "Use Download PDF in the company profile section to save the 2025 edition. Use Open PDF to open the same document in a new tab." },
  { question: "How can I ask about a service or request more information?", answer: "Use Contact us to send an enquiry. Tell us which service or company information you need so our team can follow up." },
];

export default function CompanyBusinessProfilePage() {
  return (
    <main id="business-profile-page" className="cx-page">
      <PageHero
        titlePrefix="Company"
        titleHighlight="Business Profile"
        description={description}
        breadcrumbs={[{ label: "Business Profile" }]}
        primaryCta={{ label: "Preview business profile", href: "#profile-document" }}
        secondaryCta={{ label: "Discuss your project", href: "/sales-enquiry" }}
      />

      <section id="profile-document" className="cx-section cx-section-alt" aria-labelledby="profile-document-title">
        <div className="cx-wrap">
          <div className="cx-doc">
            <div className="cx-doc-head">
              <div className="cx-doc-name">
                <span className="cx-card-icon"><FileText aria-hidden="true" /></span>
                <div>
                  <h2 id="profile-document-title">2025 Company Profile</h2>
                  <p>PDF · 3 MB</p>
                </div>
              </div>
              <div className="cx-btn-row cx-doc-actions">
                <a href={pdf} target="_blank" rel="noopener noreferrer" className="cx-btn cx-btn-outline">Open PDF <ArrowUpRight aria-hidden="true" /></a>
                <a href={pdf} download className="cx-btn cx-btn-primary">Download PDF <Download aria-hidden="true" /></a>
              </div>
            </div>
            <iframe title="Net Bangla Limited 2025 Company Profile PDF" src={pdf} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="cx-section" aria-labelledby="profile-services-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Services</span>
              <h2 id="profile-services-title" className="cx-title">Explore our <em>services.</em></h2>
            </div>
          </div>
          <ul className="cx-cards">
            {divisionsData.map(({ slug, title, description }) => {
              const Icon = divisionIcon(slug);
              return (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="cx-card cx-cap">
                    <span className="cx-card-icon"><Icon aria-hidden="true" /></span>
                    <h3>{title} <ArrowUpRight aria-hidden="true" className="cx-inline-arrow" /></h3>
                    <p>{description}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Stats heading="Our achievements" />

      <section className="cx-section" aria-labelledby="profile-credentials-title">
        <div className="cx-wrap">
          <div className="cx-help-card">
            <div>
              <h2 id="profile-credentials-title">Registration and memberships</h2>
              <p>View our BTRC call center and BPO registration and our BASIS and BACCO membership documents.</p>
            </div>
            <Button href="/our-certification" variant="ghost">View credentials</Button>
          </div>
        </div>
      </section>

      <section className="cx-section cx-section-alt" aria-labelledby="profile-faq-title">
        <div className="cx-wrap cx-narrow">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">FAQ</span>
              <h2 id="profile-faq-title" className="cx-title">Frequently asked <em>questions.</em></h2>
            </div>
          </div>
          <FaqAccordion items={profileQuestions} />
          <div className="cx-help-card">
            <p>Need more information about our company or services?</p>
            <Button href="/contact" variant="white">Contact us</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
