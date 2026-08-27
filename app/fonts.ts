import {
  Space_Grotesk,
  Manrope,
  Cinzel,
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