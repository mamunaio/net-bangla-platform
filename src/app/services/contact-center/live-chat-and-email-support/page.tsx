import { Bot, Mail, MessageCircle, MessagesSquare, Video } from "lucide-react";
import { inboundCallServicePath, liveChatEmailServicePath } from "@/content/services";
import { ContactServicePage, contactServiceMetadata, type ContactServiceContent } from "../contact-service-page";

const content: ContactServiceContent = {
  sectionPrefix: "live-chat-email",
  pageId: "live-chat-email-page",
  path: liveChatEmailServicePath,
  name: "Live Chat and Email Support",
  titlePrefix: "Live chat and",
  titleHighlight: "email support",
  exploreLabel: "Explore support channels",
  enquiryTitle: "ongoing support plan",
  metadataTitle: "Live Chat and Email Support",
  description: "Answer customer questions in real time over live chat and manage email requests through a shared ticket queue, with clear handoffs for issues that need more help.",
  photo: {
    url: "/chat-email/support-specialist.webp",
    width: 1440,
    height: 960,
    alt: "A support specialist wearing a headset while reviewing paperwork",
  },
  capabilities: [
    {
      title: "Live chat support",
      description: "Help customers in real time. Agents can manage concurrent conversations within the limits agreed for your team.",
      icon: MessageCircle,
    },
    {
      title: "Email support",
      description: "Give customers a channel they can use whenever it suits them. Track, prioritize, and follow up on requests through your ticketing workflow.",
      icon: Mail,
    },
    {
      title: "Social media support",
      description: "Monitor agreed social channels, respond to enquiries and feedback, and move sensitive conversations to a private channel.",
      icon: MessagesSquare,
    },
    {
      title: "Video chat support",
      description: "Use face-to-face assistance, demonstrations, or screen sharing when an issue is easier to explain visually.",
      icon: Video,
    },
    {
      title: "Chatbot integration",
      description: "Use chatbots for routine questions and route complex requests to a human agent with the conversation history.",
      icon: Bot,
    },
  ],
  operations: {
    heading: "Keep customer conversations",
    highlight: "connected.",
    description: "We work with your team to understand how customers contact you and where conversations get stuck. Then we agree on response guidelines and how to hand off issues between channels.",
    notes: [
      "Set coverage hours, response targets, and escalation rules for each channel.",
      "Keep customer context with the ticket so the next agent can pick up where the conversation left off.",
      "Review common questions and feedback to improve help articles, templates, and chatbot responses.",
    ],
    image: {
      url: "/partner-success/cx-workspace.jpg",
      alt: "Colleagues working together at a computer in a shared workspace",
      position: "100% center",
    },
    relatedLink: { href: inboundCallServicePath, label: "Explore inbound voice support" },
  },
  enquiryDescription: "Tell us which channels you use, how many conversations you handle, and what coverage your customers need.",
};

export const metadata = contactServiceMetadata(content);

export default function LiveChatEmailSupportPage() {
  return <ContactServicePage content={content} />;
}
