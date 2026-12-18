import { BellRing, ChartNoAxesCombined, MessageSquareText } from "lucide-react";

import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../../contact-center/contact-service-page";
import { servicePageFaqs } from "@/content/service-page-faqs";

const content: ContactServiceContent = {
  sectionPrefix: "digital-messaging-sms",
  pageId: "digital-messaging-sms-page",
  path: "/services/digital-marketing/digital-messaging-sms",
  parentDivision: { label: "Digital Marketing", href: "/services/digital-marketing" },
  name: "Digital Messaging SMS",
  titlePrefix: "Digital messaging",
  titleHighlight: "with SMS",
  metadataTitle: "Digital Messaging SMS Services",
  description: "Keep customers informed with timely text messages. Plan SMS for service updates, billing notices, reminders, and campaigns for opted-in audiences.",
  exploreLabel: "Explore SMS services",
  enquiryTitle: "SMS proposal",
  photo: {
    url: "/partner-success/cx-team-wide.jpg",
    width: 2000,
    height: 1333,
    alt: "Colleagues reviewing information on a laptop",
  },
  capabilitiesHeading: "How SMS supports your business",
  capabilities: [
    {
      title: "Service notifications",
      description: "Send appointment reminders, order confirmations, or service updates when customers need them.",
      icon: BellRing,
    },
    {
      title: "SMS campaigns",
      description: "Plan targeted announcements and promotions for opted-in audiences, with clear sending preferences and an opt-out process.",
      icon: MessageSquareText,
    },
    {
      title: "Billing updates and reporting",
      description: "Share billing reminders and track delivery status so your team can follow up on failed or undelivered messages.",
      icon: ChartNoAxesCombined,
    },
  ],
  operations: {
    heading: "Fit SMS into",
    highlight: "your workflows.",
    description: "We start with the event that should trigger a message, the recipients who should receive it, and how your team will handle replies or delivery issues.",
    notes: [
      "Agree on message templates, sending windows, and recipient eligibility.",
      "Test the workflow with a small group before expanding it.",
      "Review delivery results and update templates or targeting based on what you learn.",
    ],
    relatedLink: { href: "/services/digital-marketing/audience-research-segmentation", label: "Explore audience research and segmentation" },
  },
  faqs: servicePageFaqs["digital-messaging-sms"],
  enquiryDescription: "Tell us what messages you need to send, who should receive them, and which systems you use today.",
};

export const metadata = contactServiceMetadata(content);

export default function DigitalMessagingSmsPage() {
  return <ContactServicePage content={content} />;
}
