import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["600", "800"],
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#040817",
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
        className={`${bricolage.variable} ${figtree.variable} antialiased selection:bg-[#4d6bff] selection:text-white`}
      >
        {/* Backdrop aurora blobs and grid */}
        <div className="bg" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>

        <Suspense fallback={null}><Header /></Suspense>
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
