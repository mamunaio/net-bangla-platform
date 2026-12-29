import type { Metadata } from "next";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { ClientLogos, credentialEntries } from "@/components/corporate/HomeSections";
import { CredentialGallery } from "@/components/corporate/CredentialGallery";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

const path = "/our-certification";
const title = "Our Certifications | Net Bangla Ltd";
const description = "View Net Bangla Limited’s BTRC call center and BPO registration and its published BASIS, BACCO and BSREA membership certificates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

export default function OurCertificationPage() {
  return (
    <main id="certifications-page" className="cx-page">
      <PageHero
        titlePrefix="Our"
        titleHighlight="certifications"
        description={description}
        breadcrumbs={[{ label: "Our Certifications" }]}
        primaryCta={{ label: "View documents", href: "#credential-documents" }}
        secondaryCta={{ label: "Request documentation", href: "#credential-enquiry" }}
      />

      <ClientLogos />

      <section id="credential-documents" className="cx-section" aria-labelledby="credential-documents-heading">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Licences & memberships</span>
              <h2 id="credential-documents-heading" className="cx-title">Registration and <em>memberships.</em></h2>
              <p className="cx-lead">Open a certificate to see its issuing organization, reference details, and dates.</p>
            </div>
          </div>
          <CredentialGallery items={credentialEntries} />
        </div>
      </section>

      <section id="credential-enquiry" className="cx-section cx-section-alt" aria-labelledby="credential-enquiry-heading">
        <div className="cx-wrap cx-contact">
          <div>
            <span className="cx-eyebrow">Verification</span>
            <h2 id="credential-enquiry-heading" className="cx-title">Request <em>documentation.</em></h2>
            <p className="cx-lead">Tell us which credential you need and what information your team would like to verify.</p>
          </div>
          <div className="cx-form-card">
            <EnquiryForm email={siteConfig.email} />
          </div>
        </div>
      </section>
    </main>
  );
}
