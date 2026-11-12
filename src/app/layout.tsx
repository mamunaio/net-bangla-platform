import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "@/context/EnquiryContext";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { EnquiryDialog } from "@/components/dialogs/EnquiryDialog";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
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
    "Contact Center",
  ],
  authors: [{ name: "Net Bangla Limited" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Net Bangla Limited",
    title: "Net Bangla Limited — Business & Technology Services",
    description:
      "Enabling enterprise. Advancing possibilities. Business outsourcing, technology, and digital transformation for public institutions and ambitious organisations.",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${newsreader.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#faf9f5] text-[#18181b] antialiased">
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
