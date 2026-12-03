import type { Metadata } from "next";
import Link from "next/link";

import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { GlassCard } from "@/components/ui/GlassCard";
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
    <main id="business-profile-page" className="services-division">
      <PageHero
        titlePrefix="Company"
        titleHighlight="Business Profile"
        description={description}
        breadcrumbs={[{ label: "Business Profile" }]}
        primaryCta={{ label: "Preview business profile", href: "#profile-document" }}
        secondaryCta={{ label: "Discuss your project", href: "/sales-enquiry" }}
      />

      <section id="profile-document" className="w services-section scroll-mt-28" aria-labelledby="profile-document-title">
        <GlassCard className="overflow-hidden p-4 sm:p-7">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 id="profile-document-title" className="display text-2xl font-bold text-white">2025 Company Profile</h2>
              <p className="mt-2 text-sm text-[#b5c0e2]">PDF · 3 MB</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={pdf} target="_blank" rel="noopener noreferrer" className="gbtn inline-flex min-h-11 items-center rounded-full border border-[var(--line)] px-4 py-2 text-sm font-semibold hover:bg-white/10">Open PDF ↗</a>
              <a href={pdf} download className="pbtn inline-flex min-h-11 items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#060d28] hover:shadow-lg">Download PDF</a>
            </div>
          </div>
          <iframe title="Net Bangla Limited 2025 Company Profile PDF" src={pdf} loading="lazy" className="block h-[65vh] min-h-[300px] w-full rounded-xl border border-[var(--line)] bg-[#070d26] sm:h-[75vh]" />
        </GlassCard>
      </section>

      <section className="w services-section" aria-labelledby="profile-services-title">
        <h2 id="profile-services-title" className="division-heading t2 display">Explore our <span>services.</span></h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {divisionsData.map(({ slug, title, description }) => (
            <Link key={slug} href={`/services/${slug}`} className="hover-panel rounded-2xl border border-[var(--line)] bg-white/[0.04] p-5">
              <h3 className="display text-lg font-bold text-white">{title} ↗</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#b5c0e2]">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <Stats heading="Our achievements" />

      <section className="w services-section" aria-labelledby="profile-credentials-title">
        <GlassCard className="flex flex-wrap items-center justify-between gap-5 p-5 sm:p-8">
          <div>
            <h2 id="profile-credentials-title" className="display text-2xl font-bold text-white">Registration and memberships</h2>
            <p className="mt-2 max-w-xl leading-relaxed text-[#b5c0e2]">View our BTRC call center and BPO registration and our BASIS and BACCO membership documents.</p>
          </div>
          <Button href="/our-certification" variant="ghost">View credentials</Button>
        </GlassCard>
      </section>

      <section className="services-section division-faq" aria-labelledby="profile-faq-title">
        <div className="w">
          <h2 id="profile-faq-title" className="division-heading t2 display">Frequently asked <span>questions.</span></h2>
          <FaqAccordion items={profileQuestions} />
          <GlassCard className="mt-6 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
            <p className="text-[#dce4ff]">Need more information about our company or services?</p>
            <Button href="/contact" variant="white">Contact us</Button>
          </GlassCard>
        </div>
      </section>
    </main>
  );
}
