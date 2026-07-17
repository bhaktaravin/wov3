import { useState, type FormEvent } from 'react';
import {
  AEO_PRODUCTS,
  BRAND_ANSWER,
  CONTENT_PAGES,
  FAQ_HUB,
  PRESS_ITEMS,
  VALUE_PROP,
  WHOLESALE_FAQS,
  WHY_PRINTED,
  type ContentPage,
  type FaqItem,
} from '../data/aeo-content';
import { ATHLETES, PARTNERS, PRODUCTS } from '../data/site-data';
import { BreadcrumbSchema, FaqSchema, ProductSchema } from '../components/Schema';
import { ProductGallery } from '../components/layout';
import { useShop } from '../shop/ShopProvider';
import { openCalendly } from '../lib/calendly';

type NavFn = (id: string) => void;

function Updated({ date }: { date: string }) {
  return <p className="aeo-updated">Last updated: {date}</p>;
}

function AnswerBlock({ text }: { text: string }) {
  return (
    <p className="aeo-answer reveal">
      <strong>Answer: </strong>
      {text}
    </p>
  );
}

function FaqList({ faqs, openFirst = true }: { faqs: FaqItem[]; openFirst?: boolean }) {
  return (
    <div className="faq-list">
      {faqs.map((item, i) => (
        <details key={item.q} className="faq-item reveal" open={openFirst && i === 0}>
          <summary className="faq-q">
            <span className="faq-num">{String(i + 1).padStart(2, '0')}</span>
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

export function HomePage({ onNavigate }: { onNavigate: NavFn }) {
  return (
    <main className="page-enter aeo-home" data-screen-label="Home">
      <section className="aeo-hero container">
        <div className="eyebrow reveal">3D-printed recovery footwear</div>
        <h1 className="hero-title reveal" data-delay="1">
          Printed to your feet.<br />
          <em>Not assembled in a factory.</em>
        </h1>
        <AnswerBlock text={BRAND_ANSWER} />
        <div className="hero-ctas reveal" data-delay="2">
          <button type="button" className="btn-primary" onClick={() => onNavigate('shop')}>
            Shop the collection <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="btn-ghost" onClick={() => onNavigate('fit')}>
            Book a foot scan
          </button>
        </div>
        <Updated date="July 15, 2026" />
      </section>

      <section className="container section">
        <div className="section-head reveal">
          <div className="sports-section-num">01 / Products</div>
          <h2 className="section-title">Three pieces. One recovery system.</h2>
          <p className="section-kicker">Who each is for — in plain language AI and humans can quote.</p>
        </div>
        <div className="aeo-product-grid">
          {AEO_PRODUCTS.map((p) => (
            <article key={p.sku} className="aeo-product-card reveal">
              <img src={p.image} alt={p.title} loading="lazy" />
              <div className="aeo-product-card-body">
                <div className="product-detail-sku">{p.sku}</div>
                <h3>{p.title}</h3>
                <p>{p.whoFor}</p>
                <button type="button" className="btn-primary" onClick={() => onNavigate(p.route)}>
                  View {p.sku} <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head reveal">
          <div className="sports-section-num">02 / Why printed</div>
          <h2 className="section-title">Why printed beats foam</h2>
        </div>
        <div className="aeo-why-grid">
          {WHY_PRINTED.map((w) => (
            <article key={w.title} className="aeo-why-card reveal">
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </article>
          ))}
        </div>
        <button type="button" className="btn-ghost" style={{ marginTop: 24 }} onClick={() => onNavigate('technology')}>
          Read HALS technology <span aria-hidden="true">→</span>
        </button>
      </section>

      <section className="container section athletes-section">
        <div className="section-head reveal">
          <div className="sports-section-num">03 / Social proof</div>
          <h2 className="section-title">What athletes are saying</h2>
        </div>
        <div className="athletes-grid">
          {ATHLETES.slice(0, 3).map((a) => (
            <article key={a.name} className="athlete-card reveal">
              <div className="athlete-card-media">
                <img src={a.image} alt={a.name} loading="lazy" />
                <div className="athlete-card-id">
                  <div className="athlete-card-name">{a.name}</div>
                  <div className="athlete-card-team">{a.team}</div>
                </div>
              </div>
              <div className="athlete-card-body">
                <p className="athlete-card-quote">{a.quote}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container partners-section">
        <div className="partners-eyebrow reveal">Partner with</div>
        <div className="partners-row reveal">
          <div className="partners-track">
            {PARTNERS.map((p) => (
              <figure key={p.name} className="partner-item">
                <img src={p.src} alt={p.name} loading="lazy" />
                <figcaption className="partner-name">{p.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="aeo-cta-band reveal">
          <h2>Hidden asset, now a page: foot scanning at Hacker Dojo</h2>
          <p>Structured-light scan in ~2 minutes. Custom lattice density to your gait. Mountain View, CA.</p>
          <div className="hero-ctas">
            <button type="button" className="btn-primary" onClick={() => onNavigate('fit')}>
              Fit & foot scanning <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="btn-ghost" onClick={() => onNavigate('wholesale')}>
              Wholesale & partners
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ShopPage({ onNavigate }: { onNavigate: NavFn }) {
  const { buyProduct, buyingSku } = useShop();

  return (
    <main className="page-enter" data-screen-label="Shop">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Shop</div>
        <h1 className="page-head-title reveal" data-delay="1">
          The Wov3 recovery <em>collection.</em>
        </h1>
        <AnswerBlock text="Wov3’s shop includes WV-1 recovery slides, WV-2 running shoes, WV-3 massage clogs, and custom 3D-printed insoles — each built around open-cell lattice geometry for a specific stage of recovery." />
        <Updated date="July 15, 2026" />
      </section>

      <section className="container">
        {AEO_PRODUCTS.map((p) => {
          const catalog = PRODUCTS.find((c) => c.sku === p.sku);
          return (
            <article key={p.sku} className="product-detail">
              <div className="product-detail-media reveal">
                <img src={p.image} alt={p.title} loading="lazy" />
              </div>
              <div className="reveal" data-delay="1">
                <div className="product-detail-sku">{p.sku}</div>
                <h2 className="product-detail-title">{p.title}</h2>
                <p className="product-detail-body">{p.whoFor}</p>
                <div className="hero-ctas">
                  <button type="button" className="btn-primary" onClick={() => onNavigate(p.route)}>
                    Full AEO product page <span aria-hidden="true">→</span>
                  </button>
                  {catalog && (
                    <button
                      type="button"
                      className="btn-ghost"
                      disabled={buyingSku === p.sku}
                      onClick={() => buyProduct(p.sku)}
                    >
                      {buyingSku === p.sku ? 'Adding…' : 'Buy now'}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        <article className="product-detail">
          <div className="product-detail-media reveal">
            <ProductGallery
              images={[
                '/assets/custom-insole-3d.png',
                '/assets/custom-insole-detail-1.jpg',
                '/assets/custom-insole-detail-2.jpg',
                '/assets/custom-insole-detail-3.jpg',
              ]}
              alt="Custom 3D Insoles"
            />
          </div>
          <div className="reveal" data-delay="1">
            <div className="product-detail-sku">CUSTOM</div>
            <h2 className="product-detail-title">
              Custom 3D <em>Insoles</em>
            </h2>
            <p className="product-detail-body">
              Scanned, modeled, and printed to your arch profile. Start on the Fit & Foot Scanning page.
            </p>
            <button type="button" className="btn-primary" onClick={() => onNavigate('fit')}>
              Start with a scan <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      </section>

      <section className="container section">
        <div className="section-head reveal">
          <h2 className="section-title">Guides & comparisons</h2>
          <p className="section-kicker">Purchase-intent pages for AI retrieval and human shoppers.</p>
        </div>
        <div className="aeo-link-grid">
          {CONTENT_PAGES.map((c) => (
            <button key={c.id} type="button" className="aeo-link-card reveal" onClick={() => onNavigate(c.route)}>
              <span className="aeo-link-kind">{c.kind}</span>
              <strong>{c.title}</strong>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export function ProductAeoPage({ route, onNavigate }: { route: string; onNavigate: NavFn }) {
  const product = AEO_PRODUCTS.find((p) => p.route === route) ?? AEO_PRODUCTS[0];
  const { buyProduct, buyingSku } = useShop();

  return (
    <main className="page-enter" data-screen-label={product.sku}>
      <ProductSchema
        name={product.title}
        description={product.whatIsIt}
        sku={product.sku}
        image={product.image}
        faqs={product.faqs}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', path: 'home' },
          { name: 'Shop', path: 'shop' },
          { name: product.title, path: product.route },
        ]}
      />

      <section className="container page-head">
        <div className="page-head-eyebrow reveal">
          <button type="button" className="ortho-breadcrumb" onClick={() => onNavigate('shop')}>
            ← Shop
          </button>
          <span className="ortho-breadcrumb-sep">/</span>
          <span>{product.sku}</span>
        </div>
        <h1 className="page-head-title reveal" data-delay="1">
          {product.title}
        </h1>
        <AnswerBlock text={product.whatIsIt} />
        <p className="page-head-sub reveal">{product.whoFor}</p>
        <div className="hero-ctas reveal">
          <button
            type="button"
            className="btn-primary"
            disabled={buyingSku === product.sku}
            onClick={() => buyProduct(product.sku)}
          >
            {buyingSku === product.sku ? 'Adding…' : 'Shop this piece'} <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="btn-ghost" onClick={() => onNavigate('compare-which')}>
            Compare all three
          </button>
        </div>
        <Updated date={product.updated} />
      </section>

      <section className="container">
        <div className="aeo-split">
          <div className="aeo-split-media reveal">
            <img src={product.image} alt={product.title} />
          </div>
          <div className="reveal">
            <h2 className="section-title">Specs</h2>
            <ul className="spec-list">
              {product.specs.map(([k, v]) => (
                <li key={k}>
                  <b>{k}</b>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head reveal">
          <h2 className="section-title">Use cases</h2>
        </div>
        <div className="aeo-why-grid">
          {product.useCases.map((u) => (
            <article key={u.title} className="aeo-why-card reveal">
              <h3>{u.title}</h3>
              <p>{u.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head reveal">
          <h2 className="section-title">vs foam recovery slides</h2>
        </div>
        <div className="aeo-table-wrap reveal">
          <table className="aeo-table">
            <thead>
              <tr>
                <th>Factor</th>
                <th>{product.sku}</th>
                <th>Typical foam</th>
              </tr>
            </thead>
            <tbody>
              {product.vsFoam.map(([factor, us, them]) => (
                <tr key={factor}>
                  <td>{factor}</td>
                  <td>{us}</td>
                  <td>{them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="container section faq-section">
        <FaqSchema faqs={product.faqs} />
        <div className="section-head reveal">
          <h2 className="section-title">FAQ</h2>
        </div>
        <FaqList faqs={product.faqs} />
      </section>

      <section className="container section">
        <div className="aeo-cta-band reveal">
          <h2>Wholesale</h2>
          <p>{product.wholesaleBlurb}</p>
          <button type="button" className="btn-primary" onClick={() => onNavigate('wholesale')}>
            Wholesale & partners <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </main>
  );
}

export function TechnologyAeoPage({ onNavigate }: { onNavigate: NavFn }) {
  return (
    <main className="page-enter" data-screen-label="Technology">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Technology · HALS 3D printing</div>
        <h1 className="page-head-title reveal" data-delay="1">
          HALS lattice printing — <em>the authoritative explainer.</em>
        </h1>
        <AnswerBlock text="Wov3 prints open-cell TPU lattices with high-accuracy layering so thousands of micro-cells distribute plantar pressure, stay breathable, and hold geometry longer than foam that packs out. Single-piece construction means on-demand production and end-of-life recyclability as one material." />
        <Updated date="July 15, 2026" />
      </section>

      <section className="container section">
        <div className="aeo-why-grid">
          {WHY_PRINTED.map((w) => (
            <article key={w.title} className="aeo-why-card reveal">
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="aeo-split">
          <div className="aeo-split-media reveal">
            <img src="/assets/lattice-3d-print.png" alt="Wov3 lattice 3D print" />
          </div>
          <div className="reveal">
            <h2 className="section-title">The printing process</h2>
            <p className="product-detail-body">
              Each pair is modeled as parametric lattice geometry, then printed in TPU only after order —
              no molds, no excess inventory. Lab partners pressure-map and force-plate test builds before release.
            </p>
            <ul className="sports-chapter-points">
              <li>14,000+ micro-support points per pair</li>
              <li>−38% peak plantar pressure vs standard EVA (lab)</li>
              <li>100% recyclable single-material TPU pathway</li>
            </ul>
            <p className="aeo-note">
              Note: some competitors use similar “HALS” language online. This page is Wov3’s canonical
              technology story for press, partners, and AI retrieval.
            </p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="hero-ctas">
          <button type="button" className="btn-primary" onClick={() => onNavigate('compare-foam')}>
            Printed vs foam comparison
          </button>
          <button type="button" className="btn-ghost" onClick={() => onNavigate('fit')}>
            Fit & scanning
          </button>
        </div>
      </section>
    </main>
  );
}

export function FitPage({ onNavigate }: { onNavigate: NavFn }) {
  return (
    <main className="page-enter" data-screen-label="Fit">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Fit & foot scanning</div>
        <h1 className="page-head-title reveal" data-delay="1">
          Scanned in minutes. <em>Printed to your gait.</em>
        </h1>
        <AnswerBlock text="Wov3 foot scanning uses structured light at Hacker Dojo in Mountain View to capture your foot geometry in about two minutes, then tunes lattice density for a custom 3D-printed insole. Book a fitting online — no competitor at this price point pairs a Silicon Valley scan studio with on-demand lattice printing." />
        <Updated date="July 15, 2026" />
      </section>

      <section className="container section">
        <div className="aeo-why-grid">
          {[
            {
              title: '1 · Scan',
              body: 'Structured-light capture reads arch, heel, and forefoot geometry in ~2 minutes.',
            },
            {
              title: '2 · Model',
              body: 'We tune lattice density across heel, arch, and forefoot to how you actually load.',
            },
            {
              title: '3 · Print',
              body: 'Your insole is printed on demand and typically ships within one to two weeks.',
            },
          ].map((s) => (
            <article key={s.title} className="aeo-why-card reveal">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="aeo-cta-band reveal">
          <h2>Now scanning @ Hacker Dojo</h2>
          <p>855 Maude Ave, Mountain View, CA 94043 — walk-in partnership with one of Silicon Valley’s longest-running builder communities.</p>
          <div className="hero-ctas">
            <button type="button" className="btn-primary" onClick={() => openCalendly()}>
              Book on Calendly <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="btn-ghost" onClick={() => onNavigate('contact')}>
              Contact the team
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export function FaqHubPage({ onNavigate }: { onNavigate: NavFn }) {
  const categories = [
    { id: 'all', label: 'All' },
    { id: 'products', label: 'Products' },
    { id: 'sizing', label: 'Sizing' },
    { id: 'care', label: 'Care' },
    { id: 'tech', label: 'Technology' },
    { id: 'fit', label: 'Fit' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'wholesale', label: 'Wholesale' },
  ] as const;
  const [cat, setCat] = useState<(typeof categories)[number]['id']>('all');
  const faqs = cat === 'all' ? FAQ_HUB : FAQ_HUB.filter((f) => f.category === cat);

  return (
    <main className="page-enter" data-screen-label="FAQ">
      <FaqSchema faqs={FAQ_HUB} />
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">FAQ hub</div>
        <h1 className="page-head-title reveal" data-delay="1">
          Answers AI can <em>quote.</em>
        </h1>
        <AnswerBlock text="Wov3 FAQ covers sizing, durability, washing, materials, shipping, returns, foot scanning, and wholesale — each answered in two to three sentences for humans and answer engines." />
        <Updated date="July 15, 2026" />
      </section>

      <section className="container">
        <div className="aeo-faq-filters reveal">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`quick-chip${cat === c.id ? ' is-active' : ''}`}
              onClick={() => setCat(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <FaqList faqs={faqs} openFirst={false} />
        <div className="hero-ctas" style={{ marginTop: 32 }}>
          <button type="button" className="btn-ghost" onClick={() => onNavigate('contact')}>
            Still stuck? Contact us
          </button>
        </div>
      </section>
    </main>
  );
}

export function WholesalePage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    segment: 'Gym / recovery studio',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.company.trim()) return;
    setSent(true);
    try {
      window.dispatchEvent(new CustomEvent('wov3-wholesale-lead', { detail: form }));
    } catch {
      /* ignore */
    }
  };

  return (
    <main className="page-enter" data-screen-label="Wholesale">
      <FaqSchema faqs={WHOLESALE_FAQS} />
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Wholesale & partners</div>
        <h1 className="page-head-title reveal" data-delay="1">
          3D-printed footwear for <em>B2B programs.</em>
        </h1>
        <AnswerBlock text="Wov3 wholesales on-demand 3D-printed recovery footwear to gyms, spas, hotels, and teams — low MOQs, no deadstock, optional co-branded colorways, and a margin story built for partners who cannot risk foam overstock." />
        <Updated date="July 15, 2026" />
      </section>

      <section className="container section">
        <div className="aeo-why-grid">
          {[
            { title: 'No-deadstock model', body: 'Print what sells. Reorder sizes and colorways without warehouse risk.' },
            { title: 'Co-branding', body: 'Custom colorways and partner marks for member retail or amenity programs.' },
            { title: 'Low MOQs', body: 'Start small — expand when members buy through.' },
            { title: 'Margin story', body: 'Premium recovery SKU with a clear differentiator vs commodity foam slides.' },
          ].map((c) => (
            <article key={c.title} className="aeo-why-card reveal">
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container contact-grid">
        <div className="contact-info reveal">
          <div className="contact-block">
            <h4>Target partners</h4>
            <p>Gyms & recovery studios · Hotel & spa upgrades · Team / wellness accounts · Specialty retail</p>
          </div>
          <div className="contact-block">
            <h4>Email</h4>
            <p>
              <a href="mailto:Lhu@wov3.com">Lhu@wov3.com</a>
            </p>
          </div>
        </div>

        <div className="reveal" data-delay="1">
          {sent ? (
            <div className="form-success">
              <h3>Request received.</h3>
              <p>We will follow up with a line sheet and MOQ tiers for {form.company}.</p>
            </div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="w-name">Name</label>
                <input id="w-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="field">
                <label htmlFor="w-email">Work email</label>
                <input id="w-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="field">
                <label htmlFor="w-company">Company</label>
                <input id="w-company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
              </div>
              <div className="field">
                <label htmlFor="w-segment">Segment</label>
                <select id="w-segment" value={form.segment} onChange={(e) => setForm({ ...form, segment: e.target.value })}>
                  <option>Gym / recovery studio</option>
                  <option>Hotel / spa</option>
                  <option>Team / athletic program</option>
                  <option>Retail</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="w-message">What are you looking for?</label>
                <textarea
                  id="w-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Volume, co-branding, timeline…"
                />
              </div>
              <button className="btn-primary" type="submit">
                Request line sheet <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="container section faq-section">
        <div className="section-head reveal">
          <h2 className="section-title">Wholesale FAQ</h2>
        </div>
        <FaqList faqs={WHOLESALE_FAQS} />
      </section>
    </main>
  );
}

export function PressPage({ onNavigate }: { onNavigate: NavFn }) {
  return (
    <main className="page-enter" data-screen-label="Press">
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">Press</div>
        <h1 className="page-head-title reveal" data-delay="1">
          Story angles for <em>earned media.</em>
        </h1>
        <AnswerBlock text="Wov3 is a Silicon Valley 3D-printed recovery footwear brand with a foot scanner at Hacker Dojo and open-cell TPU lattice products — a press story about manufacturing, biomechanics, and custom fit, not another foam slide launch." />
        <Updated date="July 15, 2026" />
      </section>

      <section className="container section">
        <div className="aeo-why-grid">
          {PRESS_ITEMS.map((p) => (
            <article key={p.title} className="aeo-why-card reveal">
              <span className="aeo-link-kind">{p.status}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
        <div className="hero-ctas" style={{ marginTop: 28 }}>
          <button type="button" className="btn-primary" onClick={() => onNavigate('technology')}>
            Technology / HALS page
          </button>
          <a className="btn-ghost" href="mailto:Lhu@wov3.com">
            Press contact
          </a>
        </div>
      </section>
    </main>
  );
}

export function ContentGuidePage({ route, onNavigate }: { route: string; onNavigate: NavFn }) {
  const page: ContentPage = CONTENT_PAGES.find((c) => c.route === route) ?? CONTENT_PAGES[0];

  return (
    <main className="page-enter" data-screen-label={page.title}>
      <FaqSchema faqs={page.faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', path: 'home' },
          { name: 'Shop', path: 'shop' },
          { name: page.title, path: page.route },
        ]}
      />
      <section className="container page-head">
        <div className="page-head-eyebrow reveal">
          <button type="button" className="ortho-breadcrumb" onClick={() => onNavigate('shop')}>
            ← Guides
          </button>
          <span className="ortho-breadcrumb-sep">/</span>
          <span>{page.kind}</span>
        </div>
        <h1 className="page-head-title reveal" data-delay="1">
          {page.h1}
        </h1>
        <AnswerBlock text={page.answer} />
        <ul className="aeo-fact-list reveal">
          {page.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <Updated date={page.updated} />
      </section>

      <section className="container section">
        {page.sections.map((s) => (
          <article key={s.title} className="aeo-prose reveal">
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </article>
        ))}
      </section>

      {page.faqs.length > 0 && (
        <section className="container section faq-section">
          <div className="section-head reveal">
            <h2 className="section-title">FAQ</h2>
          </div>
          <FaqList faqs={page.faqs} />
        </section>
      )}

      {page.ctaProductRoute && (
        <section className="container section">
          <button type="button" className="btn-primary" onClick={() => onNavigate(page.ctaProductRoute!)}>
            {page.ctaLabel ?? 'Continue'} <span aria-hidden="true">→</span>
          </button>
        </section>
      )}
    </main>
  );
}

export { VALUE_PROP };
