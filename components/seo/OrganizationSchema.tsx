export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",

    "@id": "https://mechanicnearyou.com.au/#organization",

    name: "Mechanic Near You",

    url: "https://mechanicnearyou.com.au",

    logo: "https://mechanicnearyou.com.au/logo.png",

    image: "https://mechanicnearyou.com.au/logo.png",

    description:
      "Professional mobile mechanic services across Melbourne and the Wyndham region, including car servicing, diagnostics, brake repairs, battery replacement and roadside assistance.",

    telephone: "+61406396397",

    email: "mailto:ankitbedi176@gmail.com",

    areaServed: {
      "@type": "City",
      name: "Melbourne",
    },

    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "Victoria",
      addressCountry: "AU",
    },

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