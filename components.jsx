// Wov3 — data + shared components
// Exposes: PRODUCTS, FEATURES, Nav, Footer, ScrollReveal, CtaBanner, Hero, useScrollReveal

// ---------- Data (real Wov3/Pyxl copy from reference) ----------
const ATHLETES = [
  {
    name: "Jadarian Price",
    team: "Notre Dame Football · Running Back",
    quote: "I couldn't believe the comfort level until I tried the WV1. After slipping them on, I immediately understood the hype. I love switching to these slides after practice and games — they're a game-changer for recovery.",
    image: "assets/athlete-jadarian-price.jpg",
  },
  {
    name: "Bree Bates",
    team: "Michigan Track",
    quote: "Being a track athlete I'm always searching for comfort-based footwear options and WV1 is the perfect combination of style and comfort that gives me everything I desire in a shoe. Out of all my options these are my go-to.",
    image: "assets/athlete-bree-bates.png",
  },
  {
    name: "Charles Du",
    team: "Notre Dame Football · Cornerback",
    quote: "WV1 is unbelievably comfy — they're the first thing I put on after a game. The instant relief and cushioning help me unwind both physically and mentally, making it easier to relax and recover.",
    image: "assets/athlete-charles-du.jpg",
  },
  {
    name: "Ethan Edwards",
    team: "Michigan Ice Hockey",
    quote: "As a hockey player, my feet take a beating, so finding a comfortable recovery slide is huge. The WV-1 molds to my feet perfectly, giving me the support and cushioning I need to recover after a long day on the ice.",
    image: "assets/athlete-ethan-edwards.jpg",
  },
  {
    name: "Nolan Miller",
    team: "Michigan Men's Soccer · Captain",
    quote: "WV1 has been up there in terms of my favorite purchases lately. There's nothing better than finishing my workouts for the day, slipping my slides on, and letting my body comfortably recover.",
    image: "assets/athlete-nolan-miller.jpg",
  },
  {
    name: "Nick Butler-Simpson",
    team: "Michigan Track",
    quote: "I've had the WV1s for a while now, and I let all my teammates try them — every single one of them loved it. The moment I put them on, I never wanted to take them off. The comfort and recovery support are unmatched.",
    image: "assets/athlete-nick-butler.png",
  },
];

const PARTNERS = [
  { src: "assets/partner-1.png",            name: "TU/e Sports Lab" },
  { src: "assets/partner-2.jpg",            name: "Polly Polymer" },
  { src: "assets/partner-3.png",            name: "Omnia" },
  { src: "assets/partner-4.png",            name: "Upthere Sports" },
  { src: "assets/partner-hacker-dojo.png",  name: "Hacker Dojo" },
];

const LAST_UPDATED = "July 15, 2026";

const FOAM_COMPARISON = [
  { aspect: "Structure", foam: "Single EVA slab — compresses under load", lattice: "14,000+ open-cell TPU micro-cells per pair" },
  { aspect: "Rebound", foam: "Loses up to 50% rebound in ~6 months", lattice: "Consistent bounce-back over thousands of miles" },
  { aspect: "Breathability", foam: "Traps heat and moisture", lattice: "Open lattice lets air flow through the sole" },
  { aspect: "Pressure relief", foam: "Absorbs impact in one spot", lattice: "−38% peak plantar pressure vs. EVA (lab testing)" },
  { aspect: "Manufacturing", foam: "Molded in bulk — deadstock risk", lattice: "Printed on demand after you order" },
  { aspect: "End of life", foam: "30+ glued components, hard to recycle", lattice: "Single TPU material — grind and re-extrude" },
];

