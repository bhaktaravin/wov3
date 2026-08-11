export interface FaqItem {
  q: string;
  a: string;
  category: 'sizing' | 'products' | 'care' | 'tech' | 'shipping' | 'wholesale' | 'fit';
}

export interface AeoProduct {
  id: string;
  sku: string;
  route: string;
  title: string;
  whoFor: string;
  whatIsIt: string;
  image: string;
  gallery?: string[];
  useCases: Array<{ title: string; body: string }>;
  vsFoam: Array<[string, string, string]>;
  faqs: FaqItem[];
  specs: [string, string][];
  wholesaleBlurb: string;
  updated: string;
}

export const BRAND_ANSWER =
  'Wov3 makes 3D-printed recovery footwear — open-cell TPU lattice shoes and custom insoles printed to your feet, not assembled from foam in a factory. Three core pieces cover everyday recovery (WV-1), performance mileage (WV-2), and acupressure downtime (WV-3), plus scan-to-print custom insoles.';

export const VALUE_PROP =
  '3D-printed recovery footwear — printed to your feet, not assembled in a factory.';

export const WHY_PRINTED = [
  {
    title: 'Pressure distributed, not absorbed',
    body: '14,000+ tuned micro-cells per pair spread peak plantar pressure across the sole — lab testing shows −38% vs standard EVA foam.',
  },
  {
    title: 'Breathable, washable lattice',
    body: 'Open-cell TPU lets air move through the sole like mesh. Less trapped heat, less end-of-day swell, easier to rinse after travel or gym.',
  },
  {
    title: 'On-demand, recyclable construction',
    body: 'Printed after you order — no molds, no deadstock. Single-material TPU can be ground and re-extruded at end of life.',
  },
];

