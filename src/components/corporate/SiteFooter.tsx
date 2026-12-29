import Link from "next/link";
import { siteConfig } from "@/content/site";
import { SocialIcon, WhatsAppIcon } from "./BrandIcons";
import { divisionsData } from "@/content/services";

const company = [
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Our Success", href: "/success-stories" },
  { label: "Technology Partners", href: "/technology-partners" },
  { label: "Certifications", href: "/our-certification" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const servicesLinks = [
  { label: "AI & Automation", href: "/ai-automation" },
  ...divisionsData.map(({ slug, title }) => ({ label: title, href: "/services/" + slug })),
];

export function SiteFooter() {
  const { footer } = siteConfig;
  const socials = footer.socials.filter(({ platform }) => ["linkedin", "facebook", "twitter", "instagram"].includes(platform));

  return (
    <footer className="cx-footer">
      <div className="cx-wrap cx-footer-grid">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/net-bangla-logo-white.svg" alt="Net Bangla Limited" width={669} height={235} />
          <p>{siteConfig.description}</p>
          <div className="cx-footer-social">
            {socials.map((social) => social.href ? (
              <a key={social.platform} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Net Bangla on ${social.label}`} title={social.label}>
                <SocialIcon platform={social.platform} />
              </a>
            ) : (
              <span key={social.platform}><SocialIcon platform={social.platform} /></span>
            ))}
          </div>
        </div>

        <nav aria-labelledby="ft-services">
          <h2 id="ft-services">Services</h2>
          <ul>
            {servicesLinks.map((link) => <li key={link.href}><Link href={link.href} prefetch={false}>{link.label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-labelledby="ft-company">
          <h2 id="ft-company">Company</h2>
          <ul>
            {company.map((link) => <li key={link.href}><Link href={link.href} prefetch={false}>{link.label}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h2>Offices</h2>
          <ul>
            {footer.locations.map((location) => (
              <li key={location.name}>
                <address><strong>{location.name}</strong>{location.address}</address>
              </li>
            ))}
            <li>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${siteConfig.phone}`} className="cx-footer-wa"><WhatsAppIcon />{siteConfig.phone}</a><br />
              <a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="cx-footer-bottom">
        <div className="cx-wrap">
          <span>{footer.copyright}</span>
          <nav aria-label="Legal">
            <Link href="/privacy-policy" prefetch={false}>Privacy Policy</Link>
            <Link href="/data-security" prefetch={false}>Data Security</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
