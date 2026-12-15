import type { MetadataRoute } from "next";
import { divisionsData, getServicePagePath } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://netbanglaltd.com";
  const paths = ["", "/about", "/team", "/services", "/ai-automation", "/success-stories", "/sales-enquiry", "/technology-partners", "/contact", "/our-certification", "/privacy-policy", "/data-security", "/faq", "/company-business-profile"];

  for (const division of divisionsData) {
    paths.push(`/services/${division.slug}`);
    for (const service of division.services) {
      const path = getServicePagePath(division.slug, service.slug);
      if (path) paths.push(path);
    }
  }

  return paths.map((path) => ({ url: `${baseUrl}${path}` }));
}
