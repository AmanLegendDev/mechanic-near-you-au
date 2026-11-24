
import { serviceAreas } from "@/data/serviceAreas";

interface ServiceSchemaProps {
  title: string;
  description: string;
  image: string;
  slug: string;
}


export default function ServiceSchema({
  title,
  description,
  image,
  slug,
}: ServiceSchemaProps) {
  const url = `https://www.mechanicnearyou.com.au/services/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",

    "@id": `${url}#service`,

    serviceType: title,

    name: title,

    description,

    url,

    image,

    provider: {
      "@id": "https://www.mechanicnearyou.com.au/#organization",
    },

    areaServed: serviceAreas.map((area) => ({
  "@type": "City",
  name: area.name,
})),

    providerMobility: "dynamic",


    hasOfferCatalog: {
  "@type": "OfferCatalog",
  name: "Mobile Mechanic Services",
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
        name: "Car Diagnostics",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Fuel Delivery",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Brake Repairs",
      },
    },
  ],
},

    availableChannel: {
      "@type": "ServiceChannel",

      serviceUrl: url,

      servicePhone: {
        "@type": "ContactPoint",

        telephone: "+61406396397",

        contactType: "customer service",
      },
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