/** Organization + FAQ JSON-LD for AEO / AI crawlers */
export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Wov3',
    legalName: 'Wov3 Studio',
    url: 'https://wov3.com',
    logo: 'https://wov3.com/assets/wv1-side.webp',
    description:
      'Wov3 makes 3D-printed recovery footwear — open-cell TPU lattice slides, running shoes, massage clogs, and custom insoles printed to your feet, not assembled in a factory.',
    email: 'Lhu@wov3.com',
    sameAs: [
      'https://www.instagram.com/wov3inc',
      'https://www.linkedin.com/company/wov3/',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '855 Maude Ave',
      addressLocality: 'Mountain View',
      addressRegion: 'CA',
      postalCode: '94043',
      addressCountry: 'US',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqSchema({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProductSchema(props: {
  name: string;
  description: string;
  sku: string;
  image: string;
  faqs?: Array<{ q: string; a: string }>;
}) {
  const product = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: props.name,
    description: props.description,
    sku: props.sku,
    brand: { '@type': 'Brand', name: 'Wov3' },
    image: props.image.startsWith('http') ? props.image : `https://wov3.com${props.image}`,
  };

  const faq =
    props.faqs && props.faqs.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: props.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }} />
      {faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      )}
    </>
  );
}

export function BreadcrumbSchema({ items }: { items: Array<{ name: string; path: string }> }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `https://wov3.com/#${item.path}`,
    })),
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
