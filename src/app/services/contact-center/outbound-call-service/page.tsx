import { CalendarCheck, ClipboardList, PhoneOutgoing, Target, UsersRound } from "lucide-react";
import { outboundCallServicePath } from "@/content/services";
import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../contact-service-page";

const content: ContactServiceContent = {
  sectionPrefix: "outbound",
  pageId: "outbound-call-page",
  titlePrefix: "Outbound call",
  titleHighlight: "services",
  exploreLabel: "Explore outbound services",
  enquiryTitle: "outbound call proposal",
  metadataTitle: "Outbound Call Services",
  path: outboundCallServicePath,
  name: "Outbound Call Service",
  description: "Reach customers and prospects with planned outbound calls for sales outreach, lead qualification, follow-ups, appointments, and market research.",
  photo: {
    url: "/outbound-call/outreach-agents.webp",
    width: 1440,
    height: 961,
    alt: "Two contact center colleagues working with headsets",
  },
  heroTransformOrigin: "center top",
  capabilities: [
    {
      title: "Sales outreach",
      description: "Introduce your products or services, answer initial questions, and hand off interested prospects to your sales team.",
      icon: PhoneOutgoing,
    },
    {
      title: "Lead generation and qualification",
      description: "Reach the prospects you identify, confirm their needs and interest, and record details for follow-up.",
      icon: Target,
    },
    {
      title: "Customer follow-ups and retention",
      description: "Check in after a service or purchase, capture feedback, and flag concerns your team can address.",
      icon: UsersRound,
    },
    {
      title: "Appointment scheduling",
      description: "Book, confirm, or reschedule appointments using your availability and agreed scheduling rules.",
      icon: CalendarCheck,
    },
    {
      title: "Market surveys and research",
      description: "Use an agreed questionnaire to gather feedback and organize responses into findings your team can act on.",
      icon: ClipboardList,
    },
  ],
  operations: {
    heading: "Turn conversations into",
    highlight: "useful insights.",
    description: "We agree on who to call, what to ask, and how agents should represent your brand. For surveys and research, we use a consistent questionnaire so responses can be compared across the audience.",
    notes: [
      "Agree on the audience, call windows, scripts, and how to handle opt-outs before outreach begins.",
      "Record answers, call outcomes, and follow-up actions in a format your team can use.",
      "Review recurring themes and response patterns to refine scripts, follow-ups, and campaign priorities.",
    ],
    image: {
      url: "/outbound-call/market-research-team.webp",
      alt: "Overhead view of a meeting table with a laptop, tablet, and handwritten notes",
      position: "center 25%",
    },
  },
  enquiryDescription: "Tell us who you need to reach, what you want to learn or achieve, and when you plan to start.",
};

export const metadata = contactServiceMetadata(content);

export default function OutboundCallServicePage() {
  return <ContactServicePage content={content} />;
}
