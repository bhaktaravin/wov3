export interface CatalogProduct {
  sku: string;
  skuLabel: string;
  name: string;
  image: string;
  shopUrl?: string;
  short: string;
  long: string;
  specs: [string, string][];
  gallery?: string[];
  variantId?: string;
  price?: string;
}

export const ATHLETES = [
  {
    name: "Jadarian Price",
    team: "Notre Dame Football · Running Back",
    quote: "I couldn't believe the comfort level until I tried the WV1. After slipping them on, I immediately understood the hype. I love switching to these slides after practice and games — they're a game-changer for recovery.",
    image: "/assets/athlete-jadarian-price.jpg",
  },
  {
    name: "Bree Bates",
    team: "Michigan Track",
    quote: "Being a track athlete I'm always searching for comfort-based footwear options and WV1 is the perfect combination of style and comfort that gives me everything I desire in a shoe. Out of all my options these are my go-to.",
    image: "/assets/athlete-bree-bates.png",
  },
  {
    name: "Charles Du",
    team: "Notre Dame Football · Cornerback",
    quote: "WV1 is unbelievably comfy — they're the first thing I put on after a game. The instant relief and cushioning help me unwind both physically and mentally, making it easier to relax and recover.",
    image: "/assets/athlete-charles-du.jpg",
  },
  {
    name: "Ethan Edwards",
    team: "Michigan Ice Hockey",
    quote: "As a hockey player, my feet take a beating, so finding a comfortable recovery slide is huge. The WV-1 molds to my feet perfectly, giving me the support and cushioning I need to recover after a long day on the ice.",
    image: "/assets/athlete-ethan-edwards.jpg",
  },
  {
    name: "Nolan Miller",
    team: "Michigan Men's Soccer · Captain",
    quote: "WV1 has been up there in terms of my favorite purchases lately. There's nothing better than finishing my workouts for the day, slipping my slides on, and letting my body comfortably recover.",
    image: "/assets/athlete-nolan-miller.jpg",
  },
  {
    name: "Nick Butler-Simpson",
    team: "Michigan Track",
    quote: "I've had the WV1s for a while now, and I let all my teammates try them — every single one of them loved it. The moment I put them on, I never wanted to take them off. The comfort and recovery support are unmatched.",
    image: "/assets/athlete-nick-butler.png",
  },
];

export const PARTNERS = [
  { src: "/assets/partner-1.png",            name: "TU/e Sports Lab" },
  { src: "/assets/partner-2.jpg",            name: "Polly Polymer" },
  { src: "/assets/partner-3.png",            name: "Omnia" },
  { src: "/assets/partner-4.png",            name: "Upthere Sports" },
  { src: "/assets/partner-hacker-dojo.png",  name: "Hacker Dojo" },
];

