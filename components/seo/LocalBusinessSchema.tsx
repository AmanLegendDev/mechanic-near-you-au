import { serviceAreas } from "@/data/serviceAreas";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/data/googleReviews";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",

    "@id": "https://www.mechanicnearyou.com.au/#localbusiness",

    name: "Mechanic Near You",

    alternateName: "Mechanic near you auto services",

    url: "https://www.mechanicnearyou.com.au/",

    image: "https://www.mechanicnearyou.com.au/logo.png",

    logo: {
      "@type": "ImageObject",
      url: "https://www.mechanicnearyou.com.au/logo.png",
    },

    telephone: "+61406396397",

    taxID: "54 702 592 836",

    email: "hello@mechanicnearyou.com.au",

    priceRange: "$$",

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: GOOGLE_RATING,
      reviewCount: GOOGLE_REVIEW_COUNT,
      bestRating: 5,
      worstRating: 1,
    },

    description:
      "Fully mobile mechanic servicing Melbourne's western suburbs and the Geelong corridor, including car servicing, logbook servicing, repairs, battery replacement, breakdown assistance and pre-purchase vehicle inspections at the customer's location.",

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

      ...serviceAreas.map((area) => ({
        "@type": "City",
        name: area.name,
      })),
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
        closes: "21:00",
      },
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

    sameAs: [
      "https://maps.app.goo.gl/J9QGpnptqpSEjL3Y6",
      "https://www.facebook.com/people/Mechanic-Near-You-Auto-Service/61569004341285/",
      "https://www.instagram.com/mechanic_near_auto_servie",
    ],

    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mechanic Near You Automotive Services",

      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile Car Servicing",
            serviceType: "Car servicing and inspection",
            providerMobility: "dynamic",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Logbook Servicing",
            serviceType: "Manufacturer-scheduled logbook servicing",
            providerMobility: "dynamic",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Battery Replacement",
            serviceType: "Mobile car battery diagnosis, replacement and testing",
            providerMobility: "dynamic",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jump Start Car Battery Service",
            serviceType: "Mobile battery testing and jump start assistance",
            providerMobility: "dynamic",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Brake Repairs",
            serviceType: "Mobile brake pad, rotor and brake repair services",
            providerMobility: "dynamic",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Vehicle Diagnostics",
            serviceType: "Mobile vehicle diagnostics and fault checks",
            providerMobility: "dynamic",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pre-Purchase Car Inspection",
            serviceType: "Mobile used-car inspection",
            providerMobility: "dynamic",
          },
        },

        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Emergency Roadside Assistance",
            serviceType: "Mobile roadside and breakdown assistance",
            providerMobility: "dynamic",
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