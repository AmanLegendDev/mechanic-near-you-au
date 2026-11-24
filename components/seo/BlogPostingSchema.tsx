interface BlogPostingSchemaProps {
  title: string;
  description: string;
  image: string;
  slug: string;
  publishedAt: string;
  updatedAt: string;
}

export default function BlogPostingSchema({
  title,
  description,
  image,
  slug,
  publishedAt,
  updatedAt,
}: BlogPostingSchemaProps) {
  const url = `https://www.mechanicnearyou.com.au/blogs/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",

    "@id": `${url}#blogposting`,

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },

    headline: title,

    description,

    image: [image],

    url,

    datePublished: publishedAt,

    dateModified: updatedAt,

    inLanguage: "en-AU",

    author: {
      "@type": "Organization",
      "@id": "https://www.mechanicnearyou.com.au/#organization",
    },

    publisher: {
      "@type": "Organization",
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