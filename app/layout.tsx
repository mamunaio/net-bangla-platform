import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Oswald, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { EnquiryDialog } from "@/components/dialogs/EnquiryDialog";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2437",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://netbanglaltd.com"),
  title: {
    default: "Net Bangla Limited — Business & Technology Services",
    template: "%s | Net Bangla Limited",
  },
  description:
    "Net Bangla Limited provides business process outsourcing, technology engineering, AI automation, and digital transformation for public institutions and enterprise clients.",
  keywords: [
    "Net Bangla",
    "Net Bangla Limited",
    "BPO Bangladesh",
    "IT Outsourcing Bangladesh",
    "Data Center Bangladesh",
    "AI Automation",
    "Contact Center Services",
    "B2B Lead Generation",
    "Finance BPO",
    "Dhaka BPO Company",
  ],
  authors: [{ name: "Net Bangla Limited", url: "https://netbanglaltd.com" }],
  creator: "Net Bangla Limited",
  publisher: "Net Bangla Limited",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://netbanglaltd.com",
    siteName: "Net Bangla Limited",
    title: "Net Bangla Limited — Business & Technology Services",
    description:
      "Enabling enterprise. Advancing possibilities. Business outsourcing, technology, and digital transformation for public institutions and ambitious organisations.",
    images: [
      {
        url: "/hero/corporate-handshake.jpg",
        width: 1200,
        height: 630,
        alt: "Net Bangla Limited Strategic Outsourcing Partnership",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Net Bangla Limited — Business & Technology Services",
    description:
      "Your Trusted Outsourcing Partner. Omnichannel contact centers, finance BPO, data processing, and AI automation.",
    images: ["/hero/corporate-handshake.jpg"],
    creator: "@netbanglaltd",
  },
  icons: {
    icon: [
      { url: "/brand/net-bangla-symbol.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/brand/net-bangla-symbol.png", sizes: "512x512", type: "image/png" },
    ],
  },
};

// Rich Schema.org Structured Data for Search Engines & AI Discovery
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://netbanglaltd.com/#organization",
      name: "Net Bangla Limited",
      url: "https://netbanglaltd.com",
      logo: "https://netbanglaltd.com/brand/net-bangla-logo-white.svg",
      image: "https://netbanglaltd.com/hero/corporate-handshake.jpg",
      description:
        "Enterprise Business Process Outsourcing (BPO), contact center operations, IT enabled services, and AI automation partner.",
      telephone: "+8801970711632",
      email: "info@netbanglaltd.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Level # 02 & 03, House # 07, Road # 11, Block # L, Sector # 03, Aftabnagar",
        addressLocality: "Dhaka",
        postalCode: "1212",
        addressCountry: "BD",
      },
      sameAs: [
        "https://www.linkedin.com/company/net-bangla-limited",
        "https://www.facebook.com/netbanglaltd",
        "https://twitter.com/netbanglaltd",
        "https://instagram.com/netbanglaltd",
        "https://www.youtube.com/@netbanglalimited",
      ],
      memberOf: [
        {
          "@type": "Organization",
          name: "BTRC (Bangladesh Telecommunication Regulatory Commission)",
          description: "Licensed Statutory Call Center & BPO Operator",
        },
        {
          "@type": "Organization",
          name: "BASIS (Bangladesh Association of Software & Information Services)",
          description: "Apex Software & Information Services Member",
        },
        {
          "@type": "Organization",
          name: "BACCO (Bangladesh Association of Contact Center & Outsourcing)",
          description: "Apex BPO Trade Body Member",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Enterprise BPO & Technology Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Contact Center Services",
              description: "24/7 omnichannel customer care, technical support, and E1/SIP trunks.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "B2B & B2C Lead Generation",
              description: "High-conversion sales outreach, prospect research, and qualified pipelines.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Data Processing & Back Office",
              description: "Data validation, transaction processing, indexing, and transcription.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Finance & Accounting (F&A) BPO",
              description: "General ledger reconciliation, payroll, accounts payable/receivable.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "SEO & Digital Marketing",
              description: "Enterprise search optimization, digital strategy, and performance growth.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://netbanglaltd.com/#website",
      url: "https://netbanglaltd.com",
      name: "Net Bangla Limited",
      publisher: {
        "@id": "https://netbanglaltd.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${manrope.variable} ${inter.variable} ${oswald.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f8f9fb] text-[#191a1e] antialiased">
        <EnquiryProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
          <EnquiryDialog />
        </EnquiryProvider>
      </body>
    </html>
  );
}
