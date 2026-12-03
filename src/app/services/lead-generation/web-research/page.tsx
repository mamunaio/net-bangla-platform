import { Suspense } from "react";
import { EditableHero } from "@/components/ui/EditableHero";
import { readEditorPage } from "@/lib/page-editor";
import { ChartNoAxesCombined, Database, GraduationCap, Search } from "lucide-react";

import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../../contact-center/contact-service-page";
import { webResearchServicePath } from "@/content/services";
import { servicesFaq } from "@/content/services-faq";

const content: ContactServiceContent = {
  sectionPrefix: "web-research",
  pageId: "web-research-page",
  path: webResearchServicePath,
  parentDivision: { label: "Lead Generation", href: "/services/lead-generation" },
  name: "Web Research",
  titlePrefix: "Web",
  titleHighlight: "Research",
  metadataTitle: "Web Research Services",
  description: "Make better-informed decisions with research from public web sources. We gather market, competitor, and account data and organize it so your team can trace findings back to the source.",
  exploreLabel: "Explore research services",
  enquiryTitle: "web research proposal",
  photo: {
    url: "/partner-success/digital-consulting-tablet.jpg",
    width: 2000,
    height: 1333,
    alt: "Two colleagues reviewing notes together beside a laptop",
  },
  heroPosition: "65% center",
  capabilitiesHeading: "What we research",
  capabilities: [
    {
      title: "Market Research",
      description: "Track market trends, audience behavior, and industry activity to assess demand and identify opportunities.",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Competitor Analysis",
      description: "Compare publicly available pricing, positioning, product offerings, and market coverage across competitors.",
      icon: Search,
    },
    {
      title: "Academic Research Support",
      description: "Find relevant public sources and organize citations, summaries, and evidence for your own scholarly analysis.",
      icon: GraduationCap,
    },
    {
      title: "Data Mining",
      description: "Extract agreed fields from public web sources and organize the records so your team can analyze patterns.",
      icon: Database,
    },
  ],
  operations: {
    heading: "Findings you can",
    highlight: "verify.",
    description: "We agree on the research question, target markets, and output format with your team. We collect and review the findings, then provide a structured handoff with the source links.",
    notes: [
      "Map target accounts, stakeholders, and public procurement opportunities against your brief.",
      "Standardize fields and remove duplicate entries before delivery.",
      "Include source URLs and flag missing or conflicting information for review.",
    ],
    image: {
      url: "/why-choose-us/office-workspace.jpg",
      alt: "Shipping cranes and a city skyline at a commercial port",
    },
  },
  faqs: [
    {
      ...servicesFaq[0],
      answer: "Net Bangla Ltd provides BPO, contact center and CRM support, finance and accounting BPO, IT outsourcing, data analytics and visualization, business intelligence, website development and UI/UX design, e-commerce solutions, B2B and B2C lead generation, digital marketing, graphic design, and branding.",
    },
    ...servicesFaq.slice(1),
  ],
  enquiryDescription: "Tell us what you need to research, which markets or companies to cover, and how you want the findings delivered.",
};

export const metadata = contactServiceMetadata(content);

export default function WebResearchPage() {
  return <Suspense fallback={null}><ManagedWebResearchPage /></Suspense>;
}

async function ManagedWebResearchPage() {
  const { published } = await readEditorPage("web-research");
  return <ContactServicePage content={content} hero={published ? <EditableHero page="web-research" hero={published} /> : undefined} />;
}
