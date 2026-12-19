"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Bot, ChevronDown, FileText, Mail, Menu, Phone, X } from "lucide-react";
import { aiSolutions } from "@/content/ai-solutions";
import { siteConfig } from "@/content/site";
import { divisionsData } from "@/content/services";
import { divisionIcon } from "./divisionIcons";

const nav: { label: string; href: string; dropdown?: boolean; featured?: boolean }[] = [
  { label: "AI & Automation", href: "/ai-automation", featured: true },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Partners", href: "/technology-partners" },
  { label: "Contact", href: "/contact" },
];

/** Divisions as the mega menu shows them: the first few services of each. */
const megaDivisions = divisionsData.map((division) => ({
  slug: division.slug,
  title: division.title,
  tagline: division.tagline,
  Icon: divisionIcon(division.slug),
  services: division.services.slice(0, 4).map(({ slug, title }) => ({ href: `/services/${division.slug}/${slug}`, title })),
  more: Math.max(0, division.services.length - 4),
}));

const services = [
  ...divisionsData.map(({ slug, title, tagline }) => ({ href: "/services/" + slug, title, tagline })),
  { href: "/services", title: "All services", tagline: "Overview of every service we deliver." },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

/** Header that marks the current page. Wrap it in Suspense. */
export function SiteHeader() {
  return <HeaderBar pathname={usePathname()} />;
}

/** The header itself; without a pathname no link is marked current. */
export function HeaderBar({ pathname = "" }: { pathname?: string }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedByHover = useRef(false);

  // Mouse users open the mega menu by hovering; a short delay lets the
  // pointer travel from the button into the panel.
  const hoverOpen = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (!servicesOpen) openedByHover.current = true;
    setServicesOpen(true);
  };
  const hoverClose = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Close menus when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setServicesOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <div className="cx-topbar">
        <div className="cx-wrap">
          <div className="cx-topbar-links">
            <a href={"tel:" + siteConfig.phone.replace(/\s/g, "")}><Phone aria-hidden="true" />{siteConfig.phone}</a>
            <a className="cx-topbar-hide-sm" href={"mailto:" + siteConfig.email}><Mail aria-hidden="true" />{siteConfig.email}</a>
          </div>
          <a href={siteConfig.header.cta.href}><FileText aria-hidden="true" />Business profile</a>
        </div>
      </div>

      <header className="cx-header" id="hd">
      <div className="cx-wrap">
      <div className="cx-nav-shell">
      <nav className="cx-nav" aria-label="Main Navigation">
        <Link href="/" className="cx-logo" aria-label="Net Bangla home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/net-bangla-logo-nav.webp" alt="" width={480} height={169} />
        </Link>

        <ul className="cx-menu">
          {nav.map((item) => item.dropdown ? (
            <li key={item.href} ref={servicesRef} className="cx-menu-mega" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
              <button
                type="button"
                className="cx-menu-link"
                aria-expanded={servicesOpen}
                aria-controls="cx-services-menu"
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                onClick={() => {
                  // A click right after a hover-open keeps the menu open.
                  if (openedByHover.current) openedByHover.current = false;
                  else setServicesOpen((open) => !open);
                }}
              >
                {item.label}<ChevronDown aria-hidden="true" />
              </button>
              <div className="cx-mega" id="cx-services-menu" data-open={servicesOpen || undefined}>
                <div className="cx-mega-grid">
                  {megaDivisions.map(({ slug, title, tagline, Icon, services: links, more }) => (
                    <div key={slug} className="cx-mega-col">
                      <Link href={`/services/${slug}`} className="cx-mega-head" onClick={() => setServicesOpen(false)}>
                        <span className="cx-mega-icon"><Icon aria-hidden="true" /></span>
                        <span>
                          <strong>{title}</strong>
                          <small>{tagline}</small>
                        </span>
                      </Link>
                      <ul>
                        {links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} onClick={() => setServicesOpen(false)}>{link.title}</Link>
                          </li>
                        ))}
                        {more > 0 && (
                          <li>
                            <Link href={`/services/${slug}`} className="cx-mega-more" onClick={() => setServicesOpen(false)}>
                              +{more} more<ArrowRight aria-hidden="true" />
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                  <div className="cx-mega-feature">
                    <span className="cx-mega-icon"><Bot aria-hidden="true" /></span>
                    <strong>AI & Automation</strong>
                    <ul>
                      {aiSolutions.map(({ slug, name }) => (
                        <li key={slug}>
                          <Link href={`/ai-automation#${slug}`} onClick={() => setServicesOpen(false)}>{name}</Link>
                        </li>
                      ))}
                    </ul>
                    <Link href="/ai-automation" className="cx-btn cx-btn-light" onClick={() => setServicesOpen(false)}>
                      Explore AI & Automation<ArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <div className="cx-mega-foot">
                  <span>Not sure which service fits? Tell us what you need.</span>
                  <span className="cx-mega-foot-links">
                    <Link href="/services" className="cx-link" onClick={() => setServicesOpen(false)}>All services<ArrowRight aria-hidden="true" /></Link>
                    <Link href="/sales-enquiry" className="cx-link" onClick={() => setServicesOpen(false)}>Talk to sales<ArrowRight aria-hidden="true" /></Link>
                  </span>
                </div>
              </div>
            </li>
          ) : (
            <li key={item.href}>
              <Link href={item.href} className={item.featured ? "cx-menu-link cx-menu-featured" : "cx-menu-link"} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="cx-nav-actions">
          <Link href="/sales-enquiry" className="cx-btn cx-btn-primary">Sales enquiry</Link>
          <button
            type="button"
            className="cx-burger"
            aria-expanded={mobileOpen}
            aria-controls="cx-mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="cx-mobile" id="cx-mobile-menu">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>{item.label}</Link>
                {item.dropdown && (
                  <ul className="cx-mobile-sub">
                    {services.slice(0, -1).map((service) => (
                      <li key={service.href}><Link href={service.href}>{service.title}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li><Link href="/sales-enquiry" className="cx-btn cx-btn-primary">Sales enquiry</Link></li>
          </ul>
        </div>
      )}
      </div>
      </div>
      </header>
    </>
  );
}
