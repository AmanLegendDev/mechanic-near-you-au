import { serviceAreas } from "@/data/serviceAreas";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",

    "@id": "https://mechanicnearyou.com.au/#localbusiness",

    name: "Mechanic Near You",

    url: "https://mechanicnearyou.com.au",

    image: "https://mechanicnearyou.com.au/logo.png",

    logo: "https://mechanicnearyou.com.au/logo.png",

    telephone: "+61406396397",

    email: "mailto:infomechanicnearyou@gmail.com",

    description:
      "Professional mobile mechanic services across Melbourne and the Wyndham region. Car servicing, diagnostics, brake repairs, battery replacement, roadside assistance, logbook servicing and vehicle inspections.",

    priceRange: "$$",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "Victoria",
      addressCountry: "AU",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: -37.8136,
      longitude: 144.9631,
    },

    areaServed: [
      {
        "@type": "City",
        name: "Melbourne",
      },

      ...serviceAreas.map((area) => ({
        "@type": "City",
        name: area.name,
      })),
    ],

    hasMap:
      "https://maps.app.goo.gl/J9QGpnptqpSEjL3Y6?g_st=iw",

    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+61406396397",
      contactType: "customer service",
      areaServed: "AU",
      availableLanguage: "English",
    },

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mechanic Near You Services",

      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Emergency Roadside Assistance",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Battery Replacement",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Brake Repairs",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Logbook Servicing",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pre Purchase Vehicle Inspection",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Car Diagnostics",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}