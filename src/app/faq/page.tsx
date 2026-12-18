import { Suspense } from "react";
import { publicFaqQuestions } from "@/content/admin-defaults";
import { editedFaq } from "@/lib/public-content";
import type { Metadata } from "next";

import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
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

export default function FaqPage() {
  return <Suspense fallback={null}><FaqPageContent /></Suspense>;
}

async function FaqPageContent() {
  const questions = await editedFaq(publicFaqQuestions);
  return (
    <main id="faq-page" className="cx-page">
      <PageHero
        titlePrefix="Frequently asked"
        titleHighlight="questions"
        description={description}
        breadcrumbs={[{ label: "FAQ" }]}
        primaryCta={{ label: "Browse questions", href: "#faq-questions" }}
      />

      <section id="faq-questions" className="cx-section cx-section-alt" aria-label="Questions and answers">
        <div className="cx-wrap cx-narrow">
          <FaqAccordion items={questions} />
          <div className="cx-help-card">
            <div>
              <h2>Still have a question?</h2>
              <p>Contact our team to discuss what your business needs.</p>
            </div>
            <Button href="/contact" variant="white">Contact us</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
