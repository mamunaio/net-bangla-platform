import { servicesFaq } from "./services-faq";
import { siteConfig } from "./site";

const [services, contact, ...otherQuestions] = servicesFaq;

export const publicFaqQuestions = [
  {
    ...services,
    answer: "We provide contact center and CRM support, B2B and B2C lead generation, SEO, digital marketing, and back-office services such as finance and accounting BPO, data analytics, visualization, and business intelligence. We also help with IT outsourcing, website and e-commerce development, UI/UX, branding, and automation.",
  },
  {
    ...contact,
    answer: `Email us at ${siteConfig.email}, call ${siteConfig.phone}, or use the Contact page to send an enquiry and find our office details.`,
  },
  ...otherQuestions,
];

export const partners = [
  { name: "Absolute Reports", image: "absolute-reports.webp" },
  { name: "Serimag", image: "serimag.webp" },
  { name: "CMC", image: "cmc.png" },
  { name: "Infobip", image: "infobip.webp" },
  { name: "elitbuzz", image: "elitbuzz.webp" },
  { name: "AllGoVision", image: "allgovision.webp" },
  { name: "Techshino", image: "techshino.webp" },
  { name: "Huachuang Guojing", image: "huachuang-guojing.webp" },
  { name: "Wincle Energy", image: "wincle-energy.webp" },
  { name: "ZJHT", image: "zjht.webp" },
  { name: "Risen Energy", image: "risen.webp" },
  { name: "Group-IB", image: "group-ib.webp" },
  { name: "Sinovatio", image: "sinovatio.webp" },
];

export const associations = [
  { name: "Bangladesh Association of Software and Information Services (BASIS)", image: "basis.webp" },
  { name: "Bangladesh Association of Contact Center and Outsourcing (BACCO)", image: "bacco.webp" },
  { name: "Bangladesh Sustainable and Renewable Energy Association (BSREA)", image: "bsrea.webp" },
];