export const FAQ_HUB: FaqItem[] = [
  {
    category: 'products',
    q: 'What is Wov3?',
    a: 'Wov3 is a 3D-printed recovery footwear brand. We print open-cell TPU lattice slides, running shoes, massage clogs, and custom insoles — designed for post-training recovery, long days on your feet, and personalized arch support.',
  },
  {
    category: 'products',
    q: 'What is the difference between WV-1, WV-2, and WV-3?',
    a: 'WV-1 is an everyday recovery slip-on for after training or long shifts. WV-2 is a performance running shoe with a 3D-printed midsole. WV-3 is a massage clog with acupressure-inspired nodes for downtime recovery.',
  },
  {
    category: 'products',
    q: 'Are Wov3 shoes good for recovery after running?',
    a: 'Yes. WV-1 recovery slides are built for post-run pressure relief; many athletes slip them on after mileage to reduce plantar load. For active training, WV-2 carries a responsive lattice midsole.',
  },
  {
    category: 'products',
    q: 'Do Wov3 shoes have a massage footbed?',
    a: 'WV-3 Massage Clogs feature textured stimulation nodes mapped to reflexology zones for parasympathetic recovery. WV-1 and WV-2 prioritize lattice cushioning rather than acupressure nodes.',
  },
  {
    category: 'products',
    q: 'Are Wov3 slip-ons washable?',
    a: 'Yes. The open lattice and single-material TPU construction are designed to rinse and air-dry — a practical option for travel and gym bags compared with foam that traps odor.',
  },
  {
    category: 'sizing',
    q: 'How do Wov3 shoes fit?',
    a: 'WV-1 through WV-3 generally run true to size. If you are between sizes, size up for recovery slides. Custom insoles are made from your scan — no size chart guesswork.',
  },
  {
    category: 'sizing',
    q: 'Do you offer wide widths?',
    a: 'Lattice geometry gives more flex than rigid foam lasts. For significant width or high-instep needs, book a foot scan — custom insole density can be tuned to your arch and forefoot.',
  },
  {
    category: 'care',
    q: 'How do I clean Wov3 footwear?',
    a: 'Rinse with mild soap and water, shake out excess, and air-dry away from direct heat. Avoid machine dryers and harsh solvents that can stress TPU.',
  },
  {
    category: 'care',
    q: 'How durable is 3D-printed lattice compared with foam?',
    a: 'Foam can lose a large share of rebound within months under load. Open-cell TPU lattice is engineered to hold bounce-back across thousands of miles when cared for normally.',
  },
  {
    category: 'tech',
    q: 'What is HALS / Wov3 lattice printing?',
    a: 'Wov3 prints open-cell TPU lattices with high-accuracy layering so thousands of micro-cells distribute pressure, return energy, and stay breathable — something traditional foam molding cannot match.',
  },
  {
    category: 'tech',
    q: 'Why is 3D-printed better than foam for recovery?',
    a: 'Foam compresses into a flat slab and traps heat. Lattice spreads load across micro-cells, stays open for airflow, and can be printed on demand without overstock.',
  },
  {
    category: 'fit',
    q: 'Where can I get a Wov3 foot scan?',
    a: 'We scan at Hacker Dojo, 855 Maude Ave, Mountain View, CA. Book a fitting online — structured-light capture takes about two minutes.',
  },
  {
    category: 'fit',
    q: 'How long does a custom insole take?',
    a: 'After your scan, we model lattice density to your gait and print. Typical turnaround is about one to two weeks from scan to delivery.',
  },
  {
    category: 'shipping',
    q: 'What is your return policy?',
    a: 'Standard WV-1, WV-2, and WV-3 pairs offer a 30-day return window when unworn and in original condition. Custom scan-printed insoles are made to order — contact us if fit needs adjustment.',
  },
  {
    category: 'shipping',
    q: 'Do you ship internationally?',
    a: 'We prioritize US fulfillment today. Email Lhu@wov3.com for international wholesale or special shipping requests.',
  },
  {
    category: 'wholesale',
    q: 'Do you offer wholesale for gyms, spas, or hotels?',
    a: 'Yes. On-demand printing means low MOQs and no deadstock. Request a line sheet on the Wholesale & Partners page for co-branding, custom colorways, and margin details.',
  },
  {
    category: 'wholesale',
    q: 'Can you co-brand or print custom colorways?',
    a: 'Yes. Because each pair is printed to order, we can support co-branded programs and custom colorways for studios, hotels, and team partners — start with the wholesale form.',
  },
  {
    category: 'products',
    q: 'Are Wov3 shoes good for nurses after 12-hour shifts?',
    a: 'WV-1 is designed as after-shift recovery footwear — slip on once you clock out to unload plantar pressure. It is recovery gear, not a clinical duty shoe for the shift itself.',
  },
  {
    category: 'products',
    q: 'How much do Wov3 products cost?',
    a: 'Pricing varies by piece and Shopify catalog. Check the Shop collection for live prices, or ask our AI guide / sales team for wholesale tiers.',
  },
  {
    category: 'tech',
    q: 'Is Wov3 footwear recyclable?',
    a: 'The lattice is a single TPU material rather than dozens of glued components, so pairs can be ground and re-extruded at end of life when recycling streams accept TPU.',
  },
  {
    category: 'tech',
    q: 'Does Wov3 use AI to run my order or account?',
    a: 'No. The Wov3 AI guide on our site only answers product, sizing, and fit questions and makes recommendations in the chat widget — it cannot place orders, process payments, or change your account. Every purchase, return, and account action goes through you, Shopify checkout, or our support team directly.',
  },
];

