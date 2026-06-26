import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mechanic Near You",
    short_name: "Mechanic",
    description:
      "Professional mobile mechanic services across Melbourne and the Wyndham region. Car servicing, diagnostics, battery replacement, brake repairs, roadside assistance, logbook servicing and vehicle inspections at your location.",

    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#111827",

    lang: "en-AU",

    categories: [
      "automotive",
      "business",
      "services",
    ],

    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}