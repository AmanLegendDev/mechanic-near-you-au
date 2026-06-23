import {
  Space_Grotesk,
  Manrope,
  Great_Vibes,
  Italianno,
  Bebas_Neue,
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

export const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

export const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

export const italianno = Italianno({
  subsets: ["latin"],
  weight: "400",
});