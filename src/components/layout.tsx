// @ts-nocheck
import { useState, useEffect, useRef, useCallback, Fragment } from 'react';
import { NAV_ITEMS } from '../data/site-data';
import { openCalendly } from '../lib/calendly';
import { useAuth } from '../auth/AuthProvider';

// ---------- Hooks ----------
function useScrollReveal() {
  // Strategy: reveals are visible by default. At mount, JS adds `.pre` to
  // anything currently below the fold to hide it. IO removes `.pre` when each
  // element intersects, triggering the transition. If JS fails for any reason,
  // the page is still fully readable.
  useEffect(() => {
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
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <Fragment>
      <header className="nav">
        <div className="container nav-inner">
          <button className="brand" onClick={() => onNavigate("home")} aria-label="Wov3 home">
            <img src="/assets/wov3-logo-mark.png" alt="" className="brand-mark" />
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
          <button
            className="nav-account"
            aria-current={route === 'account' || route === 'login' ? 'page' : undefined}
            onClick={() => onNavigate(user ? 'account' : 'login')}
          >
            {user ? user.name.split(' ')[0] : 'Log in'}
          </button>
          <button className="nav-cta" onClick={() => openCalendly()}>Request a fitting</button>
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
            <img src="/assets/wov3-logo-mark.png" alt="" className="brand-mark" />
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
          <button onClick={() => { onNavigate(user ? 'account' : 'login'); setMenuOpen(false); }}>
            {user ? `${user.name.split(' ')[0]} — Account` : 'Log in'}
          </button>
        </nav>
      </div>
    </Fragment>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <button className="brand" onClick={() => onNavigate("home")}>
              <img src="/assets/wov3-logo-mark.png" alt="" className="brand-mark" />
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
              <li><button className="link" onClick={() => onNavigate("shop")}>Shop</button></li>
              <li><button className="link" onClick={() => onNavigate("technology")}>Technology</button></li>
              <li><button className="link" onClick={() => onNavigate("fit")}>Fit & Scan</button></li>
              <li><button className="link" onClick={() => onNavigate("faq")}>FAQ</button></li>
              <li><button className="link" onClick={() => onNavigate("wholesale")}>Wholesale</button></li>
              <li><button className="link" onClick={() => onNavigate("press")}>Press</button></li>
              <li><button className="link" onClick={() => onNavigate("contact")}>Contact</button></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Programs</h4>
            <ul>
              <li><button className="link" onClick={() => onNavigate("fit")}>Custom Orthotics</button></li>
              <li><button className="link" onClick={() => openCalendly()}>Custom Fitting</button></li>
              <li><button className="link" onClick={() => onNavigate("wholesale")}>B2B Partners</button></li>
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
          <span>📱 Wov3 mobile app — coming soon</span>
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
          <button className="btn-primary" onClick={() => openCalendly()}>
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
  const [idx, setIdx] = useState(0);
  const trackRef = useRef(null);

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
  const onScroll = useCallback(() => {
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
// PromoBanner — value proposition (Phase 0.2 — no placeholder store banner)
// ───────────────────────────────────────────────────────────
function PromoBanner() {
  return (
    <div className="promo-banner promo-banner--value" role="region" aria-label="Wov3 value proposition">
      <div className="promo-banner-inner">
        <span className="promo-banner-text promo-banner-text--center">
          <strong>3D-printed recovery footwear</strong>
          <em className="promo-banner-sub"> — printed to your feet, not assembled in a factory.</em>
        </span>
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
        <img src="/assets/foam-insole.jpg" alt="" loading="lazy" />
      </div>
    );
  }
  if (kind === "lattice") {
    return (
      <div className="lab-viz-insole" aria-hidden="true">
        <img src="/assets/lattice-3d-print.png" alt="" loading="lazy" />
      </div>
    );
  }
  if (kind === "pressure") {
    return (
      <div className="lab-viz-insole" aria-hidden="true">
        <img src="/assets/wov3-insole-biomechanics.png" alt="" loading="lazy" />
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
  const [open, setOpen] = useState(false);
  const [hasSeen, setHasSeen] = useState(true); // Assume "seen" until we know otherwise — hides FAB until first auto-open
  const [idx, setIdx] = useState(0);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const trackRef = useRef(null);

  // First-visit auto-open — fires immediately when someone lands fresh.
  useEffect(() => {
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
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Esc to close
  useEffect(() => {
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
    <Fragment>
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
    </Fragment>
  );
}
export { Nav, Footer, CtaBanner, ProductGallery, PromoBanner, LatticeLab, useScrollReveal };
