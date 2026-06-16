
import {
  Space_Grotesk,
  Manrope,
  Great_Vibes,
  Italianno ,
  Bebas_Neue,
  Cinzel 
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

const italianno = Italianno({
  subsets: ["latin"],
  weight: "400",
});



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
export { italianno };
export { greatVibes };
export { bebas };
export { cinzel };