export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",

    "@id": "https://www.mechanicnearyou.com.au/#organization",

    name: "Mechanic Near You",

    url: "https://www.mechanicnearyou.com.au/",

    logo: {
      "@type": "ImageObject",
      url: "https://www.mechanicnearyou.com.au/logo.png",
    },

    image: "https://www.mechanicnearyou.com.au/logo.png",

    description:
      "Fully mobile mechanic based in Wyndham Vale, Victoria, providing car servicing, logbook servicing, repairs, battery replacement, breakdown assistance, diagnostics and pre-purchase vehicle inspections across Melbourne's western suburbs and the Geelong corridor.",

    telephone: "+61406396397",

    taxID: "54 702 592 836",

    employee: { "@id": "https://www.mechanicnearyou.com.au/#ankit-bedi" },

    email: "hello@mechanicnearyou.com.au",

    address: {
      "@type": "PostalAddress",
      streetAddress: "19 Wollahra Rise",
      addressLocality: "Wyndham Vale",
      postalCode: "3024",
      addressRegion: "VIC",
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
        name: "Hoppers Crossing",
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
        name: "Geelong",
      },
    ],

    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+61406396397",
      contactType: "customer service",
      areaServed: "AU",
      availableLanguage: "English",
    },

    sameAs: [
      "https://maps.app.goo.gl/J9QGpnptqpSEjL3Y6",
      "https://www.facebook.com/people/Mechanic-Near-You-Auto-Service/61569004341285/",
      "https://www.instagram.com/mechanic_near_auto_servie",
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