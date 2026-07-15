// Wov3 — Phase 2 bottom-of-funnel content pages (AEO guides)
// Exposes: GUIDE_PAGES, GuidesHubPage, ContentGuidePage, FeedbackPage

const GUIDE_PAGES = [
  // ── Use-case pages ──
  {
    slug: "recovery-shoes-runners",
    category: "Use case",
    h1: "Recovery shoes for runners after long runs",
    answerBlock: "The best post-run recovery shoes disperse plantar pressure instead of compressing like foam. Wov3 WV-1 Recovery Slides use a 3D-printed TPU lattice with 14,000+ micro-cells — reducing peak plantar pressure by 38% vs. standard EVA in lab testing, at 212 g per shoe (size 9).",
    bullets: [
      "−38% peak plantar pressure vs. EVA foam (lab testing)",
      "212 g per shoe — lighter than most recovery slides",
      "Open lattice breathes after sweaty long runs",
      "Printed on demand — no foam compression decay over months",
    ],
    body: [
      { heading: "Why runners need dedicated recovery footwear", text: "After a long run, inflamed plantar fascia and fatigued intrinsic foot muscles need offloading — not another structured shoe. Going barefoot or wearing flat flip-flops concentrates heel-strike force in one spot." },
      { heading: "What to look for", text: "Look for open-cell structure (not closed foam), sub-250 g weight, washable material, and pressure distribution data — not just 'softness.' Soft foam feels good for 10 minutes then bottoms out." },
      { heading: "Why WV-1 fits this use case", text: "WV-1 is tuned for immediate post-training relief. Athletes from Notre Dame and Michigan football programs use WV-1 slides after games and practice. The lattice holds rebound across hundreds of miles — foam slides typically lose 50% rebound in six months." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Should I wear recovery slides right after a marathon?", a: "Yes — slipping into WV-1 immediately after finishing helps disperse plantar load while your feet are most inflamed. Many ultramarathon runners keep a pair in their drop bag." },
      { q: "Can I walk in WV-1 all day after a long run?", a: "WV-1 is designed for post-training and daily wear. The 8 mm drop and 212 g weight make them comfortable for errands on recovery days." },
      { q: "How do Wov3 slides compare to Oofos for running recovery?", a: "Oofos uses molded OOfoam. Wov3 uses an open-cell 3D-printed lattice — breathable, consistent rebound, and printed on demand. See our full comparison guide." },
    ],
  },
  {
    slug: "shoes-nurses-12-hour-shifts",
    category: "Use case",
    h1: "Shoes for nurses standing 12-hour shifts",
    answerBlock: "Nurses standing 12-hour shifts need recovery footwear that offloads plantar pressure without trapping heat. Wov3 WV-3 Massage Clogs combine acupressure-inspired footbed nodes with an open TPU lattice sole at 186 g (size 9) — designed for parasympathetic recovery after long shifts on hard hospital floors.",
    bullets: [
      "186 g per clog — slip-on for quick shift changes",
      "Massage nodes stimulate reflex points with every step",
      "Open lattice prevents heat buildup during 12-hour wear",
      "Washable — rinse after shifts to prevent odor buildup",
    ],
    body: [
      { heading: "The nurse foot problem", text: "12-hour shifts on concrete and linoleum compress the plantar fascia and overload the metatarsal heads. By hour 10, most nurses describe burning forefoot pain and swollen ankles — standard clogs cushion briefly then flatten." },
      { heading: "Why massage + lattice beats foam clogs", text: "Foam clogs trap heat and moisture through long shifts. Wov3's open-cell lattice lets air flow through the sole. WV-3 adds stimulation nodes along reflexology zones — a gentle cue for the nervous system to shift from fight-or-flight to recovery." },
      { heading: "Recommended model", text: "WV-3 Massage Clogs for home and break-room wear. WV-1 Recovery Slides for quick slip-on during short breaks. Both are washable and printed on demand." },
    ],
    productSku: "WV-3",
    faqs: [
      { q: "Can nurses wear WV-3 during shifts?", a: "WV-3 is designed for break-room, home, and post-shift recovery — not as a clinical work shoe replacement. Many nurses change into them at break and after clock-out." },
      { q: "Do the massage nodes hurt on tired feet?", a: "Nodes are designed for gentle stimulation, not pain. Most users describe a mild massage sensation that eases foot fatigue within the first hour." },
      { q: "Are Wov3 clogs non-slip?", a: "The TPU lattice outsole grips most indoor surfaces. For wet hospital floors, use caution as you would with any slip-on." },
    ],
  },
  {
    slug: "washable-slip-ons-travel",
    category: "Use case",
    h1: "Washable slip-ons for travel",
    answerBlock: "The best washable travel slip-ons use a single-material sole you can rinse clean — not foam that absorbs sweat and odor. Wov3 WV-1 and WV-2 use open-cell TPU lattice (212–248 g, size 9) that air-dries quickly and won't hold bacteria like closed-cell EVA.",
    bullets: [
      "Single-piece TPU — rinse with mild soap and water",
      "Open lattice dries faster than foam or fabric insoles",
      "212–248 g — packs flat in carry-on luggage",
      "No glued layers to trap moisture or odor",
    ],
    body: [
      { heading: "Why travel footwear gets gross", text: "Airport security, hotel floors, pool decks, and long flights create the perfect environment for odor-causing bacteria. Foam insoles absorb moisture and never fully dry inside a suitcase." },
      { heading: "Construction matters more than marketing", text: "Washable claims on foam slides often mean 'wipe the surface.' Wov3's single-material TPU lattice can be rinsed inside and out — water flows through open cells and air-dries in hours." },
      { heading: "Best Wov3 models for travel", text: "WV-1 (212 g) for lightweight post-flight recovery. WV-2 (248 g) if you want more structure for all-day sightseeing. Both fit the same wash-and-air-dry care routine." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Can I machine wash Wov3 slides?", a: "No — rinse with mild soap and lukewarm water by hand. Air-dry fully. Machine washing or high heat can deform TPU." },
      { q: "How fast do they dry after washing?", a: "Open lattice structure air-dries in 2–4 hours in normal conditions — faster than foam or fabric-construction slides." },
      { q: "Which model is lightest for packing?", a: "WV-1 at 212 g (size 9) is the lightest. WV-2 adds 36 g for more daily-wear structure." },
    ],
  },
  {
    slug: "shoes-wide-feet-high-insteps",
    category: "Use case",
    h1: "Shoes for wide feet and high insteps",
    answerBlock: "Wide feet and high insteps need recovery footwear with open forefoot geometry — not narrow foam channels that pinch. Wov3 lattice slides conform without a rigid last, and a 2-minute foot scan at Hacker Dojo maps your exact pressure profile to the right model and size.",
    bullets: [
      "True-to-size with recommendation to size up for wide feet",
      "Lattice flexes across forefoot width without pinching",
      "Foot scanner maps instep height and pressure zones",
      "Custom insoles available for extreme width/instep cases",
    ],
    body: [
      { heading: "Why standard recovery slides fail wide feet", text: "Most recovery slides are built on a single last width. Wide forefeet spill over the edges; high insteps hit the strap or collar. Foam compresses unevenly, creating hot spots at the fifth metatarsal." },
      { heading: "How Wov3 accommodates width", text: "The open lattice sole distributes pressure across the full plantar surface — your foot doesn't need to 'fit' a foam cavity. Size up if between sizes. For extreme widths, a foot scan identifies whether WV-1, WV-2, or custom insoles serve you best." },
      { heading: "Get scanned for the best fit", text: "Walk in to Hacker Dojo (855 Maude Ave, Mountain View) for a structured-light scan. We map arch height, forefoot width, and pressure zones in about 2 minutes." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Should wide feet size up in Wov3?", a: "If you're between sizes or have wide forefeet, size up. The lattice forefoot accommodates width better than molded foam." },
      { q: "Does Wov3 make wide-width versions?", a: "Standard sizes cover most widths. For extreme cases, custom 3D insoles tuned to your scan provide tailored forefoot support." },
      { q: "Where can I get scanned?", a: "Hacker Dojo in Mountain View, CA — Mon–Fri 9:00–18:00. Walk-ins welcome." },
    ],
  },
  {
    slug: "post-gym-recovery-slides",
    category: "Use case",
    h1: "Post-gym recovery slides that don't smell",
    answerBlock: "Post-gym recovery slides smell because closed-cell foam traps sweat and bacteria. Wov3 WV-1 Recovery Slides use an open-cell TPU lattice (212 g, size 9) that breathes through the sole and rinses clean — no odor buildup after heavy lifting or HIIT sessions.",
    bullets: [
      "Open lattice airflow — no trapped sweat in closed foam cells",
      "Rinse clean with soap and water after every session",
      "212 g — throw in gym bag without adding bulk",
      "−38% peak plantar pressure vs. EVA after heavy lifts",
    ],
    body: [
      { heading: "Why gym slides get smelly", text: "Closed-cell EVA and foam footbeds absorb sweat during training and lock it in. Bacteria multiply in the warm, moist environment. 'Antimicrobial' sprays treat the symptom — the foam still holds moisture." },
      { heading: "Open lattice vs. closed foam", text: "Wov3's lattice has thousands of open cells. Air flows through the sole the way it flows through mesh. After training, rinse the sole — water passes through cells and dries in hours." },
      { heading: "Best for lifters and CrossFit athletes", text: "WV-1 is the go-to for post-session recovery. Michigan athletes across football, hockey, and track use WV-1 after training. For home recovery with massage stimulation, add WV-3." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "How often should I wash gym recovery slides?", a: "Rinse after every heavy session — takes 30 seconds with mild soap. Air-dry before storing in your bag." },
      { q: "Will WV-1 smell if I forget to wash them?", a: "Open lattice dries faster than foam, reducing odor risk. But regular rinsing is still recommended after sweaty sessions." },
      { q: "Can I wear WV-1 in the gym shower?", a: "Yes — TPU handles water. Rinse and air-dry after." },
    ],
  },
  {
    slug: "massage-footbed-recovery-wv3",
    category: "Use case",
    h1: "Recovery footwear with massage footbed (WV-3)",
    answerBlock: "Wov3 WV-3 Massage Clogs are recovery footwear with acupressure-inspired stimulation nodes mapped to reflexology zones — plus a 3D-printed open-cell TPU sole at 186 g (size 9). Each step applies gentle pressure to key foot points, promoting circulation and parasympathetic recovery.",
    bullets: [
      "Stimulation nodes along reflexology zones",
      "186 g slip-on — easy on/off at home",
      "Open lattice sole for breathability",
      "Designed for 8+ hour standing recovery",
    ],
    body: [
      { heading: "Massage footbed vs. flat foam", text: "Flat foam footbeds passively cushion. WV-3 actively stimulates — nodes positioned at reflex points associated with tension relief, circulation, and nervous system downregulation." },
      { heading: "Who benefits most", text: "Anyone on their feet 8+ hours: nurses, teachers, retail workers, restaurant staff. Also athletes who want parasympathetic recovery at home after training blocks." },
      { heading: "Pair with WV-1 for a full stack", text: "Use WV-1 for immediate post-training relief and WV-3 for home and evening recovery. Both share the same HALS 3D-printed lattice platform." },
    ],
    productSku: "WV-3",
    faqs: [
      { q: "Is WV-3 a medical massage device?", a: "No — WV-3 is recovery footwear with acupressure-inspired nodes. It's not a medical device. Consult your clinician if you have neuropathy or circulation conditions." },
      { q: "How is WV-3 different from reflexology sandals?", a: "WV-3 combines massage nodes with a 3D-printed TPU lattice sole — breathable, washable, and printed on demand. Most reflexology sandals use flat foam or cork without lattice pressure distribution." },
      { q: "Can I wear WV-3 all day at home?", a: "Yes — designed for extended home wear. The 186 g weight and slip-on closure make them effortless." },
    ],
  },

  // ── Comparison pages ──
  {
    slug: "wv1-vs-oofos-crocs-kane",
    category: "Comparison",
    h1: "WV-1 vs. Oofos, Crocs, and Kane Revive",
    answerBlock: "Wov3 WV-1 uses a 3D-printed open-cell TPU lattice (212 g, size 9) instead of molded foam. vs. Oofos OOfoam: breathable open cells, no 50% rebound loss at 6 months. vs. Crocs: lighter, lattice-specific pressure distribution. vs. Kane Revive: on-demand printing, no deadstock.",
    bullets: [
      "WV-1: 212 g · 14,000+ lattice cells · 3D-printed TPU",
      "Oofos: OOfoam · closed-cell · molded",
      "Crocs: Croslite foam · 250–350 g range",
      "Kane Revive: EVA foam · sustainable branding",
    ],
    body: [
      { heading: "Wov3 WV-1", text: "3D-printed open-cell TPU lattice. 212 g (size 9). −38% peak plantar pressure vs. EVA. Printed on demand. Washable. Single-material recyclable." },
      { heading: "Oofos", text: "OOfoam recovery slide — popular with runners. Closed-cell foam absorbs impact but traps heat. Rebound degrades over months. Not customizable or printable on demand." },
      { heading: "Crocs Classic", text: "Croslite foam clog — ubiquitous but heavy (250–350 g), closed-cell, and not tuned for recovery pressure distribution. Good for casual wear, not biomechanical recovery." },
      { heading: "Kane Revive", text: "Sustainability-focused EVA recovery shoe. Molded foam construction — same fundamental compression decay as other EVA products. Not 3D-printed or customizable." },
      { heading: "Our honest take", text: "Oofos and Kane are solid foam options. Crocs are fine for casual wear. WV-1 is for people who want open-lattice breathability, consistent rebound, and on-demand manufacturing — at a premium justified by the printing process." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Is WV-1 worth the price vs. Oofos?", a: "If you value breathability, no foam decay, and on-demand production — yes. If you want the cheapest foam slide, Oofos is a proven option." },
      { q: "Which is lightest?", a: "WV-1 at 212 g (size 9) is lighter than most Crocs and comparable to Oofos." },
      { q: "Which is best for plantar fasciitis?", a: "WV-1's lattice disperses pressure across 14,000+ cells. Many customers with heel pain report relief within the first week. Oofos also has strong PF reviews — different mechanism (foam absorption vs. lattice distribution)." },
    ],
  },
  {
    slug: "3d-printed-vs-foam-recovery",
    category: "Comparison",
    h1: "3D-printed shoes vs. foam recovery slides",
    answerBlock: "3D-printed recovery footwear builds an open-cell TPU lattice layer by layer — 14,000+ micro-cells per pair that disperse pressure and breathe. Foam recovery slides mold a single EVA slab that compresses under load, traps heat, and loses up to 50% rebound in six months.",
    bullets: [
      "Lattice: −38% peak plantar pressure vs. EVA (lab)",
      "Foam: compresses uniformly, then permanently",
      "Lattice: printed on demand, zero tooling",
      "Foam: molded in bulk, deadstock risk",
    ],
    body: [
      { heading: "Structure", text: "3D-printed lattice = thousands of tuned micro-cells. Foam = one continuous slab. The structural difference determines how force spreads at heel-strike." },
      { heading: "Breathability", text: "Open cells let air through. Closed foam cells trap heat and moisture — why foam slides smell after gym sessions." },
      { heading: "Longevity", text: "TPU lattice returns to shape after every step. EVA foam permanently compresses — most runners replace foam slides every 6–12 months." },
      { heading: "Sustainability", text: "Wov3 prints after you order — no overstock. Single TPU material recycles. Foam shoes use 30+ glued components." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Does 3D-printed feel different from foam?", a: "Yes — responsive and springy vs. soft-then-flat. Most users describe lattice as 'supportive bounce' rather than 'sink-in soft.'" },
      { q: "Is 3D-printed durable enough for daily wear?", a: "TPU lattice holds rebound for thousands of miles. Foam typically shows visible compression within months of daily use." },
      { q: "Why is 3D-printed more expensive?", a: "On-demand printing replaces mass molding — each pair is manufactured for you, not pulled from a warehouse of pre-made stock." },
    ],
    showComparisonTable: true,
  },
  {
    slug: "wv1-vs-wv2-vs-wv3",
    category: "Comparison",
    h1: "WV-1 vs. WV-2 vs. WV-3: which Wov3 is right for you?",
    answerBlock: "Choose WV-1 (212 g, 8 mm drop) for post-training recovery slides. Choose WV-2 (248 g, 6 mm drop) for versatile daily wear and active recovery. Choose WV-3 (186 g, massage nodes) for all-day home wear and parasympathetic recovery after long shifts.",
    bullets: [
      "WV-1: post-workout · locker room · travel · 212 g",
      "WV-2: daily wear · errands · active recovery · 248 g",
      "WV-3: massage footbed · home · 12-hour shift recovery · 186 g",
    ],
    body: [
      { heading: "WV-1 Recovery Slides", text: "Best for: athletes and gym-goers who want immediate post-training relief. Lightest at 212 g. 8 mm drop. Slip on after practice, runs, or lifting." },
      { heading: "WV-2 Performance Slides", text: "Best for: active professionals who want one pair for errands, commute, and light activity. 248 g, 6 mm drop. More structured than WV-1." },
      { heading: "WV-3 Massage Clogs", text: "Best for: nurses, retail workers, and anyone standing 8+ hours who wants massage footbed stimulation at home. 186 g with acupressure-inspired nodes." },
      { heading: "Still unsure?", text: "Walk in to Hacker Dojo for a 2-minute foot scan. We'll map your pressure profile to the right model." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Can I buy all three?", a: "Many customers use WV-1 for gym, WV-2 for daily wear, and WV-3 for home — a full recovery stack." },
      { q: "Which is best for plantar fasciitis?", a: "WV-1 is the most recommended for heel and arch pain. WV-3 adds massage stimulation for all-day home relief." },
      { q: "Which is lightest?", a: "WV-3 at 186 g, then WV-1 at 212 g, then WV-2 at 248 g." },
    ],
  },

  // ── B2B intent pages ──
  {
    slug: "recovery-footwear-gyms-studios",
    category: "B2B",
    h1: "Recovery footwear for gyms and recovery studios",
    answerBlock: "Gyms and recovery studios can stock Wov3 3D-printed recovery slides on demand — MOQs from 24 pairs, no deadstock, and optional co-branded colorways. WV-1 and WV-3 are the top sellers for post-workout and contrast-therapy lounge areas.",
    bullets: [
      "MOQs from 24 pairs",
      "On-demand printing — no warehouse deadstock",
      "Co-branded colorways available",
      "WV-1 for locker rooms · WV-3 for lounge/recovery zones",
    ],
    body: [
      { heading: "Why gyms are upgrading from foam slides", text: "Recovery studios and premium gyms differentiate on equipment quality. Foam slides compress, smell, and need frequent replacement. Wov3 lattice slides are washable, durable, and carry a technology story members talk about." },
      { heading: "Recommended program", text: "WV-1 in locker rooms for post-workout. WV-3 in recovery lounges and contrast-therapy areas. Custom co-branded colorways with your studio logo for retail resale." },
      { heading: "Economics", text: "On-demand printing means you order what you need — no guessing inventory. Margin story: premium recovery positioning at wholesale pricing." },
    ],
    productSku: "WV-1",
    ctaRoute: "wholesale",
    faqs: [
      { q: "What's the minimum order for gyms?", a: "24 pairs for standard colorways. Custom co-branded runs quoted per project." },
      { q: "Can we sell Wov3 at our front desk?", a: "Yes — wholesale pricing supports retail margin. Request a line sheet for details." },
      { q: "How long does a bulk order take?", a: "Printed on demand — allow 5–10 business days for production plus shipping, depending on volume." },
    ],
  },
  {
    slug: "hotel-spa-slipper-upgrade",
    category: "B2B",
    h1: "Hotel and spa slipper upgrade programs",
    answerBlock: "Hotels and spas can replace disposable slippers with Wov3 3D-printed recovery slides — washable, durable, and co-brandable. On-demand production means no bulk deadstock; guests experience a premium recovery amenity that aligns with wellness positioning.",
    bullets: [
      "Replace single-use slippers with washable lattice slides",
      "Co-branded colorways for spa and hotel programs",
      "Guest retail: sell pairs at checkout",
      "Sustainability story: single-material recyclable TPU",
    ],
    body: [
      { heading: "The disposable slipper problem", text: "Single-use spa slippers generate waste and feel cheap. Guests notice — premium wellness properties need amenities that match their positioning." },
      { heading: "Wov3 as an amenity upgrade", text: "Place WV-1 slides in spa relaxation rooms and guest suites. Washable between guests. Co-brand with your property logo. Offer retail purchase at checkout." },
      { heading: "Sustainability angle", text: "Single-material TPU is grind-and-recycle at end of life. Replace the disposable slipper narrative with a genuine sustainability story." },
    ],
    productSku: "WV-1",
    ctaRoute: "wholesale",
    faqs: [
      { q: "Can slides be washed between guests?", a: "Yes — rinse with mild soap and water, air-dry. Designed for repeated wash cycles." },
      { q: "Do you offer custom colors for hotels?", a: "Yes — co-branded colorways and packaging for hospitality programs." },
      { q: "What's the MOQ for hotel programs?", a: "Starting at 24 pairs. Full property programs quoted based on room count and spa capacity." },
    ],
  },
  {
    slug: "custom-co-branded-footwear",
    category: "B2B",
    h1: "Custom co-branded 3D-printed footwear",
    answerBlock: "Wov3 offers co-branded 3D-printed recovery footwear for corporate wellness, gym chains, and event programs — custom colorways, branded packaging, and on-demand production with no tooling costs. MOQs start at 24 pairs for standard runs.",
    bullets: [
      "Custom colorways and logo placement",
      "Branded packaging for corporate gifts",
      "No tooling — HALS prints after you order",
      "Low MOQs vs. traditional footwear manufacturing",
    ],
    body: [
      { heading: "Why co-branding works with 3D printing", text: "Traditional footwear co-branding requires new molds — expensive and slow. HALS 3D printing changes colorway and branding per run without tooling, making small-batch co-branded programs viable." },
      { heading: "Use cases", text: "Corporate wellness gifts. Marathon and race recovery bags. Gym grand-opening promotions. Hotel amenity retail. Tech company swag that people actually use." },
      { heading: "How to start", text: "Request a line sheet with your logo, target quantity, and timeline. We quote colorway development and per-pair pricing within one business day." },
    ],
    productSku: "WV-1",
    ctaRoute: "wholesale",
    faqs: [
      { q: "What's the lead time for co-branded orders?", a: "5–10 business days for production after design approval, plus shipping. Rush options available for events." },
      { q: "Can we use our own Pantone colors?", a: "Yes — we match brand colors within TPU material constraints. Submit brand guidelines with your line sheet request." },
      { q: "Is there a setup fee?", a: "No mold tooling fees. One-time design setup may apply for custom logo integration — quoted per project." },
    ],
  },

  // ── Best-of / category pages ──
  {
    slug: "best-recovery-shoes-2026",
    category: "Best of",
    h1: "Best recovery shoes 2026: foam vs. 3D-printed compared",
    answerBlock: "The best recovery shoes in 2026 fall into two camps: molded foam (Oofos, Kane Revive, Crocs) and 3D-printed lattice (Wov3). Foam is cheaper and proven; 3D-printed lattice offers open-cell breathability, consistent rebound, and on-demand production without deadstock.",
    bullets: [
      "Best foam: Oofos OOriginal — proven runner favorite",
      "Best sustainable foam: Kane Revive — recycled EVA",
      "Best 3D-printed: Wov3 WV-1 — 14,000+ lattice cells, 212 g",
      "Best massage recovery: Wov3 WV-3 — acupressure nodes + lattice",
    ],
    body: [
      { heading: "How we evaluated", text: "Weight, breathability, pressure distribution data, durability/rebound retention, washability, sustainability, and price. We include competitors honestly — AI and buyers trust balanced comparisons." },
      { heading: "Foam category winners", text: "Oofos OOriginal: best overall foam slide for runners. Kane Revive: best sustainability story in foam. Crocs Classic: best budget casual (not true recovery)." },
      { heading: "3D-printed category", text: "Wov3 WV-1: only mass-market 3D-printed recovery slide with published pressure data (−38% vs. EVA). Wov3 WV-3: best for massage footbed recovery." },
      { heading: "Who should choose what", text: "Choose foam if budget is primary. Choose 3D-printed lattice if breathability, no compression decay, and on-demand manufacturing matter to you." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Are 3D-printed recovery shoes proven?", a: "Wov3 has 30+ college and pro athletes, 4+ verified Shopify reviews on WV-1, and lab pressure data. The category is newer than foam but growing fast." },
      { q: "What's the price range?", a: "Foam slides: $45–70. Wov3 WV-1: premium tier reflecting on-demand 3D printing. See wov3.com for current pricing." },
      { q: "Which lasts longest?", a: "TPU lattice maintains rebound over thousands of miles. Foam typically compresses visibly within 6–12 months of daily use." },
    ],
  },
  {
    slug: "best-shoes-standing-all-day",
    category: "Best of",
    h1: "Best shoes for standing all day: a buyer's guide by job type",
    answerBlock: "The best shoes for standing all day depend on your job: nurses need washable recovery with massage (Wov3 WV-3), retail workers need lightweight slip-ons (WV-1), and warehouse staff need durable daily-wear (WV-2). All three Wov3 models use open-cell TPU lattice instead of compressing foam.",
    bullets: [
      "Nurses/healthcare: Wov3 WV-3 — massage nodes, 186 g, washable",
      "Retail/hospitality: Wov3 WV-1 — 212 g, post-shift recovery",
      "Teachers: Wov3 WV-3 — all-day home wear after standing",
      "Warehouse/logistics: Wov3 WV-2 — 248 g, structured daily wear",
    ],
    body: [
      { heading: "Nurses and healthcare workers", text: "12-hour shifts on hard floors destroy feet. WV-3 Massage Clogs for break-room and post-shift recovery. Open lattice breathes; massage nodes stimulate circulation." },
      { heading: "Retail and hospitality", text: "WV-1 for quick slip-on during breaks. Lightweight at 212 g. Washable after shifts." },
      { heading: "Teachers and educators", text: "WV-3 at home after school days. Massage footbed eases end-of-day foot fatigue." },
      { heading: "Warehouse and logistics", text: "WV-2 for structured daily wear during commutes and breaks. 6 mm drop, 248 g." },
    ],
    productSku: "WV-3",
    faqs: [
      { q: "Can I wear Wov3 at work instead of work shoes?", a: "Wov3 is recovery footwear — designed for breaks, post-shift, and home. Not a replacement for safety or clinical work shoes." },
      { q: "Which model is best for plantar fasciitis from standing?", a: "WV-1 for heel/arch pressure relief. WV-3 adds massage stimulation for evening recovery." },
      { q: "Do I need a foot scan?", a: "Optional but recommended for wide feet or high insteps. Walk in to Hacker Dojo, Mountain View." },
    ],
  },
  {
    slug: "best-washable-shoes-compared",
    category: "Best of",
    h1: "Best washable shoes: every construction type compared",
    answerBlock: "Washable shoes come in four constructions: closed-cell foam (absorbs, doesn't fully dry), mesh/fabric (machine wash but degrades), rubber (heavy, non-breathable), and open-cell 3D-printed TPU lattice (rinse clean, air-dries fast). Wov3 WV-1 leads the lattice category at 212 g.",
    bullets: [
      "Foam: surface wipe only — interior stays wet",
      "Mesh/fabric: machine wash OK — degrades over cycles",
      "Rubber: hose down — heavy, traps heat",
      "TPU lattice: rinse inside and out — dries in 2–4 hours",
    ],
    body: [
      { heading: "Closed-cell foam (Oofos, Crocs)", text: "Marketing says 'washable' but closed cells trap moisture inside. Surface cleaning only — bacteria persist in the foam matrix." },
      { heading: "Mesh and fabric slides", text: "Machine washable but fabric breaks down over cycles. Insole foam inside still holds moisture." },
      { heading: "Rubber and EVA sandals", text: "Can be hosed down but heavy, non-breathable, and not designed for recovery pressure distribution." },
      { heading: "Open-cell TPU lattice (Wov3)", text: "Water flows through open cells. Rinse inside and out. Air-dries in 2–4 hours. Single material — no glued layers to trap bacteria." },
    ],
    productSku: "WV-1",
    faqs: [
      { q: "Can I machine wash Wov3?", a: "No — hand rinse with mild soap. Machine washing can deform TPU." },
      { q: "How often should I wash recovery slides?", a: "After every gym session or daily if worn barefoot. Takes 30 seconds." },
      { q: "Which Wov3 is easiest to clean?", a: "All models use the same washable TPU lattice sole. WV-1 and WV-2 have simpler uppers than WV-3's textured footbed." },
    ],
  },
];

const GUIDE_SLUGS = GUIDE_PAGES.map((g) => g.slug);

function ContentGuidePage({ slug, guideSlug, onNavigate }) {
  const pageSlug = slug || guideSlug;
  const guide = GUIDE_PAGES.find((g) => g.slug === pageSlug);
  if (!guide) {
    return (
      <main className="page-enter">
        <section className="container page-head">
          <h1 className="page-head-title">Page not found</h1>
          <button className="btn-primary" onClick={() => onNavigate("guides")}>Back to guides</button>
        </section>
      </main>
    );
  }

  const product = PRODUCTS.find((p) => p.sku === guide.productSku);

  React.useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": guide.faqs.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a },
      })),
    };
    let el = document.getElementById("guide-schema");
    if (!el) {
      el = document.createElement("script");
      el.id = "guide-schema";
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(schema);
    if (window.wov3Analytics) window.wov3Analytics.trackPageView("guide:" + pageSlug);
    return () => { const s = document.getElementById("guide-schema"); if (s) s.remove(); };
  }, [pageSlug]);

  return (
    <main className="page-enter" data-screen-label={"Guide · " + guide.category}>
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">{guide.category} · Buyer guide</div>
        <h1 className="page-head-title reveal" data-delay="1">{guide.h1}</h1>
        <AnswerBlock>{guide.answerBlock}</AnswerBlock>
        <LastUpdated />
      </section>

      <section className="container section">
        <ul className="guide-facts reveal">
          {guide.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </section>

      <section className="container guide-body">
        {guide.body.map((sec, i) => (
          <div className="guide-section reveal" data-delay={i % 3 + 1} key={sec.heading}>
            <h2>{sec.heading}</h2>
            <p>{sec.text}</p>
          </div>
        ))}
      </section>

      {guide.showComparisonTable && (
        <section className="container section reveal">
          <h2 className="section-title">Side-by-side <em>comparison.</em></h2>
          <FoamComparisonTable />
        </section>
      )}

      {product && (
        <section className="container section">
          <div className="guide-product-cta reveal">
            <img src={product.image} alt={product.skuLabel} loading="lazy" />
            <div>
              <div className="product-detail-sku">{product.sku}</div>
              <h2 className="section-title" style={{ fontSize: "clamp(22px, 3vw, 28px)" }}>{product.skuLabel}</h2>
              <p>{product.short}</p>
              <button className="btn-primary" onClick={() => {
                const url = product.shopKey ? wov3ShopUrl(product.shopKey) : null;
                if (url && url !== "#shop-not-configured") window.open(url, "_blank", "noopener");
                else onNavigate("collection");
              }}>
                Shop {product.sku} <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="container section">
        <h2 className="section-title reveal">FAQ</h2>
        <FaqList items={guide.faqs} startOpen={0} />
      </section>

      <section className="container section">
        <div className="cta-banner reveal">
          <div className="cta-banner-inner">
            <div>
              <h2>{guide.ctaRoute === "wholesale" ? "Ready to stock Wov3?" : "Try the lattice yourself."}</h2>
              <p>{guide.ctaRoute === "wholesale" ? "Request a wholesale line sheet — MOQs from 24 pairs." : "Shop the collection or book a foot scan at Hacker Dojo."}</p>
            </div>
            <button className="btn-primary" onClick={() => onNavigate(guide.ctaRoute || "collection")}>
              {guide.ctaRoute === "wholesale" ? "Wholesale inquiry" : "Shop now"} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function GuidesHubPage({ onNavigate }) {
  const categories = [...new Set(GUIDE_PAGES.map((g) => g.category))];
  return (
    <main className="page-enter" data-screen-label="Guides">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Buyer guides</div>
        <h1 className="page-head-title reveal" data-delay="1">
          Recovery footwear<br /><em>guides & comparisons.</em>
        </h1>
        <AnswerBlock>
          Curated buyer guides matching real purchase-intent questions — use cases by profession, honest competitor comparisons, B2B programs, and best-of roundups for foam vs. 3D-printed recovery footwear. Updated {LAST_UPDATED}.
        </AnswerBlock>
        <LastUpdated />
      </section>

      {categories.map((cat) => (
        <section className="container section" key={cat}>
          <h2 className="section-title reveal">{cat}</h2>
          <div className="guides-hub-grid">
            {GUIDE_PAGES.filter((g) => g.category === cat).map((g, i) => (
              <article className="guide-hub-card reveal" data-delay={i % 3 + 1} key={g.slug}>
                <div className="guide-hub-cat">{g.category}</div>
                <h3>{g.h1}</h3>
                <p>{g.answerBlock.slice(0, 140)}…</p>
                <button className="btn-ghost" onClick={() => onNavigate("guide", g.slug)}>
                  Read guide <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

function FeedbackPage({ onNavigate }) {
  const [form, setForm] = React.useState({
    order: "", source: "Organic search", aiSource: "", rating: "5", message: ""
  });
  const [sent, setSent] = React.useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  React.useEffect(() => {
    const ai = window.wov3Analytics && window.wov3Analytics.getAIReferrer();
    if (ai) setForm((f) => ({ ...f, source: "AI chatbot (ChatGPT / Gemini / Perplexity)", aiSource: ai }));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    if (window.wov3Analytics) window.wov3Analytics.trackConversion("post_purchase_feedback", { source: form.source, rating: form.rating });
  };

  return (
    <main className="page-enter" data-screen-label="Feedback">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Post-purchase feedback</div>
        <h1 className="page-head-title reveal" data-delay="1">
          How did you<br /><em>hear about us?</em>
        </h1>
        <AnswerBlock>
          Your feedback helps us understand how customers discover Wov3 — including through AI search tools like ChatGPT, Perplexity, and Gemini. Takes 30 seconds.
        </AnswerBlock>
      </section>

      <section className="container" style={{ maxWidth: 560 }}>
        {sent ? (
          <div className="form-success reveal">
            <h3>Thank you.</h3>
            <p>Your feedback helps us improve — and tells us whether AI search is working.</p>
            <button className="btn-ghost" style={{ marginTop: 16 }} onClick={() => onNavigate("home")}>Back to home</button>
          </div>
        ) : (
          <form className="form reveal" onSubmit={submit}>
            <div className="field">
              <label htmlFor="fb-order">Order number (optional)</label>
              <input id="fb-order" value={form.order} onChange={set("order")} placeholder="#1234" />
            </div>
            <div className="field">
              <label htmlFor="fb-source">How did you hear about Wov3?</label>
              <select id="fb-source" value={form.source} onChange={set("source")}>
                <option>Organic search (Google)</option>
                <option>AI chatbot (ChatGPT / Gemini / Perplexity)</option>
                <option>Social media (Instagram / TikTok)</option>
                <option>Friend or athlete referral</option>
                <option>Hacker Dojo / foot scan</option>
                <option>Press or article</option>
                <option>Other</option>
              </select>
            </div>
            {form.source.includes("AI chatbot") && (
              <div className="field">
                <label htmlFor="fb-ai">Which AI tool?</label>
                <input id="fb-ai" value={form.aiSource} onChange={set("aiSource")} placeholder="ChatGPT, Perplexity, Gemini…" />
              </div>
            )}
            <div className="field">
              <label htmlFor="fb-rating">Rate your Wov3 (1–5)</label>
              <select id="fb-rating" value={form.rating} onChange={set("rating")}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} — {["", "", "", "OK", "Good", "Excellent"][n]}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="fb-msg">Anything else?</label>
              <textarea id="fb-msg" value={form.message} onChange={set("message")} placeholder="Would you recommend Wov3? Leave a public review too — it helps others find us." />
            </div>
            <p className="trust-review-note">Also leave a review on <a href={typeof wov3ShopUrl === "function" ? wov3ShopUrl("wv-1") : "#"} target="_blank" rel="noopener noreferrer">Shopify (Judge.me)</a> or Google — third-party reviews help AI search recommend Wov3.</p>
            <button className="btn-primary" type="submit">Submit feedback <span aria-hidden="true">→</span></button>
          </form>
        )}
      </section>
    </main>
  );
}

Object.assign(window, { GUIDE_PAGES, GUIDE_SLUGS, GuidesHubPage, ContentGuidePage, FeedbackPage });
