import type { Metadata } from "next";

import { GlassCard } from "@/components/ui/GlassCard";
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
    <main id="privacy-policy-page" className="services-division">
      <PageHero
        titlePrefix="Privacy"
        titleHighlight="Policy"
        description={description}
        breadcrumbs={[{ label: policy.title }]}
      />

      <div className="w services-section grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
        <GlassCard className="p-5 lg:sticky lg:top-28">
          <nav aria-label="Privacy policy contents">
            <h2 className="display text-lg font-bold text-white">On this page</h2>
            <ul className="mt-3 space-y-1">
              {policy.sections.map(({ id, heading }) => (
                <li key={id}><a href={`#${id}`} className="block rounded-lg px-2 py-2 text-sm text-[#c4cff0] hover:bg-white/10 hover:text-white">{heading}</a></li>
              ))}
              <li><a href="#privacy-contact" className="block rounded-lg px-2 py-2 text-sm text-[#c4cff0] hover:bg-white/10 hover:text-white">Contact us</a></li>
            </ul>
          </nav>
        </GlassCard>

        <GlassCard className="min-w-0 p-5 sm:p-8 lg:p-10">
          <p className="mb-6 text-sm text-[#b5c0e2]">Policy date <time dateTime="2025-11-26">{policy.lastUpdated}</time></p>
          <div className="space-y-7">
            {policy.sections.map(({ id, heading, content, details }) => (
              <section key={id} id={id} className="scroll-mt-28 border-t border-[var(--line)] pt-6" aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`} className="display text-xl font-bold text-white sm:text-2xl">{heading}</h2>
                <p className="mt-3 max-w-[72ch] leading-relaxed text-[#dce4ff]">{content}</p>
                {details && (
                  <ul className="mt-3 max-w-[72ch] list-disc space-y-2 pl-5 leading-relaxed text-[#dce4ff]">
                    {details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                )}
              </section>
            ))}
            <section id="privacy-contact" className="scroll-mt-28 border-t border-[var(--line)] pt-6" aria-labelledby="privacy-contact-title">
              <h2 id="privacy-contact-title" className="display text-xl font-bold text-white sm:text-2xl">Contact us</h2>
              <p className="mt-3 leading-relaxed text-[#dce4ff]">For questions about this policy or to make a request about your personal data, contact Net Bangla Limited.</p>
              <address className="mt-4 grid gap-2 not-italic leading-relaxed text-[#dce4ff]">
                <a href={`mailto:${siteConfig.email}`} className="w-fit max-w-full break-words font-semibold text-[#bbcbff] underline">{siteConfig.email}</a>
                <a href={phoneHref} className="w-fit font-semibold text-[#bbcbff] underline">{siteConfig.phone}</a>
                <span>{siteConfig.footer.locations[0].address}, Bangladesh</span>
              </address>
            </section>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