export const PRODUCTS: CatalogProduct[] = [
  {
    sku: "WV-1",
    skuLabel: "WV-1 Recovery Slides",
    name: "Premium Recovery Footwear",
    image: "/assets/wv1-side.webp",
    shopUrl: "https://wov3.com/products/wv-1",
    short: "Wov3 lattice slides engineered for post-training pressure relief and rapid recovery.",
    long: "The WV-1 Recovery Slide pairs a tuned 3D-printed lattice with anatomical contouring to relieve plantar pressure after training. Designed to be worn in the locker room, the recovery suite, or anywhere your body needs to reset.",
    specs: [
      ["Sole", "Wov3 Lattice TPU"],
      ["Drop", "8 mm"],
      ["Weight", "212 g / size 9"],
      ["Use", "Post-training, daily wear"],
    ],
  },
  {
    sku: "WV-2",
    skuLabel: "WV-2 Running Shoes",
    name: "Performance Recovery Design",
    image: "/assets/wv2.jpg?v=2",
    shopUrl: "https://wov3.com/products/wv2",
    short: "Distance running shoes with a 3D-printed midsole that distributes force at every step.",
    long: "Wov3 micro-lattice geometry replaces traditional foam in the midsole. The result is a responsive ride that holds its shape over hundreds of kilometers, designed for athletes who train hard and recover harder.",
    specs: [
      ["Midsole", "Open Lattice 3D"],
      ["Drop", "6 mm"],
      ["Weight", "248 g / size 9"],
      ["Use", "Daily mileage, long runs"],
    ],
  },
  {
    sku: "WV-3",
    skuLabel: "WV-3 Massage Clogs",
    name: "Acupressure Recovery Technology",
    image: "/assets/wv3-massage-clog.webp",
    shopUrl: "https://wov3.com/products/wv-3",
    short: "Textured stimulation nodes inspired by acupressure principles for parasympathetic recovery.",
    long: "Each Massage Clog footbed is mapped with stimulation nodes positioned along key reflexology zones. Slip them on after a long day to ease tension, lower stress response, and signal the body that it's safe to recover.",
    specs: [
      ["Footbed", "Textured Wov3 Mesh"],
      ["Closure", "Slip-on"],
      ["Weight", "186 g / size 9"],
      ["Use", "Home, recovery, downtime"],
    ],
  },
  {
    sku: "CUSTOM",
    skuLabel: "Custom 3D Insoles",
    name: "Personalized Arch Support",
    image: "/assets/custom-insole-3d.png",
    gallery: [
      "/assets/custom-insole-3d.png",
      "/assets/custom-insole-detail-1.jpg?v=2",
      "/assets/custom-insole-detail-2.jpg?v=3",
      "/assets/custom-insole-detail-3.jpg",
    ],
    short: "Scanned, modeled, and printed to your arch profile for tailored biomechanical alignment.",
    long: "Scanning captures the geometry of your foot in seconds. We model the lattice density to your gait, then print a tailored insole that adapts to your arch, balance, and force transfer needs.",
    specs: [
      ["Material", "Custom Lattice"],
      ["Process", "3D Scan + Print"],
      ["Use", "Daily, recovery, training"],
    ],
  },
];

export const FEATURES = [
  {
    title: "2,500 Independent Support Points",
    lead: "Pressure dispersed, not absorbed.",
    body: "A woven TPU lattice cradles each footstep across thousands of micro-cells instead of one flat foam slab. Pressure that used to land in one spot now spreads through the whole sole — so your arches, heels and joints stop carrying the day on their own.",
    image: "/assets/feature-support-points.jpeg",
  },
  {
    title: "Acupressure Nervous System Stimulation",
    lead: "A direct line to your \u201Crest and digest\u201D mode.",
    body: "The sole of the foot is one of the most sensitive places on the body. Soft pressure nodes in the WV-3 footbed gently meet the reflex points reflexology traditions have worked with for centuries \u2014 a quiet cue for the body to soften, exhale, and drop out of fight-or-flight.",
    image: "/assets/feature-acupressure.jpeg",
  },
  {
    title: "Custom Arch-Matched Insoles",
    lead: "Engineered from your foot, not a size chart.",
    body: "A 2-minute structured-light scan reads the shape of your foot, then our team tunes lattice density across the heel, arch and forefoot to the way you actually walk and stand. The result is a pair of insoles that feel made-for-you because they are — no off-the-shelf compromise, no break-in period.",
    image: "/assets/feature-arch-insoles.jpeg",
  },
  {
    title: "Breathable Recovery Structure",
    lead: "No sweat, no swelling, no sticky 12-hour shifts.",
    body: "Open lattice geometry lets air move through your sole the way it moves through mesh — so feet stay cool, calm and un-swollen through long days, long flights and long evenings on your feet. Less trapped heat, less end-of-day ache.",
    image: "/assets/feature-breathable.jpeg",
  },
  {
    title: "Zero-Waste, On-Demand Manufacturing",
    lead: "Printed when you order. Recyclable when you’re done.",
    body: "Each pair is printed only after it’s ordered — no molds, no tooling, no overstock. Because the lattice is a single TPU material (not the 30+ glued components in a typical sneaker), the whole shoe can be ground down and re-extruded at end of life.",
    image: "/assets/feature-3d-printed.jpeg",
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'technology', label: 'Technology' },
  { id: 'fit', label: 'Fit & Scan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'wholesale', label: 'Wholesale' },
  { id: 'blog', label: 'Blog' },
  { id: 'about', label: 'About' },
  { id: 'press', label: 'Press' },
];


