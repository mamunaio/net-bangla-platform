import { ClipboardCheck, ListFilter, MailPlus } from "lucide-react";

import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../../contact-center/contact-service-page";
import { emailListBuildingServicePath, webResearchServicePath } from "@/content/services";
import { servicePageFaqs } from "@/content/service-page-faqs";

const content: ContactServiceContent = {
  sectionPrefix: "email-list-building",
  pageId: "email-list-building-page",
  path: emailListBuildingServicePath,
  parentDivision: { label: "Lead Generation", href: "/services/lead-generation" },
  name: "Email List Building",
  titlePrefix: "Email List",
  titleHighlight: "Building",
  metadataTitle: "Email List Building Services",
  description: "Build an email list around the audience you want to reach. We help you collect opt-in subscribers, clean existing contact records, and organize them for more relevant campaigns.",
  exploreLabel: "Explore list building services",
  enquiryTitle: "email list building proposal",
  photo: {
    url: "/partner-success/digital-consulting-tablet.jpg",
    width: 2000,
    height: 1333,
    alt: "Two colleagues reviewing notes beside a laptop",
  },
  heroPosition: "65% center",
  capabilitiesHeading: "Our email list building services",
  capabilities: [
    {
      title: "Opt-in form creation",
      description: "Set up signup forms on websites and landing pages so visitors can subscribe to newsletters or updates.",
      icon: MailPlus,
    },
    {
      title: "Data verification and cleaning",
      description: "Check email formats, remove duplicates, and flag incomplete or outdated records so your team can review them before sending.",
      icon: ClipboardCheck,
    },
    {
      title: "Segmentation and targeting",
      description: "Group subscribers by relevant interests, preferences, or activity so your team can send each segment appropriate content.",
      icon: ListFilter,
    },
  ],
  operations: {
    heading: "Prepare your list for",
    highlight: "your next campaign.",
    description: "We start with your audience, signup sources, and the fields your email platform needs. Then we agree on how to clean, segment, and hand off the records.",
    notes: [
      "Agree on signup fields and what subscribers can expect to receive.",
      "Preserve opt-in records and flag entries with missing permission details.",
      "Deliver a structured list with segment labels for import into your email platform.",
    ],
    image: {
      url: "/why-choose-us/team-collaboration.jpg",
      alt: "Two colleagues celebrating during a meeting",
    },
    relatedLink: { href: webResearchServicePath, label: "Explore web research" },
  },
  faqs: servicePageFaqs["email-list-building"],
  enquiryDescription: "Tell us about your audience, your email platform, and whether you need help with new signups, list cleanup, or segmentation.",
};

export const metadata = contactServiceMetadata(content);

export default function EmailListBuildingPage() {
  return <ContactServicePage content={content} />;
}