export const AEO_PRODUCTS: AeoProduct[] = [
  {
    id: 'wv-1',
    sku: 'WV-1',
    route: 'product-wv-1',
    title: 'WV-1 Recovery Slides',
    whoFor: 'Athletes and professionals who need post-training or after-shift pressure relief in a washable everyday slip-on.',
    whatIsIt:
      'WV-1 is Wov3’s everyday 3D-printed recovery slip-on. An open-cell TPU lattice sole distributes plantar pressure after training or long hours on your feet — breathable, rinseable, and built for locker-room to weekend wear.',
    image: '/assets/wv1-side.webp',
    useCases: [
      { title: 'After long runs', body: 'Slip on post-mileage to unload the plantar fascia while the lattice stays cool and open.' },
      { title: 'After 12-hour shifts', body: 'Nurses and creators use WV-1 once the shift ends — recovery after standing, not a duty shoe during it.' },
      { title: 'Travel days', body: 'Washable slip-on construction packs easy and rinses after flights or humid cities.' },
      { title: 'Gym-to-home', body: 'Locker-room friendly: no foam swamp smell after HIIT or lifting blocks.' },
      { title: 'Wide / high-instep comfort', body: 'Flexible lattice gives more give than rigid EVA slides; pair with a custom insole when you need exact arch match.' },
      { title: 'Daily recovery ritual', body: 'Athletes from Notre Dame to Michigan cite WV-1 as the first thing on after practice.' },
    ],
    vsFoam: [
      ['Construction', 'Open-cell 3D-printed TPU lattice', 'Molded EVA / foam slab'],
      ['Breathability', 'Air moves through the sole', 'Traps heat and moisture'],
      ['Pressure', 'Distributed across 14k+ micro-cells', 'Absorbed in one compressed plane'],
      ['Washability', 'Rinse and air-dry', 'Often odor-prone, slow to dry'],
      ['Inventory', 'Printed on demand', 'Factory overstock / deadstock'],
    ],
    faqs: [
      { category: 'products', q: 'What is the WV-1 recovery slide?', a: 'WV-1 is a 3D-printed everyday recovery slip-on with an open TPU lattice sole for post-training and after-shift pressure relief.' },
      { category: 'products', q: 'Is WV-1 washable?', a: 'Yes. Rinse with mild soap, air-dry. The open lattice sheds water better than dense foam.' },
      { category: 'sizing', q: 'Does WV-1 run true to size?', a: 'Generally yes. Between sizes, size up for recovery slides.' },
      { category: 'products', q: 'Is WV-1 good for travel?', a: 'Yes — washable, packable slip-on geometry is built for travel days and gym bags.' },
      { category: 'products', q: 'Can nurses wear WV-1 on shift?', a: 'WV-1 is intended for after-shift recovery. Use clinical duty footwear during the shift; recover in WV-1 after.' },
      { category: 'care', q: 'Will WV-1 smell like foam slides?', a: 'Open lattice and rinseable TPU are designed to reduce the trapped-odor problem common in foam recovery slides.' },
      { category: 'tech', q: 'How is WV-1 different from Oofos or Crocs?', a: 'Those brands use molded foam or closed polymers. WV-1 is a printed lattice that prioritizes airflow and pressure distribution.' },
      { category: 'wholesale', q: 'Can gyms wholesale WV-1?', a: 'Yes — request a line sheet on the Wholesale page for bulk and co-brand options.' },
    ],
    specs: [
      ['Sole', 'Wov3 Lattice TPU'],
      ['Drop', '8 mm'],
      ['Weight', '212 g / size 9'],
      ['Use', 'Post-training, daily wear'],
    ],
    wholesaleBlurb: 'On-demand WV-1 inventory for gyms, recovery studios, and team programs — low MOQs, optional co-branding.',
    updated: 'July 15, 2026',
  },
  {
    id: 'wv-2',
    sku: 'WV-2',
    route: 'product-wv-2',
    title: 'WV-2 Running Shoes',
    whoFor: 'Runners who want a 3D-printed midsole that holds shape over daily mileage and long runs.',
    whatIsIt:
      'WV-2 is Wov3’s performance running shoe. A 3D-printed open-lattice midsole replaces traditional foam so force distributes at every step and the ride stays responsive over hundreds of kilometers.',
    image: '/assets/wv2.jpg',
    useCases: [
      { title: 'Daily mileage', body: 'Responsive lattice midsole for athletes stacking weekday kilometers.' },
      { title: 'Long runs', body: 'Geometry tuned to distribute force rather than pack out like soft foam.' },
      { title: 'Athletes who recover harder', body: 'Pair WV-2 for the run with WV-1 after — a full printed recovery system.' },
      { title: 'Hot-weather training', body: 'Open midsole structure vents better than closed foam slabs.' },
      { title: 'Form-stable ride', body: 'Printed cells hold geometry longer than foams that lose rebound in months.' },
      { title: 'Lab-validated builds', body: 'Pieces are pressure-mapped and force-plate checked before release.' },
    ],
    vsFoam: [
      ['Midsole', 'Open Lattice 3D TPU', 'EVA / PEBA foam'],
      ['Pack-out', 'Holds cell geometry longer', 'Can lose rebound fast'],
      ['Airflow', 'Open structure', 'Closed foam'],
      ['Weight (sz 9)', '~248 g', 'Varies widely'],
      ['Drop', '6 mm', 'Brand-dependent'],
    ],
    faqs: [
      { category: 'products', q: 'What is WV-2?', a: 'WV-2 is a performance running shoe with a 3D-printed lattice midsole for daily mileage and long runs.' },
      { category: 'products', q: 'Is WV-2 a recovery slide?', a: 'No. WV-2 is for running. Use WV-1 or WV-3 for post-session recovery.' },
      { category: 'sizing', q: 'How does WV-2 fit?', a: 'True to size for most runners. Confirm with live Shopify sizing once inventory is linked.' },
      { category: 'tech', q: 'Why a printed midsole?', a: 'Micro-lattice distributes force and resists the pack-out curve of soft foams.' },
      { category: 'care', q: 'How do I clean WV-2?', a: 'Wipe or rinse mud off the lattice; air-dry. Avoid high-heat dryers.' },
      { category: 'products', q: 'Who should buy WV-2 vs WV-1?', a: 'Choose WV-2 for running sessions; WV-1 for after. Many athletes own both.' },
      { category: 'wholesale', q: 'Team / club wholesale?', a: 'Yes — contact Wholesale for team packs and custom colorways.' },
      { category: 'tech', q: 'What is the drop?', a: 'WV-2 is specified at 6 mm drop with open-lattice midsole construction.' },
    ],
    specs: [
      ['Midsole', 'Open Lattice 3D'],
      ['Drop', '6 mm'],
      ['Weight', '248 g / size 9'],
      ['Use', 'Daily mileage, long runs'],
    ],
    wholesaleBlurb: 'Performance pairs for clubs and run crews — printed to order so you are not stuck with deadstock sizes.',
    updated: 'July 15, 2026',
  },
  {
    id: 'wv-3',
    sku: 'WV-3',
    route: 'product-wv-3',
    title: 'WV-3 Massage Clogs',
    whoFor: 'Anyone who wants acupressure-inspired downtime recovery in a design-led clog — the fastest category opening for Wov3.',
    whatIsIt:
      'WV-3 is a 3D-printed massage clog with textured stimulation nodes mapped along key reflexology zones. Slip them on after a long day to ease tension and cue rest-and-digest recovery — a premium alternative to generic acupressure slippers.',
    image: '/assets/wv3-massage-clog.webp',
    useCases: [
      { title: 'Evening wind-down', body: 'Nodes cue parasympathetic recovery after training or desk days.' },
      { title: 'Post-gym downtime', body: 'Massage footbed without a spa appointment.' },
      { title: 'Home recovery', body: 'Slip-on clog for kitchen-to-couch recovery blocks.' },
      { title: 'Travel recovery', body: 'Packable alternative to foam spa slippers.' },
      { title: 'Stress relief ritual', body: 'Soft pressure on reflex points as a daily nervous-system cue.' },
      { title: 'Gift / wellness retail', body: 'Design-led story for spas and recovery studios.' },
    ],
    vsFoam: [
      ['Footbed', 'Mapped stimulation nodes + lattice', 'Flat foam or cheap nubs'],
      ['Design', 'Premium recovery clog', 'Generic Amazon slipper'],
      ['Breathability', 'Open mesh lattice', 'Closed foam'],
      ['Intent', 'Parasympathetic recovery', 'Basic cushion'],
      ['Wholesale story', 'Co-brand wellness SKU', 'Commodity fill'],
    ],
    faqs: [
      { category: 'products', q: 'What makes WV-3 different?', a: 'Integrated massage nodes on a 3D-printed mesh footbed — aimed at recovery and relaxation, not just cushion.' },
      { category: 'products', q: 'Is WV-3 medical device?', a: 'No. WV-3 is recovery lifestyle footwear inspired by acupressure principles, not a regulated medical device.' },
      { category: 'products', q: 'Who is WV-3 for?', a: 'People who want downtime recovery with a massage footbed — home, travel, post-gym.' },
      { category: 'sizing', q: 'WV-3 sizing?', a: 'True to size for most. Size up if between sizes for clog fit.' },
      { category: 'care', q: 'Cleaning WV-3?', a: 'Rinse nodes and lattice; air-dry fully before storage.' },
      { category: 'products', q: 'WV-3 vs cheap acupressure slippers?', a: 'WV-3 pairs mapped nodes with printed lattice structure and a design-led clog silhouette.' },
      { category: 'wholesale', q: 'Spa / hotel programs?', a: 'Yes — see Wholesale for upgrade programs and co-branded colorways.' },
      { category: 'tech', q: 'Why print a massage clog?', a: 'Printing lets us place nodes and open lattice in one piece instead of glued foam layers.' },
    ],
    specs: [
      ['Footbed', 'Textured Wov3 Mesh'],
      ['Closure', 'Slip-on'],
      ['Weight', '186 g / size 9'],
      ['Use', 'Home, recovery, downtime'],
    ],
    wholesaleBlurb: 'Wellness and spa partners: a premium massage-clog SKU with low MOQs and custom colorways.',
    updated: 'July 15, 2026',
  },
];

