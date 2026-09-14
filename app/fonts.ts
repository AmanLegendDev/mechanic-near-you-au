import {
  Space_Grotesk,
  Manrope,
  Cinzel,
  EB_Garamond,
} from "next/font/google";

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-eb-garamond",
  display: "swap",
});