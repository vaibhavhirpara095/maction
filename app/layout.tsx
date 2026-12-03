import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import ClientLayoutWrapper from "@/components/layout/client-layout-wrapper";
import { Toaster } from "sonner";
import CookieConsent from "@/components/consent/cookie-consent";
import JsonLd from "@/components/seo/json-ld";
import ScrollTracker from "@/components/seo/scroll-tracker";
import { publicEnv, SITE_URL } from "@/lib/env";
import { SITE_NAME } from "@/lib/seo";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Site-wide defaults only. Canonical URLs are deliberately NOT set here: a
// root-level canonical is inherited by every route that forgets its own, which
// would point those pages at the homepage. Each page sets its own canonical,
// og:url and social titles through pageMetadata() in lib/seo.ts. The default
// share image comes from app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Market Research, Data Analytics & Consulting | Maction Consulting",
    template: "%s | Maction Consulting",
  },
  description:
    "Maction Consulting is a market research and data analytics company providing research design, fieldwork, data processing, analytics and business consulting since 2015.",
  applicationName: SITE_NAME,
  category: "Market research",
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
        <Toaster position="top-right" richColors />
        <CookieConsent gaId={publicEnv.NEXT_PUBLIC_GA_ID} />
        <JsonLd />
        <ScrollTracker />
      </body>
    </html>
  );
}