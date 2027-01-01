import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UtmCapture from "@/components/UtmCapture";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal"],
  variable: "--font-sora",
  display: "swap",
});

const siteTitle = "Immediate Connect | AI-Powered Trading Platform";
const siteDescription =
  "Immediate Connect puts AI market analysis, smart trading signals, risk controls, and a free demo account in one place. Learn the markets, practice without risk, and trade with confidence.";

export const metadata: Metadata = {
  metadataBase: new URL("https://immediateconnect.biz"),
  title: {
    default: siteTitle,
    template: "%s | Immediate Connect",
  },
  description: siteDescription,
  keywords: [
    "Immediate Connect",
    "AI trading platform",
    "AI trading signals",
    "AI market analysis",
    "trading risk management",
    "demo trading account",
    "crypto trading platform",
    "forex trading tools",
    "stock market analysis",
    "online trading",
    "learn to trade",
  ],
  authors: [{ name: "Immediate Connect" }],
  creator: "Immediate Connect",
  publisher: "Immediate Connect",
  verification: {
    google: "LMJ6usoqMASOEYLAQxlWTYCW9WiJ8OXD-9RTg3M6cR0",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://immediateconnect.biz",
    siteName: "Immediate Connect",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/icon.svg",
        width: 512,
        height: 512,
        alt: "Immediate Connect logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/icon.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Immediate Connect",
  url: "https://immediateconnect.biz",
  logo: "https://immediateconnect.biz/icon.svg",
  description: siteDescription,
  sameAs: ["https://x.com/immediateconnect", "https://www.linkedin.com/company/immediateconnect"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body className={`${inter.variable} ${sora.variable} font-sans antialiased`} suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  window.addEventListener('load', function () {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-ND78X9MV';
    document.head.appendChild(s);
  });`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <UtmCapture />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
