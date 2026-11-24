interface FAQItem {
  question: string;
  answer: string;
}

interface LocationFAQSchemaProps {
  location: string;
  faqs: FAQItem[];
}

export default function LocationFAQSchema({
  location,
  faqs,
}: LocationFAQSchemaProps) {
  if (!faqs || faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",

    "@id": `https://www.mechanicnearyou.com.au/locations/${location}#faq`,

    mainEntity: faqs.map((faq) => ({
      "@type": "Question",

      name: faq.question,

      acceptedAnswer: {
        "@type": "Answer",

        text: faq.answer,
      },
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