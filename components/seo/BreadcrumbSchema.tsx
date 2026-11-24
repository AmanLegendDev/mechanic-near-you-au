interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbSchemaProps {
  items: BreadcrumbItem[];
}

const SITE_URL = "https://www.mechanicnearyou.com.au/";

export default function BreadcrumbSchema({
  items,
}: BreadcrumbSchemaProps) {
  const validItems = items.filter(
    (item) =>
      item &&
      typeof item.name === "string" &&
      item.name.trim() &&
      typeof item.url === "string" &&
      item.url.trim(),
  );

  if (validItems.length < 2) {
    return null;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: validItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name.trim(),
      item: new URL(item.url, SITE_URL).toString(),
    })),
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