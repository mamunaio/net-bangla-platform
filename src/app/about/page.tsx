import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Phone } from "lucide-react";
import { Accountability } from "@/components/home/Accountability";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { aboutContent } from "@/content/about";
import { siteConfig } from "@/content/site";
import { EnquiryForm } from "./enquiry-form";

const aboutTitle = "About Net Bangla Limited | BPO & Technology Outsourcing";
const aboutDescription = "Meet the leadership of Net Bangla Limited and learn about our business and technology outsourcing services, mission, and industry memberships.";
const aboutImage = { url: "/assets/operations.jpg", width: 550, height: 245, alt: "Teams working across an open operations floor" };

export const metadata: Metadata = {
  title: aboutTitle,
  description: aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    title: aboutTitle,
    description: aboutDescription,
    url: "/about",
    siteName: "Net Bangla Ltd",
    locale: "en_US",
    type: "website",
    images: [aboutImage],
  },
  twitter: {
    card: "summary_large_image",
    title: aboutTitle,
    description: aboutDescription,
    images: [aboutImage],
  },
};

export default function AboutPage() {
  const { introduction, achievements, leadership, mission, vision, certificates } = aboutContent;
  const { email, phone } = siteConfig;
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880")}`;

  return (
    <main id="about-page" className="relative">
      <section className="relative isolate overflow-hidden pb-14 pt-16 md:pb-20 md:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_35%,#293da45c,transparent_60%)]"
        />
        <div className="w grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="display text-[clamp(2.8rem,6vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.055em]">
              About <span className="bg-gradient-to-r from-[#87aaff] to-[#ad98ff] bg-clip-text text-transparent">Net Bangla</span> Limited
            </h1>
            <div className="mt-6 max-w-xl space-y-3 text-base leading-relaxed text-[#b5c0e2] md:text-lg">
              {introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#about-enquiry" variant="white">Get a proposal <ArrowUpRight size={17} aria-hidden="true" /></Button>
              <Button href="#leadership" variant="ghost">Meet our leadership <ArrowDown size={17} aria-hidden="true" /></Button>
            </div>
          </div>
          <div className="hover-media relative aspect-[4/3] overflow-hidden rounded-[30px] border border-[var(--line)] shadow-[0_25px_65px_#020511]">
            <Image
              src="/assets/operations.jpg"
              alt="Teams working across an open operations floor"
              fill
              sizes="(min-width: 1024px) 50vw, 92vw"
              className="object-cover"
              preload
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070d266b] to-transparent" />
          </div>
        </div>
      </section>

      <LogoMarquee />

      <section className="w py-16 md:py-24" aria-labelledby="about-achievements">
        <h2 id="about-achievements" className="t2 display mb-7">Our achievements</h2>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {achievements.map(({ value, label }) => (
            <div key={label} className="about-stat flex min-w-0 flex-col-reverse gap-2 rounded-[24px] border border-[var(--line)] bg-white/[0.04] p-4 md:p-6">
              <dt className="text-sm leading-snug text-[#b5c0e2] md:text-base">{label}</dt>
              <dd className="display text-3xl font-extrabold tracking-tight text-[#9bb7ff] sm:text-4xl lg:text-5xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="leadership" className="scroll-mt-24 border-t border-[var(--line)] py-16 md:py-24">
        <div className="w">
          <h2 className="t2 display mb-8">Meet our <span>leadership.</span></h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {leadership.map(({ name, role, portrait, bio }) => (
              <article key={name} className="hover-panel hover-media flex flex-col rounded-[30px] border border-[var(--line)] bg-white/[0.04] p-5 sm:p-8">
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="relative size-24 shrink-0 overflow-hidden rounded-[22px] bg-[#131d46] sm:size-32">
                    <Image src={portrait} alt="" fill sizes="128px" className="object-cover object-top" />
                  </div>
                  <div>
                    <h3 className="display text-xl font-bold leading-tight sm:text-2xl">{name}</h3>
                    <p className="mt-2 text-sm text-[#9bb7ff]">{role}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3 text-base leading-relaxed text-[#b5c0e2]">
                  {bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w grid gap-5 pb-16 md:grid-cols-2 md:pb-24" aria-label="Mission and vision">
        <GlassCard className="hover-panel p-6 md:p-9">
          <h2 className="display mb-4 text-3xl font-bold">Mission</h2>
          <p className="text-base leading-relaxed text-[#b5c0e2]">{mission}</p>
        </GlassCard>
        <div className="hover-panel rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#232e67] to-[#151c43] p-6 md:p-9">
          <h2 className="display mb-4 text-3xl font-bold">Vision</h2>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-[#dce4ff]">
            {vision.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </section>

      <div className="border-t border-[var(--line)] py-16 md:py-24">
        <Accountability id="about-memberships" contactHref="#about-enquiry" certificates={certificates} />
      </div>

      <section id="about-enquiry" className="w scroll-mt-24 pb-16 md:pb-24">
        <div className="grid gap-8 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div>
            <h2 className="t2 display">Ready to grow? <span>Get your proposal.</span></h2>
            <p className="my-5 max-w-md text-base leading-relaxed text-[#dce4ff]">
              Tell us what you’re looking to improve. We’ll work with you to put together a proposal for your operations, technology, or growth needs.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#dce4ff]">
              <a href={phoneHref} className="inline-flex items-center gap-2 hover:underline"><Phone size={16} aria-hidden="true" /> {phone}</a>
              <a href={`mailto:${email}`} className="hover:underline">{email}</a>
            </div>
          </div>
          <div>
            <h3 className="display mb-4 text-xl font-bold">Tell us about your project</h3>
            <EnquiryForm email={email} />
          </div>
        </div>
      </section>
    </main>
  );
}
