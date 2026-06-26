interface WebPageSchemaProps {
  title: string;
  description: string;
  url: string;
}

export default function WebPageSchema({
  title,
  description,
  url,
}: WebPageSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",

    "@id": `${url}#webpage`,

    url,

    name: title,

    headline: title,

    description,

    inLanguage: "en-AU",

    isPartOf: {
      "@id": "https://mechanicnearyou.com.au/#website",
    },

    about: {
      "@id": "https://mechanicnearyou.com.au/#organization",
    },

    publisher: {
      "@id": "https://mechanicnearyou.com.au/#organization",
    },

    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://mechanicnearyou.com.au/og-image.jpg",
    },

    breadcrumb: {
      "@id": `${url}#breadcrumb`,
    },

    dateModified: new Date().toISOString(),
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