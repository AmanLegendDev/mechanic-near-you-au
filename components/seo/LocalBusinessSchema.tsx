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

    email: "mailto:ankitbedi176@gmail.com",

    description:
      "Professional mobile mechanic services across Melbourne and the Wyndham region. Car servicing, diagnostics, brake repairs, battery replacement, roadside assistance, logbook servicing and vehicle inspections.",

    priceRange: "$$",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "Victoria",
      postalCode: "",
      addressCountry: "AU",
    },

    areaServed: [
      {
        "@type": "City",
        name: "Melbourne",
      },
      {
        "@type": "City",
        name: "Wyndham Vale",
      },
      {
        "@type": "City",
        name: "Werribee",
      },
      {
        "@type": "City",
        name: "Tarneit",
      },
      {
        "@type": "City",
        name: "Point Cook",
      },
      {
        "@type": "City",
        name: "Hoppers Crossing",
      },
      {
        "@type": "City",
        name: "Eynesbury",
      },
    ],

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

    hasMap:
      "https://maps.app.goo.gl/J9QpnptqpSEjL3Y6?g_st=iw",

    sameAs: [
      "https://maps.app.goo.gl/J9QpnptqpSEjL3Y6?g_st=iw",
    ],

    contactPoint: {
      "@type": "ContactPoint",

      telephone: "+61406396397",

      contactType: "customer service",

      areaServed: "AU",

      availableLanguage: "English",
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