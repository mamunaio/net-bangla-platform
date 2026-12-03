import { Suspense } from "react";
import { editedReviews } from "@/lib/public-content";
import type { Metadata } from "next";
import Image from "next/image";
import { Star } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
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
    <main id="success-stories-page" className="services-division">
      <PageHero
        titlePrefix="Success"
        titleHighlight="stories"
        description={description}
        breadcrumbs={[{ label: "Success Story" }]}
        primaryCta={{ label: "Read client stories", href: "#client-stories" }}
        secondaryCta={{ label: "Discuss your project", href: "#story-enquiry" }}
        visual={
          <div className="division-visual division-photo hover-media relative aspect-[4/3] overflow-hidden rounded-[30px] border border-[#8a9cff40]">
            <Image src={photo.url} alt={photo.alt} fill preload sizes="(min-width: 528px) 480px, 92vw" className="object-cover" />
          </div>
        }
      />

      <section id="client-stories" aria-labelledby="client-stories-title" className="w services-section scroll-mt-24">
        <div className="division-heading">
          <h2 id="client-stories-title" className="t2 display">Client and partner <span>testimonials.</span></h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {successStories.map(({ name, role, quote, rating, image }) => (
            <GlassCard key={name} className="hover-panel flex min-w-0 flex-col p-5 sm:p-7">
              <figure className="flex h-full flex-col">
                <div className="mb-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#c1ceff]">
                  <Star size={17} fill="currentColor" aria-hidden="true" />
                  <span><span className="sr-only">Rated </span>{rating.toFixed(1)} / 5</span>
                </div>
                <blockquote className="mb-5 text-base leading-relaxed text-[#dce4ff]">
                  <p>{quote}</p>
                </blockquote>
                <figcaption className="mt-auto flex items-start gap-3 border-t border-[var(--line)] pt-4">
                  {image && (
                    <Image src={image} width={42} height={42} alt="" className="size-[42px] shrink-0 rounded-full bg-white object-contain" />
                  )}
                  <div className="min-w-0">
                    <p className="display font-bold text-white">{name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#b5c0e2]">{role}</p>
                  </div>
                </figcaption>
              </figure>
            </GlassCard>
          ))}
        </div>
      </section>

      <Stats heading="Our achievements" />

      <section id="story-enquiry" className="w services-section scroll-mt-24" aria-labelledby="story-enquiry-title">
        <div className="grid gap-7 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div className="min-w-0">
            <h2 id="story-enquiry-title" className="t2 display">Discuss <span>your project.</span></h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#dce4ff]">Tell us what you want to improve and what support your team needs.</p>
            <Button href="tel:+8801970711632" variant="ghost" className="mt-6">Call {siteConfig.phone}</Button>
          </div>
          <EnquiryForm email={siteConfig.email} />
        </div>
      </section>
    </main>
  );
}
