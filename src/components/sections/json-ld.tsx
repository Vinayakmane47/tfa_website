export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "TFA Legal",
    description:
      "Integrated legal and psychology support for individuals, families, and businesses across Victoria and Queensland.",
    url: "https://www.tfalegal.com.au",
    telephone: "+61391234567",
    email: "hello@tfalegal.com.au",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Level 12, 180 Collins Street",
        addressLocality: "Melbourne",
        addressRegion: "VIC",
        postalCode: "3000",
        addressCountry: "AU",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Level 8, 240 Queen Street",
        addressLocality: "Brisbane",
        addressRegion: "QLD",
        postalCode: "4000",
        addressCountry: "AU",
      },
    ],
    openingHours: "Mo-Fr 08:30-17:30",
    priceRange: "$$",
    areaServed: ["Victoria", "Queensland"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Legal Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Family Law" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Criminal Defence" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Law" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Employment Law" } },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQPageJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LegalServiceJsonLd({ name, description }: { name: string; description: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `TFA Legal - ${name}`,
    description,
    provider: {
      "@type": "LegalService",
      name: "TFA Legal",
      url: "https://www.tfalegal.com.au",
    },
    areaServed: ["Victoria", "Queensland"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