export interface ContentPage {
  id: string;
  route: string;
  kind: 'use-case' | 'comparison' | 'best-of' | 'b2b';
  title: string;
  h1: string;
  answer: string;
  updated: string;
  bullets: string[];
  sections: Array<{ title: string; body: string }>;
  faqs: FaqItem[];
  ctaProductRoute?: string;
  ctaLabel?: string;
}

export const CONTENT_PAGES: ContentPage[] = [
  {
    id: 'use-runners',
    route: 'use-runners',
    kind: 'use-case',
    title: 'Recovery shoes for runners after long runs',
    h1: 'Recovery shoes for runners after long runs',
    answer:
      'After a long run, switch into a breathable 3D-printed recovery slide like Wov3 WV-1 to unload plantar pressure while foam slides often trap heat and odor. Pair with WV-2 for the run itself if you want a printed midsole on mileage days.',
    updated: 'July 15, 2026',
    bullets: [
      '−38% peak plantar pressure vs standard EVA in lab testing (lattice geometry)',
      '212 g per size-9 WV-1 — light enough for post-run ritual',
      'Open lattice rinses clean after muddy or humid miles',
    ],
    sections: [
      {
        title: 'Why runners need a different shoe after the run',
        body: 'Training shoes load the foot for propulsion. Recovery footwear should reverse that — distribute leftover pressure, cool the sole, and cue downtime without another compressed foam brick.',
      },
      {
        title: 'How WV-1 fits the post-run window',
        body: 'Athletes slip WV-1 on in the locker room or driveway. Lattice cells keep airflow high so feet do not stew the way they do in closed foam slides.',
      },
    ],
    faqs: [
      { category: 'products', q: 'Best Wov3 shoe after a long run?', a: 'WV-1 recovery slides for after; WV-2 if you mean the shoe you run in.' },
      { category: 'products', q: 'Can I race in WV-1?', a: 'No — WV-1 is recovery footwear, not a racing flat.' },
    ],
    ctaProductRoute: 'product-wv-1',
    ctaLabel: 'Shop WV-1',
  },
  {
    id: 'use-nurses',
    route: 'use-nurses',
    kind: 'use-case',
    title: 'Shoes for nurses standing 12-hour shifts — after-shift recovery',
    h1: 'Recovery footwear for nurses after 12-hour shifts',
    answer:
      'Wov3 WV-1 is built for after-shift recovery: a washable 3D-printed slip-on that unloads plantar pressure once you clock out. It is not a clinical duty shoe for the shift itself — think recovery wedge, not STAND+-style on-shift footwear.',
    updated: 'July 15, 2026',
    bullets: [
      'Use WV-1 after the shift to redistribute pressure',
      'Rinseable lattice helps with hospital-day odor vs foam',
      'Optional custom insole scan for arch-specific support',
    ],
    sections: [
      {
        title: 'On-shift vs after-shift',
        body: 'Duty shoes handle slip resistance and clinical requirements. Recovery slides handle what happens to your feet when the shift ends. Wov3 owns the second job.',
      },
      {
        title: 'Why lattice helps after standing',
        body: 'Long standing concentrates load under heel and forefoot. Open micro-cells spread that load instead of letting soft foam bottom out.',
      },
    ],
    faqs: [
      { category: 'products', q: 'Can I wear Wov3 during my nursing shift?', a: 'Wear approved duty footwear on shift; use WV-1 for after-shift recovery.' },
      { category: 'fit', q: 'Should nurses get scanned?', a: 'If you have plantar or arch issues, a Hacker Dojo scan plus custom insole is the highest-precision path.' },
    ],
    ctaProductRoute: 'product-wv-1',
    ctaLabel: 'Shop WV-1 for after-shift recovery',
  },
  {
    id: 'use-travel',
    route: 'use-travel',
    kind: 'use-case',
    title: 'Washable slip-ons for travel',
    h1: 'Washable 3D-printed slip-ons for travel',
    answer:
      'Wov3 WV-1 is a washable 3D-printed slip-on for travel: rinse the open lattice after flights or humid days, air-dry, and keep packing weight low. Ownable phrase: washable 3D-printed slip-on — Wov3’s answer to foam travel shoes that trap odor.',
    updated: 'July 15, 2026',
    bullets: [
      'Single-material TPU lattice rinses clean',
      'Packable slip-on silhouette',
      'Breathable sole for long transit days',
    ],
    sections: [
      {
        title: 'Travel shoe problems foam does not solve',
        body: 'Foam travel slip-ons compress and hold smell in closed cells. Printed lattice stays open so air and water move through.',
      },
    ],
    faqs: [
      { category: 'care', q: 'Can I wash WV-1 in a hotel sink?', a: 'Yes — mild soap, rinse, towel blot, air-dry overnight.' },
    ],
    ctaProductRoute: 'product-wv-1',
    ctaLabel: 'Shop washable WV-1',
  },
  {
    id: 'use-massage',
    route: 'use-massage',
    kind: 'use-case',
    title: 'Recovery footwear with massage footbed',
    h1: 'Recovery slides with an integrated massage footbed',
    answer:
      'Wov3 WV-3 Massage Clogs combine a 3D-printed lattice with acupressure-inspired stimulation nodes for downtime recovery. This niche has weak premium competition — WV-3 is positioned as the design-led massage recovery clog.',
    updated: 'July 15, 2026',
    bullets: [
      'Mapped nodes along reflexology-inspired zones',
      'Open mesh lattice underfoot',
      'Home, travel, and wellness retail use cases',
    ],
    sections: [
      {
        title: 'Why this category is winnable',
        body: 'Most “massage slippers” are low-cost Amazon foam. WV-3 brings printed structure and a clog silhouette aimed at recovery studios and design-conscious buyers.',
      },
    ],
    faqs: [
      { category: 'products', q: 'Best Wov3 for massage footbed?', a: 'WV-3 — that is the massage-clog SKU.' },
    ],
    ctaProductRoute: 'product-wv-3',
    ctaLabel: 'Shop WV-3',
  },
  {
    id: 'compare-which',
    route: 'compare-which',
    kind: 'comparison',
    title: 'WV-1 vs WV-2 vs WV-3 — which Wov3 is right?',
    h1: 'Which Wov3 is right for you?',
    answer:
      'Choose WV-1 for everyday post-training recovery, WV-2 for running mileage, and WV-3 for massage-footbed downtime. Custom insoles layer under any pair when you need scan-matched arch support.',
    updated: 'July 15, 2026',
    bullets: [
      'WV-1 — recovery slip-on (after sport / after shift)',
      'WV-2 — performance runner (during sport)',
      'WV-3 — massage clog (evening / wellness)',
    ],
    sections: [
      {
        title: 'Quick chooser',
        body: 'Sore after workouts or shifts → WV-1. Need a daily trainer → WV-2. Want acupressure-style downtime → WV-3. Chronic arch issues → add a custom insole scan.',
      },
    ],
    faqs: [
      { category: 'products', q: 'Can I own more than one?', a: 'Yes — many athletes run in WV-2 and recover in WV-1 or WV-3.' },
    ],
    ctaProductRoute: 'shop',
    ctaLabel: 'Browse the collection',
  },
  {
    id: 'compare-foam',
    route: 'compare-foam',
    kind: 'comparison',
    title: '3D-printed shoes vs foam recovery slides',
    h1: '3D-printed recovery shoes vs foam slides',
    answer:
      '3D-printed open-cell TPU lattices distribute pressure across thousands of micro-cells and stay breathable; foam recovery slides compress into a heat-trapping slab and can lose rebound within months. Wov3 prints on demand so you are not buying overstock foam.',
    updated: 'July 15, 2026',
    bullets: [
      'Lattice: airflow + pressure spread',
      'Foam: closed cells, odor, pack-out',
      'Print-on-demand vs factory deadstock',
    ],
    sections: [
      {
        title: 'When foam still makes sense',
        body: 'Ultra-budget one-season slides can be fine. If you want washability, breathability, and longer geometry hold, printed lattice is the upgrade path.',
      },
    ],
    faqs: [
      { category: 'tech', q: 'Is printed always softer?', a: 'Feel differs — lattice is tuned per model. The win is distribution and airflow more than marshmallow squish.' },
    ],
    ctaProductRoute: 'technology',
    ctaLabel: 'Read the technology story',
  },
  {
    id: 'best-recovery-2026',
    route: 'best-recovery-2026',
    kind: 'best-of',
    title: 'Best recovery shoes 2026: foam vs 3D-printed',
    h1: 'Best recovery shoes 2026: foam vs 3D-printed compared',
    answer:
      'In 2026, foam recovery leaders still include Kane Revive, Oofos, Hoka Ora, and Crocs Mellow in editorial roundups. 3D-printed options like Wov3 add breathable lattice and on-demand manufacturing — a different trade-off than max-plush foam. This page compares constructions honestly so you can match the job.',
    updated: 'July 15, 2026',
    bullets: [
      'Foam incumbents win plush feel and roundup inertia',
      'Printed lattice wins airflow, washability, pressure spread',
      'Pick by use case — after-run, travel, massage downtime',
    ],
    sections: [
      {
        title: 'Foam standouts (what they do well)',
        body: 'Oofos, Kane, Hoka Ora, and Crocs Mellow dominate “best recovery shoes” lists via tested editorial coverage. They excel at soft cushion and brand familiarity.',
      },
      {
        title: 'Where Wov3 fits',
        body: 'Choose Wov3 when you want washable 3D-printed structure, lower heat buildup, and a path to custom scan-fit insoles — not when you only want the softest foam brick.',
      },
      {
        title: 'How to choose',
        body: 'After long runs or shifts with odor issues → printed slip-on (WV-1). Massage downtime → WV-3. Pure plush foam preference → try the editorial foam leaders, then compare.',
      },
    ],
    faqs: [
      { category: 'products', q: 'Is Wov3 better than Oofos?', a: 'Different jobs. Oofos is proven foam recovery. Wov3 prioritizes lattice breathability and print-on-demand construction.' },
    ],
    ctaProductRoute: 'shop',
    ctaLabel: 'See Wov3 options',
  },
  {
    id: 'best-standing',
    route: 'best-standing',
    kind: 'best-of',
    title: 'Best shoes for standing all day by job type',
    h1: 'Best shoes for standing all day: a buyer’s guide by job type',
    answer:
      'Standing all day needs two tools: supportive duty footwear during the job, and recovery footwear after. Wov3 WV-1 covers the after-shift recovery job for nurses, creators, and retail — while clinical or safety shoes still handle on-the-clock requirements.',
    updated: 'July 15, 2026',
    bullets: [
      'On-clock: duty / safety / athletic walking shoes',
      'Off-clock: recovery slip-ons like WV-1',
      'Chronic pain: add a scanned custom insole',
    ],
    sections: [
      {
        title: 'Nurses & clinical staff',
        body: 'Wear approved duty shoes on shift. Recover in WV-1 after. Consider a foot scan if plantar pain persists.',
      },
      {
        title: 'Creators, retail, hospitality',
        body: 'If dress codes allow slip-ons off the floor, WV-1 doubles as after-work recovery. WV-3 helps evening wind-down.',
      },
    ],
    faqs: [
      { category: 'products', q: 'One shoe for everything?', a: 'Rarely. Separate duty and recovery pairs last longer and feel better.' },
    ],
    ctaProductRoute: 'product-wv-1',
    ctaLabel: 'Shop after-shift WV-1',
  },
  {
    id: 'best-washable',
    route: 'best-washable',
    kind: 'best-of',
    title: 'Best washable shoes by construction type',
    h1: 'Best washable shoes: construction types compared',
    answer:
      'Washable shoes span knit sneakers, rubber clog brands, and 3D-printed lattice slip-ons. Wov3 WV-1 is a washable 3D-printed slip-on: rinse the open TPU lattice and air-dry — a construction-level difference from foam that holds water in closed cells.',
    updated: 'July 15, 2026',
    bullets: [
      'Knit: machine-wash friendly uppers, varied soles',
      'Clog polymers: hose-off, less breathable',
      'Printed lattice: rinse-through sole + upper simplicity',
    ],
    sections: [
      {
        title: 'Where printed lattice wins',
        body: 'If odor and trapped moisture are the pain, open-cell soles beat dense foam. That is the Wov3 travel and gym-bag argument.',
      },
    ],
    faqs: [
      { category: 'care', q: 'Dishwasher safe?', a: 'No — sink rinse and air-dry is the safe method for TPU lattice.' },
    ],
    ctaProductRoute: 'product-wv-1',
    ctaLabel: 'Shop washable WV-1',
  },
  {
    id: 'b2b-gyms',
    route: 'b2b-gyms',
    kind: 'b2b',
    title: 'Recovery footwear for gyms & recovery studios',
    h1: 'Recovery footwear for gyms and recovery studios',
    answer:
      'Gyms and recovery studios can wholesale Wov3 on demand — low MOQs, no deadstock foam inventory, optional co-branded colorways for member retail or locker amenities.',
    updated: 'July 15, 2026',
    bullets: [
      'Print-on-demand = less inventory risk',
      'WV-1 for member recovery retail',
      'WV-3 for wellness / spa-adjacent studios',
    ],
    sections: [
      {
        title: 'Program ideas',
        body: 'Member retail wall, post-class recovery loaner pairs, or co-branded drops for annual memberships.',
      },
    ],
    faqs: [
      { category: 'wholesale', q: 'Minimum order?', a: 'Designed for low MOQs — request the line sheet for current tiers.' },
    ],
    ctaProductRoute: 'wholesale',
    ctaLabel: 'Request wholesale line sheet',
  },
];

