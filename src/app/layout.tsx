import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { IBM_Plex_Sans, Inter } from "next/font/google";
import "./globals.css";
import "./corporate.css";
import { HeaderBar, SiteHeader } from "@/components/corporate/SiteHeader";
import { SiteFooter } from "@/components/corporate/SiteFooter";
import { Assistant } from "@/components/corporate/Assistant";
import { SmoothScroll } from "@/components/corporate/SmoothScroll";
import { BackToTop } from "@/components/ui/BackToTop";

const display = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f6fa",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://netbanglaltd.com"),
  title: "Net Bangla Ltd – Empowering Businesses With Technology, Innovation & Infrastructure",
  description:
    "Net Bangla Limited is a diversified technology and infrastructure solutions company delivering IT, Telecom, BPO, AI & Automation, Cyber Security, Power and Renewable Energy services.",
  keywords: [
    "Net Bangla Ltd",
    "BPO Bangladesh",
    "IT Solutions Bangladesh",
    "Telecom and Network Solutions",
    "Cyber Security",
    "Renewable Energy Solutions",
    "Contact Center Outsourcing",
    "Lead Generation",
    "Data Processing",
    "Aftabnagar Dhaka",
    "BTRC Licensed Operator",
  ],
  authors: [{ name: "Net Bangla Ltd" }],
  openGraph: {
    title: "Net Bangla Ltd – Empowering Businesses With Technology, Innovation & Infrastructure",
    description:
      "Innovative IT, Telecom, BPO, AI & Automation, Cyber Security, Power and Renewable Energy solutions for Bangladesh and international markets.",
    url: "https://netbanglaltd.com",
    siteName: "Net Bangla Ltd",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Net Bangla Ltd – Empowering Businesses With Technology, Innovation & Infrastructure",
    description:
      "Diversified technology, business services and infrastructure solutions from Net Bangla Limited.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Net Bangla Ltd",
  url: "https://netbanglaltd.com",
  logo: "https://netbanglaltd.com/icon.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+88 01970 711632",
    contactType: "customer service",
    email: "info@netbanglaltd.com",
    areaServed: ["BD", "DK", "CA", "US", "GB", "HK"],
    availableLanguage: ["English", "Bengali"],
  },
  address: [
    {
      "@type": "PostalAddress",
      streetAddress:
        "Level # 02&03, House # 07, Road # 11, Block # L, Sector # 03, Aftabnagar",
      addressLocality: "Dhaka",
      postalCode: "1212",
      addressCountry: "BD",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Thuresensgade 9 A, st th",
      addressLocality: "Odense C",
      postalCode: "5000",
      addressCountry: "DK",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "STYA Consulting Inc",
      addressLocality: "Montreal",
      addressRegion: "QC",
      addressCountry: "CA",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-theme="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${display.variable} ${body.variable} antialiased selection:bg-[#4a46a8] selection:text-white`}
      >
        <Suspense fallback={<HeaderBar />}><SiteHeader /></Suspense>
        {children}
        <SiteFooter />
        <SmoothScroll />
        <BackToTop />
        <Suspense fallback={null}><Assistant /></Suspense>
      </body>
    </html>
  );
}
