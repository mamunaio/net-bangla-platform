import { Suspense } from "react";
import { editedReviews } from "@/lib/public-content";
import type { Metadata } from "next";
import Image from "next/image";
import { Quote, Star } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";
import { HeroPhoto } from "@/components/ui/HeroPhoto";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

const path = "/success-stories";
const title = "Success Stories | Net Bangla Ltd";
const description = "Hear from clients and partners about their work with Net Bangla Limited across outsourcing, analytics, telecom, and IT infrastructure.";
const photo = {
  url: "/partner-success/cx-boardroom.jpg",
  width: 2000,
  height: 1125,
  alt: "A team listening to a presentation in a meeting room",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [photo], siteName: siteConfig.name, type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [photo] },
};

export default function SuccessStoriesPage() {
  return <Suspense fallback={null}><SuccessStoriesPageContent /></Suspense>;
}

async function SuccessStoriesPageContent() {
  const successStories = await editedReviews();
  return (
    <main id="success-stories-page" className="cx-page">
      <PageHero
        titlePrefix="Success"
        titleHighlight="stories"
        description={description}
        breadcrumbs={[{ label: "Success Story" }]}
        primaryCta={{ label: "Read client stories", href: "#client-stories" }}
        secondaryCta={{ label: "Discuss your project", href: "#story-enquiry" }}
        visual={<HeroPhoto src={photo.url} alt={photo.alt} width={photo.width} height={photo.height} />}
      />

      <section id="client-stories" aria-labelledby="client-stories-title" className="cx-section cx-section-alt">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Testimonials</span>
              <h2 id="client-stories-title" className="cx-title">Client and partner <em>testimonials.</em></h2>
            </div>
          </div>
          <ul className="cx-quotes cx-quotes-grid">
            {successStories.map(({ name, role, quote, rating, image }) => (
              <li key={name}>
                <figure className="cx-quote">
                  <div className="cx-quote-top">
                    <Quote aria-hidden="true" />
                    <span className="cx-rating">
                      <Star aria-hidden="true" />
                      <span className="sr-only">Rated </span>{rating.toFixed(1)} / 5
                    </span>
                  </div>
                  <blockquote><p>{quote}</p></blockquote>
                  <figcaption>
                    {image && <Image src={image} width={44} height={44} alt="" className="cx-quote-logo" />}
                    <div><strong>{name}</strong><span>{role}</span></div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stats heading="Our achievements" />

      <section id="story-enquiry" className="cx-section" aria-labelledby="story-enquiry-title">
        <div className="cx-wrap cx-contact">
          <div>
            <span className="cx-eyebrow">Get started</span>
            <h2 id="story-enquiry-title" className="cx-title">Discuss <em>your project.</em></h2>
            <p className="cx-lead">Tell us what you want to improve and what support your team needs.</p>
            <Button href="tel:+8801970711632" variant="ghost" className="cx-mt">Call {siteConfig.phone}</Button>
          </div>
          <div className="cx-form-card">
            <EnquiryForm email={siteConfig.email} />
          </div>
        </div>
      </section>
    </main>
  );
}