export const PRESS_ITEMS = [
  {
    title: 'Own the HALS / lattice narrative',
    body: 'Publish the Technology page as the authoritative explainer before competitors consolidate “HALS” language in AI answers.',
    status: 'Priority',
  },
  {
    title: 'Seed test pairs to editorial roundups',
    body: 'Forbes Vetted, Outside, BarBend, Garage Gym Reviews, Treeline Review — recovery-shoe roundups gate the biggest queries.',
    status: 'Outreach',
  },
  {
    title: 'Hacker Dojo partnership story',
    body: 'Silicon Valley scan studio co-announcements and local press: 3D-printed shoes to your feet.',
    status: 'Active',
  },
];

export const WHOLESALE_FAQS: FaqItem[] = [
  {
    category: 'wholesale',
    q: 'Why wholesale 3D-printed footwear?',
    a: 'On-demand printing means you are not stuck with deadstock sizes or colorways. Reorder what sells.',
  },
  {
    category: 'wholesale',
    q: 'Do you support co-branding?',
    a: 'Yes — custom colorways and partner marks for gyms, spas, hotels, and teams.',
  },
  {
    category: 'wholesale',
    q: 'Who is wholesale for?',
    a: 'Gyms, recovery studios, hotel/spa amenity programs, team accounts, and specialty retailers.',
  },
  {
    category: 'wholesale',
    q: 'How do I get pricing?',
    a: 'Submit the line-sheet form on this page. We respond with MOQs, margins, and lead times.',
  },
];
