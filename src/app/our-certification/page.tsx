import type { Metadata } from "next";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { CredentialCards } from "@/components/home/CredentialCards";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { PageHero } from "@/components/ui/PageHero";
import { aboutContent } from "@/content/about";
import { siteConfig } from "@/content/site";

const path = "/our-certification";
const title = "Our Certifications | Net Bangla Ltd";
const description = "View Net Bangla Limited’s BTRC call center and BPO registration and its published BASIS and BACCO membership certificates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

const certificates = [
  { id: "btrc" as const, title: "BTRC call center and BPO registration certificate", src: "/certificates/btrc-call-center-registration.png" },
  ...aboutContent.certificates,
];

export default function OurCertificationPage() {
  return (
    <main id="certifications-page" className="services-division">
      <PageHero
        titlePrefix="Our"
        titleHighlight="certifications"
        description={description}
        breadcrumbs={[{ label: "Our Certifications" }]}
        primaryCta={{ label: "View documents", href: "#credential-documents" }}
        secondaryCta={{ label: "Request documentation", href: "#credential-enquiry" }}
      />

      <LogoMarquee />

      <section id="credential-documents" className="w services-section scroll-mt-28" aria-labelledby="credential-documents-heading">
        <div className="division-heading">
          <h2 id="credential-documents-heading" className="t2 display">Registration and <span>memberships.</span></h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#b5c0e2]">Open a certificate to see its issuing organization, reference details, and dates.</p>
        </div>
        <CredentialCards items={siteConfig.accountability.items} certificates={certificates} />
      </section>

      <section id="credential-enquiry" className="w services-section scroll-mt-28" aria-labelledby="credential-enquiry-heading">
        <div className="grid gap-7 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div className="min-w-0">
            <h2 id="credential-enquiry-heading" className="t2 display">Request <span>documentation.</span></h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#dce4ff]">Tell us which credential you need and what information your team would like to verify.</p>
          </div>
          <EnquiryForm email={siteConfig.email} />
        </div>
      </section>
    </main>
  );
}