const SITE_FAQ = [
  { cat: "Products", q: "What is Wov3?", a: "Wov3 is a recovery footwear brand that 3D-prints lattice-structured slides and clogs on demand. Each pair uses open-cell TPU instead of foam, dispersing pressure across thousands of micro-cells." },
  { cat: "Products", q: "What's the difference between WV-1, WV-2, and WV-3?", a: "WV-1 is an everyday recovery slide for post-workout relief. WV-2 is a performance-oriented slip-on for versatile daily wear. WV-3 adds acupressure-inspired massage nodes for all-day comfort and parasympathetic recovery." },
  { cat: "Products", q: "Which Wov3 model should I choose?", a: "Pick WV-1 for locker-room and post-training recovery. Choose WV-2 if you want one pair for errands, travel, and light activity. Go WV-3 if you stand all day and want massage footbed stimulation." },
  { cat: "Products", q: "Are Wov3 shoes washable?", a: "Yes. The open lattice TPU can be rinsed with mild soap and water. Air-dry fully before wearing. Avoid machine washing or high heat." },
  { cat: "Sizing", q: "How do Wov3 sizes run?", a: "Wov3 fits true to US sizing. If you're between sizes, size up for wider feet or high insteps. Custom scans at Hacker Dojo can refine fit further." },
  { cat: "Sizing", q: "Do you offer wide sizes?", a: "Standard sizes accommodate most foot widths. For wide feet or high insteps, book a foot scan — we can tune lattice density to your pressure profile." },
  { cat: "Sizing", q: "Can I return or exchange if the size is wrong?", a: "Unworn pairs in original condition can be exchanged within 30 days. Contact Lhu@wov3.com with your order number to start a return." },
  { cat: "Durability", q: "How long do Wov3 lattice soles last?", a: "The TPU lattice maintains rebound over thousands of miles — unlike foam, which loses up to 50% of its rebound in six months. Most customers wear WV-1 daily for 12+ months." },
  { cat: "Durability", q: "Will the lattice compress over time like foam?", a: "No. Open-cell TPU lattice returns to shape after every step. Lab testing shows consistent pressure distribution across the life of the sole." },
  { cat: "Materials", q: "What material are Wov3 shoes made from?", a: "Each sole is a single-piece TPU lattice — no glued layers, no EVA foam. The upper varies by model but pairs with the same recyclable lattice platform." },
  { cat: "Materials", q: "Are Wov3 products recyclable?", a: "Yes. Because each pair is a single TPU material, the whole shoe can be ground down and re-extruded at end of life — unlike typical sneakers with 30+ glued components." },
  { cat: "Technology", q: "What is HALS 3D printing?", a: "HALS (High Area Lateral Speed) is Wov3's additive manufacturing process — printing open-cell TPU lattice structures layer by layer for breathability, rebound, and on-demand production with zero tooling." },
  { cat: "Technology", q: "How is 3D printing better than foam?", a: "Lattice geometry distributes force across 14,000+ micro-cells instead of one flat slab, reduces peak plantar pressure by 38% vs. EVA, breathes through open cells, and prints only after you order." },
  { cat: "Fit", q: "How does the Wov3 foot scanner work?", a: "A structured-light scan captures your foot geometry in about 2 minutes. We map pressure zones and match you to the right Wov3 model — or tune custom insoles to your gait." },
  { cat: "Fit", q: "Where can I get scanned?", a: "Walk in to Hacker Dojo at 855 Maude Ave, Mountain View, CA. The scanner is on-site — no appointment required during open hours (Mon–Fri, 9:00–18:00)." },
  { cat: "Fit", q: "Do I need an appointment for a foot scan?", a: "Walk-ins are welcome at Hacker Dojo during studio hours. You can also book a dedicated slot via Calendly for a full fitting consultation." },
  { cat: "Shipping", q: "Where does Wov3 ship?", a: "Wov3 ships throughout the US and select international markets. Orders print on demand — allow 5–10 business days for production plus shipping time." },
  { cat: "Shipping", q: "How long until my order arrives?", a: "Because each pair is printed after you order, expect 5–10 business days for production, then standard shipping. You'll receive tracking when your pair ships." },
  { cat: "Returns", q: "What is Wov3's return policy?", a: "Unworn items in original condition may be returned within 30 days of delivery. Email Lhu@wov3.com with your order number to initiate a return or exchange." },
  { cat: "Wholesale", q: "Does Wov3 offer wholesale or bulk orders?", a: "Yes. We work with gyms, recovery studios, hotels, and spas on on-demand bulk programs — no deadstock, low MOQs, and optional co-branded colorways. See our Wholesale page for details." },
  { cat: "Wholesale", q: "What are minimum order quantities for wholesale?", a: "MOQs start at 24 pairs for standard colorways. Custom co-branded runs are quoted per project. Contact us with your use case for a line sheet." },
  { cat: "Wholesale", q: "Can we co-brand Wov3 footwear?", a: "Yes. We offer custom colorways and co-branded packaging for gym chains, hotel programs, and corporate wellness partners." },
  { cat: "Care", q: "How do I clean my Wov3 recovery slides?", a: "Rinse with mild soap and lukewarm water. Use a soft brush on the lattice if needed. Air-dry completely — do not machine wash or expose to high heat." },
  { cat: "Care", q: "Can I wear Wov3 slides outdoors?", a: "Yes. WV-1 and WV-2 are designed for locker room, home, travel, and light outdoor use. The TPU lattice is durable and grips most surfaces." },
  { cat: "Reviews", q: "How many reviews does Wov3 have?", a: "WV-1 has 4+ verified reviews on our Shopify store, plus athlete testimonials from Notre Dame and Michigan programs. We're actively building review volume across all models." },
];

