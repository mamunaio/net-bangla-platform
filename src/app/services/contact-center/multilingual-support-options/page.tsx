import { ClipboardCheck, Globe, Headset, Languages, Route, UsersRound } from "lucide-react";
import { liveChatEmailServicePath, multilingualSupportServicePath } from "@/content/services";
import { servicePageFaqs } from "@/content/service-page-faqs";
import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../contact-service-page";

const content: ContactServiceContent = {
  sectionPrefix: "multilingual",
  pageId: "multilingual-support-page",
  path: multilingualSupportServicePath,
  name: "Multilingual Support Options",
  titlePrefix: "Multilingual",
  titleHighlight: "support options",
  exploreLabel: "Explore support options",
  enquiryTitle: "multilingual support proposal",
  metadataTitle: "Multilingual Support Options",
  description: "Help customers get support in the language they’re most comfortable using. Plan language coverage for phone, chat, and email, and adapt written content for the markets you serve.",
  photo: {
    url: "/multilingual-support/support-team.webp",
    width: 1440,
    height: 1263,
    alt: "Customer support colleagues wearing headsets in an office",
  },
  capabilitiesHeading: "Multilingual support options",
  capabilities: [
    {
      title: "Customer support in multiple languages",
      description: "Help customers ask questions and resolve enquiries in their preferred language across the channels and hours you need.",
      icon: Headset,
    },
    {
      title: "Content translation",
      description: "Translate help articles, response templates, and other written customer materials using consistent product terminology.",
      icon: Languages,
    },
    {
      title: "Language-specific engagement",
      description: "Adapt the tone and wording of customer conversations to local expectations and preferences.",
      icon: UsersRound,
    },
    {
      title: "Localization",
      description: "Adapt product and service content for a specific market, including local expressions and conventions such as dates and currency.",
      icon: Globe,
    },
    {
      title: "Language routing and handoffs",
      description: "Define how to identify a customer’s language preference and route the request, with a fallback when the right agent is unavailable.",
      icon: Route,
    },
    {
      title: "Language quality review",
      description: "Review sample conversations for clarity, terminology, and tone. Use the findings to update templates and coach agents.",
      icon: ClipboardCheck,
    },
  ],
  operations: {
    heading: "Plan support around",
    highlight: "your markets.",
    description: "We work with your team to identify the languages, channels, and hours that matter most to your customers. Then we agree how to handle requests across markets and keep responses consistent.",
    notes: [
      "Confirm the languages and regional variants needed for each channel.",
      "Agree how agents should use translated templates, terminology, and escalation rules.",
      "Review customer feedback and recurring questions to improve the experience in each market.",
    ],
    image: {
      url: "/partner-success/cx-collab.jpg",
      alt: "Colleagues working around a shared table with laptops",
      position: "85% center",
    },
    relatedLink: { href: liveChatEmailServicePath, label: "Explore live chat and email support" },
  },
  faqs: servicePageFaqs["multilingual-support-options"],
  enquiryDescription: "Tell us the languages, markets, channels, and hours you need to cover so we can discuss a support plan.",
};

export const metadata = contactServiceMetadata(content);

export default function MultilingualSupportOptionsPage() {
  return <ContactServicePage content={content} />;
}
