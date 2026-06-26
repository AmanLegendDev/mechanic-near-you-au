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
  const url = `https://mechanicnearyou.com.au/services/${slug}`;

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
      "@id": "https://mechanicnearyou.com.au/#organization",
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

    providerMobility: "dynamic",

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