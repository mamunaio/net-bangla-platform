import type { Metadata } from "next";

import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHero } from "@/components/ui/PageHero";
import { servicesFaq } from "@/content/services-faq";
import { siteConfig } from "@/content/site";

const path = "/faq";
const title = "Frequently Asked Questions | Net Bangla Ltd";
const description = "Find answers about Net Bangla’s services, the industries we serve, data handling, and how to start a project.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

const [services, contact, ...otherQuestions] = servicesFaq;

const questions = [
  {
    ...services,
    answer: "We provide contact center and CRM support, B2B and B2C lead generation, SEO, digital marketing, and back-office services such as finance and accounting BPO, data analytics, visualization, and business intelligence. We also help with IT outsourcing, website and e-commerce development, UI/UX, branding, and automation.",
  },
  {
    ...contact,
    answer: `Email us at ${siteConfig.email}, call ${siteConfig.phone}, or use the Contact page to send an enquiry and find our office details.`,
  },
  ...otherQuestions,
];

export default function FaqPage() {
  return (
    <main id="faq-page" className="services-division">
      <PageHero
        titlePrefix="Frequently asked"
        titleHighlight="questions"
        description={description}
        breadcrumbs={[{ label: "FAQ" }]}
        primaryCta={{ label: "Browse questions", href: "#faq-questions" }}
      />

      <section id="faq-questions" className="services-section division-faq scroll-mt-28" aria-label="Questions and answers">
        <div className="w">
          <FaqAccordion items={questions} />
          <GlassCard className="mt-8 flex flex-wrap items-center justify-between gap-5 p-5 sm:p-7">
            <div>
              <h2 className="display text-xl font-bold text-white">Still have a question?</h2>
              <p className="mt-2 leading-relaxed text-[#b5c0e2]">Contact our team to discuss what your business needs.</p>
            </div>
            <Button href="/contact" variant="white">Contact us</Button>
          </GlassCard>
        </div>
      </section>
    </main>
  );
}
