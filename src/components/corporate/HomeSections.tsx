import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  BookOpenText,
  Bot,
  Database,
  History,
  KeyRound,
  LayoutDashboard,
  MessagesSquare,
  ScanText,
  Sparkles,
  UserCheck,
  Workflow,
  Calculator,
  ChartColumn,
  Check,
  Headset,
  Laptop,
  Megaphone,
  Quote,
  RadioTower,
  ShieldCheck,
  SunMedium,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import { homeContent, type AiSafeguardIcon, type AiUseCaseIcon, type ServiceAreaIcon } from "@/content/home";
import { aboutContent } from "@/content/about";
import { CountUp } from "@/components/ui/CountUp";
import { CredentialGallery } from "./CredentialGallery";

const icons: Record<ServiceAreaIcon, LucideIcon> = {
  bpo: Headset,
  it: Laptop,
  telecom: RadioTower,
  ai: Bot,
  security: ShieldCheck,
  data: ChartColumn,
  finance: Calculator,
  marketing: Megaphone,
  energy: SunMedium,
};

const aiIcons: Record<AiUseCaseIcon, LucideIcon> = {
  assistant: MessagesSquare,
  documents: ScanText,
  workflow: Workflow,
  reporting: LayoutDashboard,
  voice: AudioLines,
  knowledge: BookOpenText,
};

const safeguardIcons: Record<AiSafeguardIcon, LucideIcon> = {
  oversight: UserCheck,
  access: KeyRound,
  audit: History,
  data: Database,
};

function SectionHead({ id, eyebrow, title, lead, cta }: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  cta?: { label: string; href: string };
}) {
  return (
    <div className="cx-head">
      <div>
        <span className="cx-eyebrow">{eyebrow}</span>
        <h2 id={id} className="cx-title">{title}</h2>
        {lead && <p className="cx-lead">{lead}</p>}
      </div>
      {cta && <Link href={cta.href} className="cx-link">{cta.label}<ArrowRight aria-hidden="true" /></Link>}
    </div>
  );
}