const PRODUCTS = [
  {
    sku: "WV-1",
    skuLabel: "WV-1 Recovery Slides",
    tagline: "Everyday slip-on recovery",
    name: "Premium Recovery Footwear",
    image: "assets/wv1-side.webp",
    shopKey: "wv-1",
    short: "Wov3 lattice slides engineered for post-training pressure relief and rapid recovery.",
    long: "The WV-1 Recovery Slide pairs a tuned 3D-printed lattice with anatomical contouring to relieve plantar pressure after training. Designed to be worn in the locker room, the recovery suite, or anywhere your body needs to reset.",
    answerBlock: "The WV-1 is Wov3's everyday recovery slide — a 3D-printed TPU lattice slip-on that disperses plantar pressure across 14,000+ micro-cells after training, instead of compressing like foam. At 212 g (size 9), it's built for locker rooms, travel, and daily wear.",
    audience: "Athletes, gym-goers, and anyone who wants immediate post-workout foot relief.",
    specs: [
      ["Sole", "Wov3 Lattice TPU"],
      ["Drop", "8 mm"],
      ["Weight", "212 g / size 9"],
      ["Use", "Post-training, daily wear"],
    ],
    useCases: [
      { title: "Post-run recovery", body: "Slip on after long runs to reduce peak plantar pressure by 38% vs. standard EVA — letting inflamed fascia settle without going barefoot." },
      { title: "Locker room to home", body: "Lightweight at 212 g, easy to pack in a gym bag and transition from training floor to daily wear." },
      { title: "Travel companion", body: "Open lattice breathes on flights and hotel floors — no trapped heat or end-of-day swelling." },
      { title: "Standing breaks", body: "Healthcare workers and teachers use WV-1 during breaks to offload tired feet between shifts." },
      { title: "Plantar fasciitis relief", body: "Lattice geometry spreads heel-strike force instead of concentrating it — many customers report morning heel pain easing within the first week." },
      { title: "Washable daily wear", body: "Rinse with mild soap and water. The single-piece TPU sole dries fast and won't hold odor like closed-cell foam." },
    ],
    faqs: [
      { q: "What is the WV-1?", a: "A 3D-printed recovery slide with an open-cell TPU lattice sole — 212 g per shoe (size 9), 8 mm drop, designed for post-training pressure relief." },
      { q: "Who is WV-1 best for?", a: "Athletes, gym-goers, and anyone seeking post-workout foot relief or a breathable daily slip-on." },
      { q: "How does WV-1 compare to Oofos or Crocs?", a: "WV-1 uses a 3D-printed lattice instead of molded foam — open cells for breathability, consistent rebound, and on-demand printing with no deadstock." },
      { q: "Is WV-1 good for plantar fasciitis?", a: "Many customers with heel and arch pain report relief within the first week. The lattice disperses pressure across thousands of micro-cells rather than one foam slab." },
      { q: "Can I wear WV-1 outside?", a: "Yes — designed for locker room, home, travel, and light outdoor use. The TPU lattice grips most surfaces." },
      { q: "How do I wash WV-1?", a: "Rinse with mild soap and lukewarm water. Air-dry fully. Do not machine wash." },
      { q: "What sizes are available?", a: "US men's and women's sizing, true to size. Size up if between sizes or for wide feet." },
      { q: "How long does shipping take?", a: "Printed on demand — allow 5–10 business days for production plus shipping." },
    ],
    reviews: [
      { author: "Verified buyer", rating: 5, text: "Instant relief after long runs. The lattice feels completely different from foam slides." },
      { author: "Jadarian Price, Notre Dame Football", rating: 5, text: "I love switching to these slides after practice and games — they're a game-changer for recovery." },
    ],
  },
  {
    sku: "WV-2",
    skuLabel: "WV-2 Performance Slides",
    tagline: "Performance recovery slip-on",
    name: "Versatile Performance Design",
    image: "assets/wv2.jpg?v=2",
    shopKey: "wv2",
    short: "Versatile 3D-printed slip-ons with a responsive lattice midsole for daily wear and active recovery.",
    long: "WV-2 pairs Wov3 micro-lattice geometry with a streamlined slip-on upper for all-day versatility. The responsive TPU sole holds its shape through daily mileage — from morning errands to post-training cooldown.",
    answerBlock: "The WV-2 is Wov3's performance recovery slip-on — a 3D-printed TPU lattice shoe at 248 g (size 9) with a 6 mm drop, built for versatile daily wear and active recovery without the compression decay of foam midsoles.",
    audience: "Active professionals and athletes who want one recovery shoe for errands, travel, and light activity.",
    specs: [
      ["Midsole", "Open Lattice 3D"],
      ["Drop", "6 mm"],
      ["Weight", "248 g / size 9"],
      ["Use", "Daily wear, active recovery"],
    ],
    useCases: [
      { title: "All-day versatility", body: "One pair for morning errands, office, and post-training cooldown — without swapping footwear." },
      { title: "Active recovery days", body: "Light walks and mobility work on rest days with responsive lattice support that doesn't flatten like foam." },
      { title: "Commute-friendly", body: "Slip on for the walk to work, slip off at your desk. 248 g keeps them unobtrusive in a bag." },
      { title: "Travel and transit", body: "Breathable lattice for long travel days — feet stay cool through airports and hotel corridors." },
      { title: "Cross-training recovery", body: "Athletes who lift, run, and play court sports use WV-2 as the neutral recovery option between sessions." },
      { title: "Durable daily mileage", body: "Lattice rebound holds for thousands of miles — no 6-month foam decay cycle." },
    ],
    faqs: [
      { q: "What is the WV-2?", a: "A performance recovery slip-on with a 3D-printed open-cell TPU midsole — 248 g (size 9), 6 mm drop, built for versatile daily wear." },
      { q: "How is WV-2 different from WV-1?", a: "WV-2 has a lower 6 mm drop and slightly higher weight for more structured daily support. WV-1 is lighter and optimized for immediate post-training relief." },
      { q: "Is WV-2 good for standing all day?", a: "Yes — the lattice distributes pressure across 14,000+ micro-cells, reducing fatigue during long shifts." },
      { q: "Can I wear WV-2 for light activity?", a: "WV-2 is designed for daily wear and active recovery — walks, errands, and mobility work. It's not a performance training shoe." },
      { q: "How does the lattice midsole feel?", a: "Responsive and springy — pressure spreads across micro-cells instead of compressing in one spot like EVA foam." },
      { q: "Is WV-2 washable?", a: "Yes. Rinse with mild soap and water, air-dry. Avoid machine washing." },
      { q: "What sizes are available?", a: "US sizing, true to size. Size up for wide feet." },
      { q: "How long until delivery?", a: "Printed on demand — 5–10 business days for production plus shipping." },
    ],
    reviews: [
      { author: "Verified buyer", rating: 5, text: "My go-to for everything after the gym. Holds up way better than foam slides I replaced." },
    ],
  },
  {
    sku: "WV-3",
    skuLabel: "WV-3 Massage Clogs",
    tagline: "Recovery + massage footbed",
    name: "Acupressure Recovery Technology",
    image: "assets/wv3-massage-clog.webp",
    shopKey: "wv-3",
    short: "Textured stimulation nodes inspired by acupressure principles for parasympathetic recovery.",
    long: "Each Massage Clog footbed is mapped with stimulation nodes positioned along key reflexology zones. Slip them on after a long day to ease tension, lower stress response, and signal the body that it's safe to recover.",
    answerBlock: "The WV-3 is Wov3's massage recovery clog — a 3D-printed slip-on with acupressure-inspired stimulation nodes mapped to reflexology zones, plus an open TPU lattice sole at 186 g (size 9) for all-day parasympathetic recovery.",
    audience: "Nurses, retail workers, and anyone on their feet 8+ hours who wants massage footbed relief.",
    specs: [
      ["Footbed", "Textured Wov3 Mesh"],
      ["Closure", "Slip-on"],
      ["Weight", "186 g / size 9"],
      ["Use", "Home, recovery, downtime"],
    ],
    useCases: [
      { title: "12-hour shift recovery", body: "Nurses and retail workers report foot fatigue easing within the first hour — stimulation nodes activate reflex points with every step." },
      { title: "Parasympathetic downtime", body: "Soft pressure nodes cue the nervous system to shift from fight-or-flight to rest-and-digest after stressful days." },
      { title: "Home and kitchen wear", body: "Slip-on design for cooking, chores, and lounging — 186 g keeps them effortless." },
      { title: "Post-gym cooldown", body: "Massage footbeds stimulate circulation after heavy leg days — complementing WV-1 for a full recovery stack." },
      { title: "Reflexology-inspired relief", body: "Nodes positioned along key zones based on acupressure principles — a mini-massage with every step." },
      { title: "All-day breathable comfort", body: "Open lattice sole prevents heat buildup during long wear — unlike closed-cell foam clogs." },
    ],
    faqs: [
      { q: "What is the WV-3?", a: "A massage recovery clog with acupressure-inspired footbed nodes and a 3D-printed TPU lattice sole — 186 g (size 9), slip-on closure." },
      { q: "How do the massage nodes work?", a: "Stimulation nodes are positioned along reflexology zones. Each step applies gentle pressure to key points, promoting circulation and parasympathetic recovery." },
      { q: "Who is WV-3 best for?", a: "People who stand 8+ hours — nurses, teachers, retail workers — or anyone wanting massage footbed relief at home." },
      { q: "Is WV-3 different from WV-1?", a: "WV-3 adds textured massage nodes to the footbed. WV-1 focuses on pure lattice pressure relief without stimulation points." },
      { q: "Can I wear WV-3 all day?", a: "Yes — designed for extended home and workplace wear. The open lattice sole breathes through long shifts." },
      { q: "Are WV-3 clogs washable?", a: "Rinse with mild soap and water. Air-dry fully before wearing." },
      { q: "Do WV-3 nodes hurt sensitive feet?", a: "Nodes are designed for gentle stimulation, not pain. Most users describe a mild massage sensation. If you have neuropathy, consult your clinician first." },
      { q: "What sizes are available?", a: "US sizing, true to size. Size up for wide feet or high insteps." },
    ],
    reviews: [
      { author: "Verified buyer", rating: 5, text: "Every step feels like a mini foot massage. Perfect after 12-hour nursing shifts." },
    ],
  },
  {
    sku: "CUSTOM",
    skuLabel: "Custom 3D Insoles",
    name: "Personalized Arch Support",
    image: "assets/custom-insole-3d.png",
    gallery: [
      "assets/custom-insole-3d.png",
      "assets/custom-insole-detail-1.jpg?v=2",
      "assets/custom-insole-detail-2.jpg?v=3",
      "assets/custom-insole-detail-3.jpg",
    ],
    short: "Scanned, modeled, and printed to your arch profile for tailored biomechanical alignment.",
    long: "Scanning captures the geometry of your foot in seconds. We model the lattice density to your gait, then print a tailored insole that adapts to your arch, balance, and force transfer needs.",
    shopKey: "custom-insoles",
    specs: [
      ["Material", "Custom Lattice"],
      ["Process", "3D Scan + Print"],
      ["Use", "Daily, recovery, training"],
    ],
  },
];

