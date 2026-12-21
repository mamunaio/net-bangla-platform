import { Database, Headset, Megaphone, Network, Search, ShieldCheck, SunMedium, Target, type LucideIcon } from "lucide-react";

/** One icon per service division, shared by the mega menu and the services pages. */
export const divisionIcons: Record<string, LucideIcon> = {
  "contact-center": Headset,
  "lead-generation": Target,
  seo: Search,
  "digital-marketing": Megaphone,
  "data-back-office": Database,
  "it-enabled-services": Network,
  "solar-power-solutions": SunMedium,
  "safety-security": ShieldCheck,
};

export function divisionIcon(slug: string): LucideIcon {
  return divisionIcons[slug] ?? Database;
}
