import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";

import FloatingCallButton from "@/components/FloatingCallButton";
import { spaceGrotesk, manrope, ebGaramond } from "./fonts";

import OrganizationSchema from "@/components/seo/OrganizationSchema";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import WebsiteSchema from "@/components/seo/WebsiteSchema";
import CallTracking from "@/components/CallTracking";
import GaAdminGuard from "@/components/GaAdminGuard";

const siteUrl = "https://www.mechanicnearyou.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  manifest: "/manifest.webmanifest",

  title: {
    default:
      "Mobile Mechanic Wyndham Vale VIC 3024 | Same-Day Car Service & Repairs",
    template: "%s",
  },

  description:
    "Need a mobile mechanic in Wyndham Vale? We come to your home, work or roadside for servicing, brakes, batteries and diagnostics. Same-day bookings, upfront pricing. Call 0406 396 397.",

  verification: {
    google: "vWHymL6ltWGzORm_u2zjUqyXUCp8P8NdQVLFElgFDoM",
    other: {
      "msvalidate.01": "6C56034BC8A4093CC1774D376348B66E",
    },
  },

  applicationName: "Mechanic Near You",

  authors: [
    {
      name: "Mechanic Near You",
      url: siteUrl,
    },
  ],

  creator: "Mechanic Near You",
  publisher: "Mechanic Near You",
  category: "Automotive",

  alternates: {
    canonical: siteUrl,
    languages: {
      "en-AU": siteUrl,
    },
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,

    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  referrer: "origin-when-cross-origin",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Mechanic Near You",
  },

  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: "Mechanic Near You",

    title: "Mobile Mechanic Melbourne | Mechanic Near You",

    description:
      "Professional fully mobile mechanic services across Melbourne's western suburbs and the Geelong corridor.",

    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mechanic Near You mobile mechanic services in Melbourne",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Mobile Mechanic Melbourne | Mechanic Near You",

    description:
      "Professional fully mobile mechanic services across Melbourne's western suburbs and the Geelong corridor.",

    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111827",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable} ${ebGaramond.variable} h-full antialiased`}
      >
        <OrganizationSchema />
        <LocalBusinessSchema />
        <WebsiteSchema />
        <CallTracking />
        {children}

        <FloatingCallButton />

        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(/^\\/(admin|login|dashboard)(\\/|$)/.test(location.pathname)){window['ga-disable-G-S9RW7M6Z3K']=true}",
          }}
        />
        <GaAdminGuard />
        <GoogleAnalytics gaId="G-S9RW7M6Z3K" />
      </body>
    </html>
  );
}