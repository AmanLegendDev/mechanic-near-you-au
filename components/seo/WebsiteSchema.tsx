export default function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",

    "@id": "https://mechanicnearyou.com.au/#website",

    url: "https://mechanicnearyou.com.au",

    name: "Mechanic Near You",

    alternateName: "Mechanic Near You Melbourne",

    description:
      "Professional mobile mechanic services across Melbourne and the Wyndham region.",

    inLanguage: "en-AU",

    publisher: {
      "@id": "https://mechanicnearyou.com.au/#organization",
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