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
      "@id": "https://www.mechanicnearyou.com.au/#website",
    },

    about: {
      "@id": "https://www.mechanicnearyou.com.au/#organization",
    },

    publisher: {
      "@id": "https://www.mechanicnearyou.com.au/#organization",
    },

    primaryImageOfPage: {
      "@type": "ImageObject",
      url: "https://www.mechanicnearyou.com.au/og-image.jpg",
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