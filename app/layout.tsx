import type { Metadata } from "next";
import "./globals.css";

import {
  spaceGrotesk,
  manrope,
} from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://mechanicnearyou.com.au"),

  title: {
    default: "Mechanic Near You",
    template: "%s | Mechanic Near You",
  },

  description:
    "Professional mobile mechanic services across Melbourne and Wyndham region. Car servicing, diagnostics, battery replacement, brake repairs, roadside assistance, logbook servicing and vehicle inspections at your location.",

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
    },
  ],

  creator: "Mechanic Near You",
  publisher: "Mechanic Near You",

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
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://mechanicnearyou.com.au",

    title: "Mechanic Near You",

    description:
      "Trusted mobile mechanic services across Melbourne, Wyndham Vale, Werribee, Tarneit, Point Cook and surrounding suburbs.",

    siteName: "Mechanic Near You",

    images: [
      {
        url: "/favicon.ico",
        width: 512,
        height: 512,
        alt: "Mechanic Near You",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Mechanic Near You",

    description:
      "Professional mobile mechanic services across Melbourne and Wyndham region.",

    images: ["/favicon.ico"],
  },

  category: "Automotive",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${manrope.variable}`}
      >
        {children}
      </body>
    </html>
  );
}