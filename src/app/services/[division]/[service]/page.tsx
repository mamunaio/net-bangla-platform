import { ClipboardList, ListChecks, Workflow } from "lucide-react";
import { notFound } from "next/navigation";

import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../../contact-center/contact-service-page";
import { divisionsData, getDivisionBySlug, getServicePagePath } from "@/content/services";
import { servicesFaq } from "@/content/services-faq";
import { servicePageFaqs } from "@/content/service-page-faqs";
import { serviceCapabilities } from "./capabilities";

type PageProps = { params: Promise<{ division: string; service: string }> };

/** Photos by service, falling back to the division. */
const photos: Record<string, ContactServiceContent["photo"]> = {
  "lead-generation": {
    url: "/why-choose-us/team-collaboration.jpg",
    width: 2400,
    height: 1600,
    alt: "Two colleagues high-fiving during a meeting",
  },
  seo: {
    url: "/partner-success/cx-team-wide.jpg",
    width: 2000,
    height: 1333,
    alt: "Two people reviewing information on a laptop",
  },
  "digital-marketing": {
    url: "/partner-success/cx-boardroom.jpg",
    width: 2000,
    height: 1125,
    alt: "A team listening to a presentation in a meeting room",
  },
  "data-back-office": {
    url: "/partner-success/cx-workspace.jpg",
    width: 2000,
    height: 1333,
    alt: "Colleagues reviewing information at a workstation",
  },
  "it-enabled-services": { url: "/industries/tech.webp", width: 800, height: 490, alt: "Rows of equipment racks in a data center" },
  "safety-security": { url: "/hero/modern-interior.jpg", width: 2000, height: 1335, alt: "A modern office interior with a meeting table" },
  "industrial-megawatt-solar-epc": { url: "/solar/industrial.jpg", width: 1024, height: 576, alt: "Solar panels across the roofs of an industrial facility" },
  "commercial-rooftop-solar": { url: "/solar/commercial.jpg", width: 1376, height: 768, alt: "Rooftop solar panels on a curved glass office building" },
  "residential-solar-hybrid-storage": { url: "/solar/residential.jpg", width: 1376, height: 768, alt: "Solar panels above a rooftop garden on a residential building" },
  "agricultural-solar-irrigation": { url: "/solar/agricultural.jpg", width: 1376, height: 768, alt: "A solar-powered pump sending water into a green field" },
  "building-integrated-pv": { url: "/solar/integrated-roof.jpg", width: 1024, height: 576, alt: "A building with solar panels forming part of its sloped roof" },
  "floating-solar": { url: "/solar/floating.jpg", width: 800, height: 533, alt: "Floating solar panels on a lake surrounded by trees" },
  "battery-energy-storage": { url: "/solar/campus.jpg", width: 1536, height: 1024, alt: "An industrial building with rooftop solar panels at sunset" },
  "ground-mounted-open-access-solar": { url: "/solar/ground-mounted.jpg", width: 1200, height: 800, alt: "Aerial view of a large ground-mounted solar plant" },
};
const capabilityIcons = [ClipboardList, Workflow, ListChecks] as const;

export const instant = false;

export function generateStaticParams() {
  return divisionsData.flatMap((division) => division.services
    .filter(({ slug }) => Object.hasOwn(serviceCapabilities, slug))
    .map(({ slug }) => ({ division: division.slug, service: slug })));
}

function getContent({ division: divisionSlug, service: serviceSlug }: Awaited<PageProps["params"]>): ContactServiceContent | undefined {
  const division = getDivisionBySlug(divisionSlug);
  const service = division?.services.find(({ slug }) => slug === serviceSlug);
  const capabilities = Object.hasOwn(serviceCapabilities, serviceSlug) ? serviceCapabilities[serviceSlug] : undefined;
  const path = getServicePagePath(divisionSlug, serviceSlug);
  const photo = photos[serviceSlug] ?? photos[divisionSlug];

  if (!division || !service || !capabilities || !path || !photo) return undefined;

  const related = division.services.find(({ slug }) => service.relatedServices.includes(slug));
  const relatedPath = related && getServicePagePath(divisionSlug, related.slug);
  const label = division.title === "SEO" ? division.title : division.title.replace(/^./, (letter) => letter.toUpperCase());

  return {
    sectionPrefix: service.slug,
    pageId: `${service.slug}-page`,
    path,
    parentDivision: { label, href: `/services/${divisionSlug}` },
    name: service.title,
    titlePrefix: service.title,
    titleHighlight: "",
    metadataTitle: service.title,
    description: service.tagline,
    exploreLabel: "Explore this service",
    enquiryTitle: "proposal",
    photo,
    heroPosition: divisionSlug === "data-back-office" ? "70% center" : undefined,
    capabilitiesHeading: "What we can help with",
    capabilities: capabilities.map(([title, description], index) => ({
      title,
      description,
      icon: capabilityIcons[index % capabilityIcons.length],
    })),
    operations: {
      heading: "What you can expect",
      highlight: "to receive.",
      description: service.overview,
      notes: service.deliverables,
      relatedLink: relatedPath && related ? { href: relatedPath, label: `Explore ${related.title}` } : undefined,
    },
    faqs: servicePageFaqs[service.slug] ?? servicesFaq,
    enquiryDescription: "Tell us what you want to achieve and where you need support. We’ll use your requirements to discuss a scope for the work.",
  };
}

export async function generateMetadata({ params }: PageProps) {
  const content = getContent(await params);
  return content ? contactServiceMetadata(content) : {};
}

export default async function ServicePage({ params }: PageProps) {
  const content = getContent(await params);
  if (!content) notFound();
  return <ContactServicePage content={content} />;
}
