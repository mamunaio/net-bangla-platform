import type { Metadata } from "next";

import { GlassCard } from "@/components/ui/GlassCard";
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
    <main id="data-security-page" className="services-division">
      <PageHero
        titlePrefix="Data"
        titleHighlight="Security"
        description={description}
        breadcrumbs={[{ label: security.title }]}
        primaryCta={{ label: "Report a security concern", href: "#security-contact" }}
      />

      <div className="w services-section grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
        <GlassCard className="p-5 lg:sticky lg:top-28">
          <nav aria-label="Data security contents">
            <h2 className="display text-lg font-bold text-white">On this page</h2>
            <ul className="mt-3 space-y-1">
              {security.sections.map(({ id, heading }) => (
                <li key={id}><a href={`#${id}`} className="block rounded-lg px-2 py-2 text-sm text-[#c4cff0] hover:bg-white/10 hover:text-white">{heading}</a></li>
              ))}
              <li><a href="#security-contact" className="block rounded-lg px-2 py-2 text-sm text-[#c4cff0] hover:bg-white/10 hover:text-white">Report a security concern</a></li>
            </ul>
          </nav>
        </GlassCard>

        <GlassCard className="min-w-0 p-5 sm:p-8 lg:p-10">
          <div className="space-y-7">
            {security.sections.map(({ id, heading, content }) => (
              <section key={id} id={id} className="scroll-mt-28 border-b border-[var(--line)] pb-6" aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`} className="display text-xl font-bold text-white sm:text-2xl">{heading}</h2>
                <p className="mt-3 max-w-[72ch] leading-relaxed text-[#dce4ff]">{content}</p>
              </section>
            ))}
            <section id="security-contact" className="scroll-mt-28" aria-labelledby="security-contact-title">
              <h2 id="security-contact-title" className="display text-xl font-bold text-white sm:text-2xl">Report a security concern</h2>
              <p className="mt-3 max-w-[72ch] leading-relaxed text-[#dce4ff]">Contact us to raise a concern or ask about security requirements for your project. Include a short description and a way for our team to reach you.</p>
              <address className="mt-4 grid gap-2 not-italic">
                <a href={`mailto:${siteConfig.email}?subject=Security%20concern`} className="w-fit max-w-full break-words font-semibold text-[#bbcbff] underline">{siteConfig.email}</a>
                <a href={phoneHref} className="w-fit font-semibold text-[#bbcbff] underline">{siteConfig.phone}</a>
              </address>
              <a href="/privacy-policy" className="mt-5 inline-block text-sm font-semibold text-[#bbcbff] underline">Read our Privacy Policy</a>
            </section>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
