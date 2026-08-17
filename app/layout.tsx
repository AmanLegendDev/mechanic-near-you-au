import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import FloatingCallButton from "@/components/FloatingCallButton";
import { spaceGrotesk, manrope } from "./fonts";

import OrganizationSchema from "@/components/seo/OrganizationSchema";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import WebsiteSchema from "@/components/seo/WebsiteSchema";
const siteUrl = "https://mechanicnearyou.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  manifest: "/manifest.webmanifest",
  
  title: {
    default: "Mobile Mechanic Wyndham Vale VIC 3024 | Same-Day Car Service & Repairs",
    template: "%s",
  },
 
 verification: {
  google: "vWHymL6ltWGzORm_u2zjUqyXUCp8P8NdQVLFElgFDoM",
  other: {
    "msvalidate.01": "6C56034BC8A4093CC1774D376348B66E",
  },
},

  description:
    "Need a mobile mechanic in Wyndham Vale? We come to your home, work or roadside for servicing, brakes, batteries and diagnostics. Same-day bookings, upfront pricing. Call 0406 396 397.",

  keywords: [
    "mobile mechanic Melbourne",
    "mobile mechanic Wyndham Vale",
    "mobile mechanic Werribee",
    "mobile mechanic Hoppers Crossing",
    "mobile mechanic Tarneit",
    "mobile mechanic Point Cook",
    "mobile mechanic Eynesbury",
    "car service Melbourne",
    "roadside assistance Melbourne",
    "battery replacement Melbourne",
    "brake repairs Melbourne",
    "vehicle diagnostics Melbourne",
    "logbook service Melbourne",
    "mechanic near me",
    "emergency mechanic Melbourne",
  ],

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
    icon: [
      {
        url: "/favicon.ico",
      },
    ],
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
      "Professional mobile mechanic services across Melbourne and Wyndham region.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mechanic Near You",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mobile Mechanic Melbourne | Mechanic Near You",
    description:
      "Professional mobile mechanic services across Melbourne and Wyndham region.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111827",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable}`}
      >
  <OrganizationSchema />
  <LocalBusinessSchema />
  <WebsiteSchema />
{children}
  <FloatingCallButton />
  <GoogleAnalytics gaId="G-S9RW7M6Z3K" />
      </body>
    </html>
  );
}