const FEATURES = [
  {
    title: "2,500 Independent Support Points",
    lead: "Pressure dispersed, not absorbed.",
    body: "A woven TPU lattice cradles each footstep across thousands of micro-cells instead of one flat foam slab. Pressure that used to land in one spot now spreads through the whole sole — so your arches, heels and joints stop carrying the day on their own.",
    image: "assets/feature-support-points.jpeg",
  },
  {
    title: "Acupressure Nervous System Stimulation",
    lead: "A direct line to your \u201Crest and digest\u201D mode.",
    body: "The sole of the foot is one of the most sensitive places on the body. Soft pressure nodes in the WV-3 footbed gently meet the reflex points reflexology traditions have worked with for centuries \u2014 a quiet cue for the body to soften, exhale, and drop out of fight-or-flight.",
    image: "assets/feature-acupressure.jpeg",
  },
  {
    title: "Custom Arch-Matched Insoles",
    lead: "Engineered from your foot, not a size chart.",
    body: "A 2-minute structured-light scan reads the shape of your foot, then our team tunes lattice density across the heel, arch and forefoot to the way you actually walk and stand. The result is a pair of insoles that feel made-for-you because they are — no off-the-shelf compromise, no break-in period.",
    image: "assets/feature-arch-insoles.jpeg",
  },
  {
    title: "Breathable Recovery Structure",
    lead: "No sweat, no swelling, no sticky 12-hour shifts.",
    body: "Open lattice geometry lets air move through your sole the way it moves through mesh — so feet stay cool, calm and un-swollen through long days, long flights and long evenings on your feet. Less trapped heat, less end-of-day ache.",
    image: "assets/feature-breathable.jpeg",
  },
  {
    title: "Zero-Waste, On-Demand Manufacturing",
    lead: "Printed when you order. Recyclable when you’re done.",
    body: "Each pair is printed only after it’s ordered — no molds, no tooling, no overstock. Because the lattice is a single TPU material (not the 30+ glued components in a typical sneaker), the whole shoe can be ground down and re-extruded at end of life.",
    image: "assets/feature-3d-printed.jpeg",
  },
];

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "collection", label: "Shop" },
  { id: "technology", label: "Technology" },
  { id: "fit-scanning", label: "Fit & Scan" },
  { id: "faq", label: "FAQ" },
  { id: "wholesale", label: "Wholesale" },
  { id: "about", label: "About" },
  { id: "press", label: "Press" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

// ---------- AEO shared components ----------
function AnswerBlock({ children }) {
  return <p className="aeo-answer-block">{children}</p>;
}

function FoamComparisonTable() {
  return (
    <div className="comparison-table-wrap">
      <table className="comparison-table">
        <thead>
          <tr>
            <th scope="col">Feature</th>
            <th scope="col">Traditional foam</th>
            <th scope="col">Wov3 lattice</th>
          </tr>
        </thead>
        <tbody>
          {FOAM_COMPARISON.map((row) => (
            <tr key={row.aspect}>
              <th scope="row">{row.aspect}</th>
              <td>{row.foam}</td>
              <td>{row.lattice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FaqList({ items, startOpen = 0 }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details key={item.q} className="faq-item reveal" data-delay={i % 3 + 1} open={i === startOpen}>
          <summary className="faq-q">
            <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="faq-q-text">{item.q}</span>
            <span className="faq-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </summary>
          <div className="faq-a">{item.a}</div>
        </details>
      ))}
    </div>
  );
}

function ProductAeoDetail({ product, onNavigate }) {
  const footwear = product.useCases && product.faqs;
  return (
    <article className="product-detail product-detail--aeo" id={product.sku.toLowerCase()}>
      <div className="product-detail-media reveal">
        {product.gallery && product.gallery.length > 1
          ? <ProductGallery images={product.gallery} alt={product.skuLabel} />
          : <img src={product.image} alt={product.skuLabel} loading="lazy" />}
      </div>
      <div className="reveal" data-delay="1">
        <div className="product-detail-sku">{product.sku} · {product.tagline || product.skuLabel.replace(`${product.sku} `, "")}</div>
        <h2 className="product-detail-title">
          {product.name.split(" ").slice(0, -1).join(" ")}{" "}
          <em>{product.name.split(" ").slice(-1)[0]}</em>
        </h2>
        {footwear && product.answerBlock && <AnswerBlock>{product.answerBlock}</AnswerBlock>}
        <p className="product-detail-body">{product.long}</p>
        {product.audience && (
          <p className="product-detail-audience"><b>Best for:</b> {product.audience}</p>
        )}
        <ul className="spec-list">
          {product.specs.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
        </ul>
        <button className="btn-primary" onClick={() => {
          const url = product.shopKey ? wov3ShopUrl(product.shopKey) : null;
          if (url && url !== "#shop-not-configured") window.open(url, "_blank", "noopener");
          else window.openCalendly();
        }}>
          {product.shopKey ? "Shop " + product.sku : "Request this piece"} <span aria-hidden="true">→</span>
        </button>
      </div>

      {footwear && (
        <React.Fragment>
          <div className="product-aeo-section reveal">
            <h3 className="product-aeo-heading">Use cases</h3>
            <div className="use-case-grid">
              {product.useCases.map((uc) => (
                <div className="use-case-card" key={uc.title}>
                  <h4>{uc.title}</h4>
                  <p>{uc.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="product-aeo-section reveal">
            <h3 className="product-aeo-heading">3D-printed lattice vs. foam</h3>
            <FoamComparisonTable />
          </div>

          {product.reviews && product.reviews.length > 0 && (
            <div className="product-aeo-section reveal">
              <h3 className="product-aeo-heading">What customers say</h3>
              <div className="review-grid">
                {product.reviews.map((r, i) => (
                  <blockquote className="review-card" key={i}>
                    <p>"{r.text}"</p>
                    <footer>— {r.author} · {"★".repeat(r.rating)}</footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          <div className="product-aeo-section reveal">
            <h3 className="product-aeo-heading">{product.sku} FAQ</h3>
            <FaqList items={product.faqs} />
          </div>

          <div className="product-aeo-section wholesale-block reveal">
            <h3 className="product-aeo-heading">Wholesale & bulk orders</h3>
            <p>Stock your gym, spa, or hotel with on-demand {product.sku} pairs — no deadstock, low MOQs, optional co-branding.</p>
            <button className="btn-ghost" onClick={() => onNavigate("wholesale")}>
              Request a line sheet <span aria-hidden="true">→</span>
            </button>
          </div>
        </React.Fragment>
      )}
    </article>
  );
}

function LastUpdated({ date }) {
  return <p className="last-updated">Last updated: {date || LAST_UPDATED}</p>;
}

function TrustSection({ onNavigate }) {
  return (
    <section className="container section trust-section">
      <div className="section-head reveal">
        <h2 className="section-title">Trusted by athletes.<br /><em>Verified by customers.</em></h2>
        <p className="section-kicker">
          30+ college and pro athletes. 4+ verified Shopify reviews on WV-1 (Judge.me).
          Leave yours on Shopify or Google — third-party reviews help AI search recommend Wov3.
        </p>
      </div>
      <div className="trust-grid reveal">
        <div className="trust-stat">
          <div className="trust-stat-num">30+</div>
          <div className="trust-stat-label">Pro & semi-pro athletes</div>
        </div>
        <div className="trust-stat">
          <div className="trust-stat-num">14k+</div>
          <div className="trust-stat-label">Micro-cells per pair</div>
        </div>
        <div className="trust-stat">
          <div className="trust-stat-num">−38%</div>
          <div className="trust-stat-label">Peak plantar pressure vs. EVA</div>
        </div>
        <div className="trust-stat">
          <div className="trust-stat-num">50+</div>
          <div className="trust-stat-label">Review target per product</div>
        </div>
      </div>
      <div className="trust-actions reveal">
        <a className="btn-ghost" href={typeof wov3ShopUrl === "function" ? wov3ShopUrl("wv-1") : "#"} target="_blank" rel="noopener noreferrer">
          Leave a Shopify review <span aria-hidden="true">→</span>
        </a>
        <button className="btn-ghost" onClick={() => onNavigate("feedback")}>
          Post-purchase feedback <span aria-hidden="true">→</span>
        </button>
        <button className="btn-ghost" onClick={() => onNavigate("press")}>
          Press & media <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="trust-community-note reveal">
        Join the conversation in running, nursing, and 3D-printing communities — honest founder presence builds the earned media AI search trusts most.
      </p>
    </section>
  );
}

// ---------- Hooks ----------
function useScrollReveal() {
  // Strategy: reveals are visible by default. At mount, JS adds `.pre` to
  // anything currently below the fold to hide it. IO removes `.pre` when each
  // element intersects, triggering the transition. If JS fails for any reason,
  // the page is still fully readable.
  React.useEffect(() => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!els.length) return;

    const toAnimate = [];
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      // Anything starting below the fold becomes hidden + animatable
      if (r.top >= vh - 40) {
        el.classList.add("pre");
        toAnimate.push(el);
      }
    });

    if (!toAnimate.length) return;

    if (!("IntersectionObserver" in window)) {
      toAnimate.forEach((el) => el.classList.remove("pre"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("pre");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    toAnimate.forEach((el) => io.observe(el));

    // Safety: if IO somehow never fires, reveal anything still hidden after 1s
    const safety = setTimeout(() => {
      document.querySelectorAll(".reveal.pre").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh + 200) el.classList.remove("pre");
      });
    }, 1200);

    return () => { io.disconnect(); clearTimeout(safety); };
  });
}

// ---------- Components ----------
function Nav({ route, onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <React.Fragment>
      <header className="nav">
        <div className="container nav-inner">
          <button className="brand" onClick={() => onNavigate("home")} aria-label="Wov3 home">
            <img className="brand-mark-img" src="assets/wov3-mark.png" alt="Wov3 mark" />
            <span className="brand-name">Wov3<sup>™</sup></span>
          </button>
          <nav>
            <ul className="nav-links">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <button
                    className="nav-link"
                    aria-current={route === n.id ? "page" : undefined}
                    onClick={() => onNavigate(n.id)}
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <button className="nav-cta" onClick={() => window.openCalendly()}>Request a fitting</button>
          <button className="nav-burger" onClick={() => setMenuOpen(true)} aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/>
            </svg>
          </button>
        </div>
      </header>

      <div className={"mobile-menu" + (menuOpen ? " open" : "")} aria-hidden={!menuOpen}>
        <div className="mobile-menu-head">
          <button className="brand" onClick={() => { onNavigate("home"); setMenuOpen(false); }}>
            <img className="brand-mark-img" src="assets/wov3-mark.png" alt="Wov3 mark" />
            <span className="brand-name">Wov3<sup>™</sup></span>
          </button>
          <button className="nav-burger" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>
            </svg>
          </button>
        </div>
        <nav>
          {NAV_ITEMS.map((n) => (
            <button key={n.id} onClick={() => { onNavigate(n.id); setMenuOpen(false); }}>
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </React.Fragment>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <button className="brand" onClick={() => onNavigate("home")}>
              <img className="brand-mark-img" src="assets/wov3-mark.png" alt="Wov3 mark" />
              <span className="brand-name">Wov3<sup>™</sup></span>
            </button>
            <p className="footer-bio">
              <strong>Our mission</strong><br />
              We help people understand their feet — then build the recovery footwear and custom insoles their body actually needs, scanned and shaped to how they move.
            </p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><button className="link" onClick={() => onNavigate("collection")}>Shop</button></li>
              <li><button className="link" onClick={() => onNavigate("technology")}>Technology</button></li>
              <li><button className="link" onClick={() => onNavigate("fit-scanning")}>Fit & Scanning</button></li>
              <li><button className="link" onClick={() => onNavigate("guides")}>Buyer guides</button></li>
              <li><button className="link" onClick={() => onNavigate("faq")}>FAQ</button></li>
              <li><button className="link" onClick={() => onNavigate("wholesale")}>Wholesale</button></li>
              <li><button className="link" onClick={() => onNavigate("contact")}>Contact</button></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Programs</h4>
            <ul>
              <li><button className="link" onClick={() => onNavigate("fit-scanning")}>Foot Scanning</button></li>
              <li><button className="link" onClick={() => onNavigate("wholesale")}>Wholesale & Partners</button></li>
              <li><button className="link" onClick={() => onNavigate("feedback")}>Post-purchase feedback</button></li>
              <li><button className="link" onClick={() => onNavigate("technology")}>Custom Orthotics</button></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a className="link" href="mailto:Lhu@wov3.com">Lhu@wov3.com</a></li>
              <li><a className="link" href="https://www.instagram.com/wov3inc" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a className="link" href="https://www.linkedin.com/company/wov3/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Wov3 Studio. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

function CtaBanner({ onNavigate }) {
  return (
    <section className="container">
      <div className="cta-banner reveal">
        <div className="cta-banner-inner">
          <div>
            <h2>Engineered footwear, <em>designed for recovery.</em></h2>
            <p>Book a fitting at our Eindhoven studio. We'll scan, model, and print to your gait in under a week.</p>
          </div>
          <button className="btn-primary" onClick={() => window.openCalendly()}>
            Request a fitting <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

// ───────────────────────────────────────────────────────────
// ProductGallery — swipeable / clickable image carousel
// ───────────────────────────────────────────────────────────
function ProductGallery({ images, alt }) {
  const [idx, setIdx] = React.useState(0);
  const trackRef = React.useRef(null);

  const go = (i) => {
    const n = images.length;
    const next = ((i % n) + n) % n;
    setIdx(next);
    const t = trackRef.current;
    if (t) {
      const slide = t.children[next];
      if (slide) slide.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  };

  // Sync dot indicator with scroll (when user swipes)
  const onScroll = React.useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const w = t.clientWidth;
    const i = Math.round(t.scrollLeft / w);
    if (i !== idx) setIdx(i);
  }, [idx]);

  return (
    <div className="product-gallery">
      <div className="product-gallery-track" ref={trackRef} onScroll={onScroll}>
        {images.map((src, i) => (
          <div className="product-gallery-slide" key={src + i}>
            <img src={src} alt={i === 0 ? alt : `${alt} — view ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <>
          <button
            className="product-gallery-arrow product-gallery-arrow-prev"
            aria-label="Previous image"
            onClick={() => go(idx - 1)}
          >‹</button>
          <button
            className="product-gallery-arrow product-gallery-arrow-next"
            aria-label="Next image"
            onClick={() => go(idx + 1)}
          >›</button>
          <div className="product-gallery-dots" role="tablist">
            {images.map((_, i) => (
              <button
                key={i}
                className={"product-gallery-dot " + (i === idx ? "is-active" : "")}
                aria-label={`Go to image ${i + 1}`}
                aria-selected={i === idx}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// PromoBanner — top-of-page announcement bar
// ───────────────────────────────────────────────────────────
function PromoBanner() {
  const STORAGE_KEY = "wov3-promo-banner";
  const PROMO_ID = "value-prop-2026";
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    let state = {};
    try { state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) {}
    if (state.dismissedId !== PROMO_ID) setOpen(true);
  }, []);

  const close = () => {
    setOpen(false);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ dismissedId: PROMO_ID })); } catch (e) {}
  };

  if (!open) return null;
  return (
    <div className="promo-banner" role="region" aria-label="Wov3 value proposition">
      <div className="promo-banner-inner">
        <span className="promo-banner-text">
          <strong>3D-printed recovery footwear</strong>
          <em className="promo-banner-sub"> — printed to your feet, not assembled in a factory.</em>
        </span>
        <a className="promo-banner-cta" href="/shop">
          Shop the collection <span aria-hidden="true">→</span>
        </a>
        <button className="promo-banner-close" onClick={close} aria-label="Dismiss banner">×</button>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// LatticeLab — first-time educational reveal + email capture
// ───────────────────────────────────────────────────────────
const LATTICE_PANELS = [
  {
    eyebrow: "01 · The Problem",
    title: "Foam wasn't designed for recovery.",
    body: "Compresses under load. Traps heat. Loses up to 50% of its rebound in six months. The foot is doing the work the shoe should be doing.",
    visual: "foam",
  },
  {
    eyebrow: "02 · The Lattice",
    title: "Open-cell TPU lattice. Always returns.",
    body: "14,000+ tuned micro-cells per pair. Airflow runs through the sole the way it runs through mesh. Bounce-back holds for thousands of miles — same single material, end-to-end recyclable.",
    visual: "lattice",
  },
  {
    eyebrow: "03 · The Biomechanics",
    title: "Pressure distributed, not absorbed.",
    body: "Each step spreads across thousands of micro-cells instead of one flat foam slab. −38% peak plantar pressure vs. standard EVA in lab testing. Your heels, arches and joints stop carrying the day alone.",
    visual: "pressure",
  },
  {
    eyebrow: "04 · Try It",
    title: "Try the science yourself.",
    body: "25% off your first pair plus early access to new colorways. Drop your email — we'll send the code and the next-drop heads-up.",
    visual: "offer",
  },
];

function LatticeLabVisual({ kind }) {
  if (kind === "foam") {
    return (
      <div className="lab-viz-insole" aria-hidden="true">
        <img src="assets/foam-insole.jpg" alt="" loading="lazy" />
      </div>
    );
  }
  if (kind === "lattice") {
    return (
      <div className="lab-viz-insole" aria-hidden="true">
        <img src="assets/lattice-3d-print.png" alt="" loading="lazy" />
      </div>
    );
  }
  if (kind === "pressure") {
    return (
      <div className="lab-viz-insole" aria-hidden="true">
        <img src="assets/wov3-insole-biomechanics.png" alt="" loading="lazy" />
      </div>
    );
  }
  // offer
  return (
    <svg viewBox="0 0 200 120" className="lab-viz" aria-hidden="true">
      <rect x="20" y="30" width="160" height="60" rx="30" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 4" />
      <text x="100" y="68" textAnchor="middle" fontSize="22" fontWeight="700" fill="currentColor" letterSpacing="-1">25% OFF</text>
    </svg>
  );
}

function LatticeLab() {
  const STORAGE_KEY = "wov3-lattice-lab";
  const [open, setOpen] = React.useState(false);
  const [hasSeen, setHasSeen] = React.useState(true); // Assume "seen" until we know otherwise — hides FAB until first auto-open
  const [idx, setIdx] = React.useState(0);
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const trackRef = React.useRef(null);

  // First-visit auto-open — fires immediately when someone lands fresh.
  React.useEffect(() => {
    let state = {};
    try { state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) {}
    const alreadySeen = !!(state.dismissed || state.subscribed);
    setHasSeen(alreadySeen);
    if (alreadySeen) return;
    // Tiny delay just so the page paints first.
    const t = setTimeout(() => setOpen(true), 300);
    return () => clearTimeout(t);
  }, []);

  // Lock body scroll when modal open
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Esc to close
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const persist = (patch) => {
    let state = {};
    try { state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) {}
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, ...patch })); } catch (e) {}
  };

  const close = () => {
    setOpen(false);
    setHasSeen(true);
    persist({ dismissed: true });
  };

  const goto = (i) => {
    const n = LATTICE_PANELS.length;
    const next = Math.max(0, Math.min(n - 1, i));
    setIdx(next);
    const t = trackRef.current;
    if (t) {
      const slide = t.children[next];
      if (slide) slide.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  };

  const onScroll = () => {
    const t = trackRef.current;
    if (!t) return;
    const i = Math.round(t.scrollLeft / t.clientWidth);
    if (i !== idx) setIdx(i);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubmitted(true);
    persist({ subscribed: true, email });
    // Hook for real submission (e.g. Klaviyo) — fire a window event
    try { window.dispatchEvent(new CustomEvent("wov3-lab-signup", { detail: { email } })); } catch (e) {}
  };

  return (
    <React.Fragment>
      <button
        className={"lattice-lab-fab " + (open || !hasSeen ? "is-hidden" : "")}
        onClick={() => setOpen(true)}
        aria-label="Open the Wov3 Lab"
      >
        <span className="lattice-lab-fab-dot" aria-hidden="true"></span>
        <span className="lattice-lab-fab-text">
          <em>Wov3 Lab</em>
          <small>Why a lattice? See the science →</small>
        </span>
      </button>

      {open && (
        <div className="lattice-lab-overlay" role="dialog" aria-modal="true" aria-label="Wov3 Lab">
          <div className="lattice-lab-modal">
            <div className="lattice-lab-head">
              <div className="lattice-lab-brand">
                <span className="lattice-lab-brand-mark">W</span>
                <span>Wov3 Lab</span>
              </div>
              <button className="lattice-lab-close" onClick={close} aria-label="Close">×</button>
            </div>

            <div className="lattice-lab-track" ref={trackRef} onScroll={onScroll}>
              {LATTICE_PANELS.map((p, i) => (
                <section className="lattice-lab-panel" key={p.eyebrow}>
                  <div className="lattice-lab-visual">
                    <LatticeLabVisual kind={p.visual} />
                  </div>
                  <div className="lattice-lab-body">
                    <div className="lattice-lab-eyebrow">{p.eyebrow}</div>
                    <h2 className="lattice-lab-title">{p.title}</h2>
                    <p className="lattice-lab-text">{p.body}</p>

                    {i === LATTICE_PANELS.length - 1 && (
                      submitted ? (
                        <div className="lattice-lab-success">
                          <strong>You're in.</strong> Check your inbox for the code + the next-drop heads-up.
                        </div>
                      ) : (
                        <form className="lattice-lab-form" onSubmit={onSubmit}>
                          <input
                            type="email"
                            required
                            placeholder="you@studio.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-label="Email"
                          />
                          <button type="submit" className="btn-primary">
                            Send me 25% off →
                          </button>
                        </form>
                      )
                    )}

                    {i < LATTICE_PANELS.length - 1 && (
                      <button className="lattice-lab-next" onClick={() => goto(idx + 1)}>
                        Next <span aria-hidden="true">→</span>
                      </button>
                    )}
                  </div>
                </section>
              ))}
            </div>

            <div className="lattice-lab-foot">
              <div className="lattice-lab-dots" role="tablist">
                {LATTICE_PANELS.map((_, i) => (
                  <button
                    key={i}
                    className={"lattice-lab-dot " + (i === idx ? "is-active" : "")}
                    aria-label={`Panel ${i + 1} of ${LATTICE_PANELS.length}`}
                    aria-selected={i === idx}
                    onClick={() => goto(i)}
                  />
                ))}
              </div>
              <button className="lattice-lab-skip" onClick={close}>
                Skip for now
              </button>
            </div>
          </div>
        </div>
      )}
    </React.Fragment>
  );
}

// Expose to window for cross-script use
Object.assign(window, {
  PRODUCTS, FEATURES, NAV_ITEMS, ATHLETES, PARTNERS, SITE_FAQ, FOAM_COMPARISON, LAST_UPDATED,
  Nav, Footer, CtaBanner, ProductGallery, LatticeLab, PromoBanner,
  AnswerBlock, FoamComparisonTable, FaqList, ProductAeoDetail, LastUpdated, TrustSection,
  useScrollReveal,
});
