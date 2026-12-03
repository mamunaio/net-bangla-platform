import { CalendarCheck, ClipboardList, Headset, ShoppingBag, Wrench } from "lucide-react";
import { inboundCallServicePath } from "@/content/services";
import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../contact-service-page";

const content: ContactServiceContent = {
  sectionPrefix: "inbound",
  pageId: "inbound-call-page",
  titlePrefix: "Inbound call",
  titleHighlight: "services",
  exploreLabel: "Explore inbound services",
  enquiryTitle: "inbound call proposal",
  metadataTitle: "Inbound Call Services",
  path: inboundCallServicePath,
  name: "Inbound Call Service",
  description: "Get inbound phone support for customer enquiries, appointment scheduling, sales, technical troubleshooting, and claims intake.",
  photo: {
    url: "/inbound-call/agent-on-call.webp",
    width: 1440,
    height: 960,
    alt: "A customer support agent speaking into a headset",
  },
  capabilities: [
    {
      title: "Appointment setting",
      description: "Book, confirm, and reschedule appointments using your team’s availability and booking guidelines.",
      icon: CalendarCheck,
    },
    {
      title: "Customer service",
      description: "Answer everyday questions, resolve routine issues, and route requests that need specialist help.",
      icon: Headset,
    },
    {
      title: "Inbound sales",
      description: "Help callers compare options, capture their requirements, and pass qualified enquiries to your sales team.",
      icon: ShoppingBag,
    },
    {
      title: "Technical support",
      description: "Guide callers through first-line troubleshooting, document what was tried, and escalate unresolved issues.",
      icon: Wrench,
    },
    {
      title: "Claims processing support",
      description: "Capture claim details, guide callers on next steps, and route requests to the appropriate claims team.",
      icon: ClipboardList,
    },
  ],
  operations: {
    heading: "An extension of",
    highlight: "your support team.",
    description: "We start by understanding why customers call, when demand peaks, and how your team handles requests today. Together we define what agents can resolve and what they should escalate.",
    notes: [
      "Agree on call scripts, booking rules, and handoffs.",
      "Record call outcomes so your team has the context to follow up.",
      "Review common enquiries, call volumes, and resolution trends to improve the service.",
    ],
    image: {
      url: "/inbound-call/team-review-meeting.webp",
      alt: "Colleagues reviewing charts on a laptop during a meeting",
    },
  },
  enquiryDescription: "Tell us about your call volumes, support hours, and the enquiries you need help handling.",
};

export const metadata = contactServiceMetadata(content);

export default function InboundCallServicePage() {
  return <ContactServicePage content={content} />;
}
