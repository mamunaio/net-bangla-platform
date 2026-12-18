import { ChartNoAxesCombined, Headset, Layers, MonitorCog, Network, Phone, ShieldCheck, SlidersHorizontal, UsersRound } from "lucide-react";
import { Stats } from "@/components/home/Stats";
import { ClientQuotes } from "@/components/corporate/HomeSections";
import { siteConfig } from "@/content/site";
import { contactCenterSoftwarePath, liveChatEmailServicePath } from "@/content/services";
import { servicePageFaqs } from "@/content/service-page-faqs";
import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../contact-service-page";

const content: ContactServiceContent = {
  sectionPrefix: "contact-center-software",
  pageId: "contact-center-software-page",
  path: contactCenterSoftwarePath,
  name: "Contact Center Software",
  titlePrefix: "Contact center",
  titleHighlight: "software",
  exploreLabel: "Explore capabilities",
  enquiryTitle: "implementation proposal",
  metadataTitle: "Contact Center Software",
  description: "Set up contact center software for cloud telephony, call routing, digital support channels, and reporting. Build around the tools your team already uses and the workflows you want to improve.",
  photo: {
    url: "/contact-center-software/agent-workstation.webp",
    width: 1440,
    height: 960,
    alt: "A headset-wearing support agent working at a computer",
  },
  heroPosition: "right center",
  heroTransformOrigin: "right top",
  capabilitiesHeading: "Contact center software capabilities",
  capabilities: [
    {
      title: "Cloud telephony",
      description: "Plan your cloud PBX, phone numbers, and call flows around how customers reach your team and how agents handle calls.",
      icon: Phone,
    },
    {
      title: "Routing and queue management",
      description: "Configure queues, priorities, and routing rules to match incoming requests with the right team and handle peak demand.",
      icon: Network,
    },
    {
      title: "CRM and workflow integration",
      description: "Connect compatible CRM and ticketing tools so agents can see customer context, log outcomes, and hand off follow-ups.",
      icon: Layers,
    },
    {
      title: "Scalable configuration",
      description: "Choose the features you need and plan how to add agents, queues, or channels as your operation grows.",
      icon: SlidersHorizontal,
    },
    {
      title: "Multi-channel support",
      description: "Coordinate voice, live chat, and email workflows so requests can move between channels with their context intact.",
      icon: Headset,
    },
    {
      title: "Supervisor tools and coaching",
      description: "Configure supervisor views and quality review workflows. Where the platform supports it, discuss live monitoring and coaching options.",
      icon: UsersRound,
    },
    {
      title: "Dashboards and reporting",
      description: "Track call volumes, queue wait times, response times, and follow-ups to identify recurring issues and staffing needs.",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Access and data safeguards",
      description: "Define user roles, recording and retention settings, and reporting access based on your platform and project requirements.",
      icon: ShieldCheck,
    },
    {
      title: "Rollout and ongoing support",
      description: "Test call flows and integrations with your team, prepare agents for launch, and agree on support and maintenance coverage.",
      icon: MonitorCog,
    },
  ],
  operations: {
    heading: "Use contact center data",
    highlight: "to improve service.",
    description: "We work with your team to determine which measures matter and configure reporting around the decisions your supervisors need to make.",
    notes: [
      "Compare call volumes, wait times, and abandoned calls to spot bottlenecks and plan coverage.",
      "Review common reasons for contact and escalations to improve routing and support materials.",
      "Agree on how often to review results and what to adjust after launch.",
    ],
    image: {
      url: "/partner-success/cx-boardroom.jpg",
      alt: "A presenter discussing work with colleagues in a shared office",
      position: "42% center",
    },
    relatedLink: { href: liveChatEmailServicePath, label: "Explore live chat and email support" },
  },
  faqs: servicePageFaqs["contact-center-software"],
  enquiryDescription: "Tell us about your current platform, the channels you support, and what you want to improve so we can discuss an implementation plan.",
};

export const metadata = contactServiceMetadata(content);

export default function ContactCenterSoftwarePage() {
  return (
    <ContactServicePage content={content}>
      <Stats heading="Our achievements" />
      <ClientQuotes reviews={siteConfig.testimonials.items} />
    </ContactServicePage>
  );
}
