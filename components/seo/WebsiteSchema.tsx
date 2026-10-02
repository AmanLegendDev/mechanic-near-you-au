export default function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",

    "@id": "https://www.mechanicnearyou.com.au/#website",

    url: "https://www.mechanicnearyou.com.au/",

    name: "Mechanic Near You",

    alternateName: "Mechanic Near You Melbourne",

    description:
      "Fully mobile mechanic servicing Melbourne's western suburbs and the Geelong corridor with car servicing, repairs, battery assistance, roadside help and vehicle inspections.",

    inLanguage: "en-AU",

    publisher: {
      "@id": "https://www.mechanicnearyou.com.au/#organization",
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