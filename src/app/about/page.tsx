import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Target } from "lucide-react";
import { PageHero } from "@/components/corporate/PageHero";
import { ClientLogos, Credentials } from "@/components/corporate/HomeSections";
import { ContactSection } from "@/components/corporate/ContactSection";
import { Stats } from "@/components/home/Stats";
import { aboutContent } from "@/content/about";

const aboutTitle = "About Net Bangla Limited | Technology, Business Services & Infrastructure";
const aboutDescription = "Meet the leadership of Net Bangla Limited and learn about our technology, business services and infrastructure solutions, vision, mission and industry memberships.";
const aboutImage = { url: "/why-choose-us/fauxels.jpg", width: 2400, height: 1600, alt: "Two Net Bangla colleagues celebrating a project milestone" };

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
  const { introduction, leadership, mission, vision } = aboutContent;
  const [lead, ...story] = introduction;

  return (
    <main id="about-page" className="cx-page">
      <PageHero
        id="about-title"
        crumb="About"
        eyebrow="About us"
        title="About"
        highlight="Net Bangla Limited"
        lead={lead}
        primary={{ label: "Get a proposal", href: "#about-enquiry" }}
        secondary={{ label: "Meet our leaders", href: "#leadership" }}
        image={{ src: aboutImage.url, alt: aboutImage.alt, width: aboutImage.width, height: aboutImage.height }}
      />

      <section className="cx-section" aria-labelledby="who-title">
        <div className="cx-wrap cx-split">
          <div className="cx-split-media">
            <Image src="/home/meeting-main.jpg" alt="Net Bangla team in a planning meeting" width={2000} height={1333} sizes="(max-width: 980px) calc(100vw - 48px), 560px" />
          </div>
          <div>
            <span className="cx-eyebrow">Who we are</span>
            <h2 id="who-title" className="cx-title">Long-term partners</h2>
            <div className="cx-prose">
              {story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>

      <ClientLogos />

      <Stats eyebrow="Track record" heading="Our achievements" />

      <section id="leadership" className="cx-section" aria-labelledby="leadership-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Leadership</span>
              <h2 id="leadership-title" className="cx-title">Meet our leaders</h2>
            </div>
          </div>
          <div className="cx-leaders">
            {leadership.map(({ name, role, portrait, bio }) => (
              <article key={name} className="cx-leader">
                <header>
                  <div className="cx-leader-photo">
                    <Image src={portrait} alt={`Portrait of ${name}`} fill sizes="112px" />
                  </div>
                  <div>
                    <h3>{name}</h3>
                    <span>{role}</span>
                  </div>
                </header>
                <div className="cx-prose">
                  {bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-section cx-section-alt" aria-label="Vision and mission">
        <div className="cx-wrap cx-purpose">
          <div className="cx-purpose-vision">
            <span className="cx-purpose-icon"><Compass aria-hidden="true" /></span>
            <h2>Our Vision</h2>
            <p>{vision}</p>
          </div>
          <div className="cx-purpose-mission">
            <span className="cx-purpose-icon"><Target aria-hidden="true" /></span>
            <h2>Our Mission</h2>
            <p>{mission}</p>
          </div>
        </div>
      </section>

      <Credentials />

      <ContactSection
        id="about-enquiry"
        source="website"
        copy={{
          eyebrow: "Work with us",
          title: "Ready to grow? Get your proposal.",
          lead: "Tell us what you’re looking to improve. We’ll work with you to put together a proposal for your operations, technology, or growth needs.",
        }}
      />
    </main>
  );
}
