import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";

function SocialIcon({ platform }: { platform: string }) {
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.332 1.357-.053.211-.174.256-.402.151-1.499-.696-2.435-2.887-2.435-4.646 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
        </svg>
      );
    case "behance":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.146 0-5.5-2.127-5.5-5.5 0-3.479 2.457-5.5 5.5-5.5 3.111 0 5.109 2.063 5.371 4.886h-8.324c.068 1.455.972 2.714 2.894 2.714 1.375 0 2.296-.64 2.658-1.6h2.127zm-7.679-4.5h5.5c-.131-1.325-1.111-2.1-2.721-2.1-1.61 0-2.648.775-2.779 2.1zm-8.047 7.5h-8v-16h7.795c2.474 0 4.205 1.157 4.205 3.738 0 1.545-.785 2.648-1.921 3.238 1.542.544 2.421 1.954 2.421 3.743 0 2.92-2.164 5.281-4.5 5.281zm-5.5-6.5h3.332c1.429 0 2.168-.696 2.168-1.848 0-1.22-.843-1.852-2.168-1.852h-3.332v3.7zm0-5.5h3.085c1.196 0 1.915-.615 1.915-1.685 0-1.127-.775-1.615-1.915-1.615h-3.085v3.3z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer() {
  const { footer } = siteConfig;

  return (
    <footer className="ft" role="contentinfo">
      <div className="w">
        <div className="fg">
          {/* Brand block */}
          <div>
            <b className="display text-[22px] font-extrabold text-white">
              {siteConfig.name}
            </b>
            <p className="mt-[14px] text-[var(--muted)] leading-relaxed max-w-[36ch]">
              {footer.brandDescription}
            </p>
            {/* Social media buttons */}
            <div className="ft-socials">
              {footer.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Net Bangla on ${social.label}`}
                  className={`ft-soc-btn ft-soc-${social.platform}`}
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Important links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Important links</h4>
            <ul className="grid gap-2.5 text-[var(--muted)] list-none p-0 m-0">
              {footer.importantLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Resources</h4>
            <ul className="grid gap-2.5 text-[var(--muted)] list-none p-0 m-0">
              {footer.resources.map((link) => (
                <li key={link.label}>
                  {["/privacy-policy", "/data-security", "/company-business-profile"].includes(link.href) ? (
                    <a href={link.href} className="hover:text-white transition-colors">{link.label}</a>
                  ) : (
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="lc">
            <h4 className="text-white font-semibold mb-4 text-base">Locations</h4>
            {footer.locations.map((loc) => (
              <div key={loc.name} className="mb-4 text-[var(--muted)] text-sm leading-relaxed">
                <b className="block text-white font-semibold">{loc.name}</b>
                {loc.address}
              </div>
            ))}
          </div>
        </div>

        {/* Huge gradient wordmark */}
        <div className="big display select-none" aria-hidden="true">
          <span>Net</span>
          <span>Bangla</span>
          <span>Ltd</span>
        </div>

        {/* Copyright row */}
        <div className="cp">
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