export function ClientLogos() {
  return (
    <section className="cx-logos" aria-label="Clients and industry bodies">
      <div className="cx-wrap">
        <p>{homeContent.logosHeading}</p>
      <div className="cx-marquee">
        <div className="cx-marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {siteConfig.clientLogos.map((logo) => (
                <li key={logo.name}>
                  <Image src={logo.src} alt={copy === 0 ? logo.name : ""} width={logo.width} height={logo.height} sizes="130px" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

export function AiSpotlight() {
  const ai = homeContent.aiSpotlight;
  return (
    <section className="cx-section cx-ai" aria-labelledby="ai-title" id="ai-automation">
      <div className="cx-wrap">
        <SectionHead id="ai-title" {...ai} />
        <ul className="cx-ai-grid">
          {ai.useCases.map((useCase) => {
            const Icon = aiIcons[useCase.icon];
            return (
              <li key={useCase.title} className="cx-ai-card">
                <span className="cx-ai-icon"><Icon aria-hidden="true" /></span>
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
              </li>
            );
          })}
        </ul>

        <div className="cx-ai-safeguards">
          <h3><Sparkles aria-hidden="true" />{ai.safeguardsTitle}</h3>
          <ul>
            {ai.safeguards.map((item) => {
              const Icon = safeguardIcons[item.icon];
              return (
                <li key={item.title}>
                  <Icon aria-hidden="true" />
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AiProcess() {
  const process = homeContent.aiProcess;
  return (
    <section className="cx-section cx-section-alt" aria-labelledby="process-title" id="ai-process">
      <div className="cx-wrap">
        <SectionHead id="process-title" eyebrow={process.eyebrow} title={process.title} />
        <ol className="cx-steps">
          {process.steps.map((step, index) => (
            <li key={step.title}>
              <span className="cx-step-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="cx-steps-cta">
          <Link href={process.cta.href} className="cx-btn cx-btn-primary">{process.cta.label}<ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function KeyFigures() {
  return (
    <section className="cx-section cx-section-alt" aria-labelledby="figures-title" id="stats">
      <div className="cx-wrap">
        <h2 id="figures-title" className="sr-only">Net Bangla in numbers</h2>
        <dl className="cx-stats">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd><CountUp end={stat.value} suffix={stat.suffix} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ServiceAreas() {
  const intro = homeContent.servicesIntro;
  return (
    <section className="cx-section" aria-labelledby="services-title" id="expertise">
      <div className="cx-wrap">
        <SectionHead id="services-title" {...intro} />
        <ul className="cx-cards">
          {homeContent.serviceAreas.map((area) => {
            const Icon = icons[area.icon];
            return (
              <li key={area.title}>
                <Link href={area.href} className={area.featured ? "cx-card cx-card-featured" : "cx-card"}>
                  {area.featured && <span className="cx-card-badge">Our focus</span>}
                  <span className="cx-card-icon"><Icon aria-hidden="true" /></span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <span className="cx-link">{area.linkLabel}<ArrowRight aria-hidden="true" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function WhyNetBangla() {
  const { about } = homeContent;
  return (
    <section className="cx-section cx-section-alt" aria-labelledby="about-title" id="about">
      <div className="cx-wrap cx-split">
        <div className="cx-split-media">
          <Image src={about.image} alt={about.imageAlt} width={2000} height={1333} sizes="(max-width: 980px) 100vw, 560px" />
        </div>
        <div>
          <span className="cx-eyebrow">{about.eyebrow}</span>
          <h2 id="about-title" className="cx-title">{about.title}</h2>
          <p className="cx-lead">{about.lead}</p>
          <ul className="cx-checks">
            {siteConfig.scale.assurances.map((item) => (
              <li key={item.title}>
                <Check aria-hidden="true" />
                <div><strong>{item.title}</strong><span>{item.description}</span></div>
              </li>
            ))}
          </ul>
          <Link href={about.cta.href} className="cx-btn cx-btn-outline">{about.cta.label}<ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

const industriesGovernmentFirst = [...siteConfig.industries.row1].sort(
  (a, b) => Number(b.title.startsWith("Government")) - Number(a.title.startsWith("Government")),
);

export function Industries() {
  const intro = homeContent.industriesIntro;
  return (
    <section className="cx-section" aria-labelledby="industries-title" id="industries">
      <div className="cx-wrap">
        <SectionHead id="industries-title" {...intro} />
        <ul className="cx-industries">
          {industriesGovernmentFirst.map((industry) => (
            <li key={industry.title} className="cx-industry">
              <Image src={industry.image} alt="" width={640} height={400} sizes="(max-width: 480px) 100vw, (max-width: 980px) 50vw, 280px" />
              <div>
                <h3>{industry.title}</h3>
                <p>{industry.subtitle}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Review = { name: string; role: string; quote: string; initials: string };

export function ClientQuotes({ reviews }: { reviews: Review[] }) {
  const intro = homeContent.testimonialsIntro;
  return (
    <section className="cx-section cx-section-alt" aria-labelledby="testimonials-title" id="testimonials">
      <div className="cx-wrap">
        <SectionHead id="testimonials-title" {...intro} />
        <ul className="cx-quotes">
          {reviews.slice(0, 3).map((review) => (
            <li key={review.name}>
              <figure className="cx-quote">
                <Quote aria-hidden="true" />
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <span className="cx-avatar" aria-hidden="true">{review.initials}</span>
                  <div><strong>{review.name}</strong><span>{review.role}</span></div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const certificates = [
  { id: "btrc", title: "BTRC call center and BPO registration certificate", src: "/certificates/btrc-call-center-registration.png" },
  ...aboutContent.certificates,
];

export const credentialEntries = siteConfig.accountability.items.flatMap((item) => {
  const certificate = certificates.find(({ id }) => id === item.id);
  return certificate
    ? [{ id: item.id, title: item.title, tag: item.tag, logo: homeContent.credentialLogos[item.id] ?? item.logo, certificate }]
    : [];
});

export function Credentials() {
  const intro = homeContent.credentialsIntro;
  return (
    <section className="cx-section" aria-labelledby="credentials-title" id="trust">
      <div className="cx-wrap">
        <SectionHead id="credentials-title" {...intro} />
        <CredentialGallery items={credentialEntries} />
      </div>
    </section>
  );
}

export function ActionBand() {
  const { band } = homeContent;
  return (
    <section className="cx-band" aria-labelledby="band-title">
      <div className="cx-wrap">
        <div className="cx-band-card">
          <div>
            <h2 id="band-title">{band.title}</h2>
            <p>{band.text}</p>
          </div>
          <div className="cx-band-actions">
            <Link href={band.primary.href} className="cx-btn cx-btn-light">{band.primary.label}</Link>
            <a href={band.secondary.href} className="cx-btn cx-btn-ghost-light">{band.secondary.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
