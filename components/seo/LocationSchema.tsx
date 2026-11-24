interface LocationSchemaProps {
  name: string;
  slug: string;
  description: string;
  latitude: number;
  longitude: number;
}

export default function LocationSchema({
  name,
  slug,
  description,
  latitude,
  longitude,
}: LocationSchemaProps) {
  const url = `https://www.mechanicnearyou.com.au/locations/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",

    "@id": `${url}#localbusiness`,

    name: `Mechanic Near You - ${name}`,

    url,

    image: "https://www.mechanicnearyou.com.au/logo.png",

    logo: "https://www.mechanicnearyou.com.au/logo.png",

    description,

    telephone: "+61406396397",

    email: "hello@mechanicnearyou.com.au",

    priceRange: "$$",

    address: {
      "@type": "PostalAddress",
      addressLocality: name,
      addressRegion: "Victoria",
      addressCountry: "AU",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude,
      longitude,
    },

    areaServed: {
      "@type": "City",
      name,
    },

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",

        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],

        opens: "07:00",

        closes: "20:00",
      },
    ],

    contactPoint: {
      "@type": "ContactPoint",

      telephone: "+61406396397",

      contactType: "customer service",

      availableLanguage: "English",
    },

    hasMap:
      "https://maps.app.goo.gl/J9QpnptqpSEjL3Y6?g_st=iw",

    sameAs: [
      "https://maps.app.goo.gl/J9QpnptqpSEjL3Y6?g_st=iw",
    ],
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