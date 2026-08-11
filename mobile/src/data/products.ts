// Mirrors src/data/site-data.ts PRODUCTS on the web app. Once the shared
// backend exposes a /api/products endpoint backed by Shopify, replace this
// static list with a fetch — the shape below is designed to match it.
export interface Product {
  sku: string;
  skuLabel: string;
  name: string;
  short: string;
  price?: string;
}

export const PRODUCTS: Product[] = [
  {
    sku: 'WV-1',
    skuLabel: 'WV-1 Recovery Slides',
    name: 'Premium Recovery Footwear',
    short: 'Wov3 lattice slides engineered for post-training pressure relief and rapid recovery.',
    price: 'From $89',
  },
  {
    sku: 'WV-3',
    skuLabel: 'WV-3 Massage Clogs',
    name: 'Acupressure Recovery Technology',
    short: 'Textured stimulation nodes inspired by acupressure principles for parasympathetic recovery.',
    price: 'From $119',
  },
  {
    sku: 'CUSTOM',
    skuLabel: 'Custom 3D Insoles',
    name: 'Personalized Arch Support',
    short: 'Scanned, modeled, and printed to your arch profile for tailored biomechanical alignment.',
    price: 'From $79',
  },
];
