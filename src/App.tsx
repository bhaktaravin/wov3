import { useEffect, useState } from 'react';
import { Nav, Footer, PromoBanner, LatticeLab, useScrollReveal } from './components/layout';
import { ShopBanner, ShopToast } from './components/ShopUI';
import { ChatWidget } from './components/ChatWidget';
import { OrganizationSchema } from './components/Schema';
import {
  HomePage,
  ShopPage,
  ProductAeoPage,
  TechnologyAeoPage,
  FitPage,
  FaqHubPage,
  WholesalePage,
  PressPage,
  ContentGuidePage,
} from './pages/AeoPages';
import {
  AboutPage,
  BlogPage,
  ContactPage,
  ConditionsPage,
  TeamMemberPage,
} from './pages/Pages';
import { LoginPage, ProfilePage } from './pages/AccountPages';
import { AEO_PRODUCTS, CONTENT_PAGES } from './data/aeo-content';

const STATIC_ROUTES = [
  'home',
  'shop',
  'technology',
  'fit',
  'faq',
  'wholesale',
  'press',
  'blog',
  'about',
  'contact',
  'conditions',
  'team-barry',
  'team-bruce',
  'team-philip',
  'team-lucy',
  'login',
  'account',
  // legacy alias
  'collection',
] as const;

const PRODUCT_ROUTES = AEO_PRODUCTS.map((p) => p.route);
const CONTENT_ROUTES = CONTENT_PAGES.map((c) => c.route);
const ROUTES = [...STATIC_ROUTES, ...PRODUCT_ROUTES, ...CONTENT_ROUTES] as string[];

type Route = string;

function parseRoute(hash: string): Route {
  const id = (hash || '#home').replace('#', '');
  if (id === 'collection') return 'shop';
  return ROUTES.includes(id) ? id : 'home';
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    document.body.dataset.palette = 'bone';
    document.body.dataset.layout = 'standard';
    document.title = routeTitle(route);
  }, [route]);

  useScrollReveal();

  useEffect(() => {
    const onPop = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const onNavigate = (id: string) => {
    const next = parseRoute(`#${id}`);
    setRoute(next);
    window.history.pushState(null, '', `#${next}`);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? ('instant' as ScrollBehavior) : 'auto' });
  };

  const memberId = route.startsWith('team-') ? route.slice(5) : undefined;

  const renderPage = () => {
    if (route === 'shop') return <ShopPage onNavigate={onNavigate} />;
    if (PRODUCT_ROUTES.includes(route)) return <ProductAeoPage route={route} onNavigate={onNavigate} />;
    if (CONTENT_ROUTES.includes(route)) return <ContentGuidePage route={route} onNavigate={onNavigate} />;
    if (route === 'technology') return <TechnologyAeoPage onNavigate={onNavigate} />;
    if (route === 'fit') return <FitPage onNavigate={onNavigate} />;
    if (route === 'faq') return <FaqHubPage onNavigate={onNavigate} />;
    if (route === 'wholesale') return <WholesalePage />;
    if (route === 'press') return <PressPage onNavigate={onNavigate} />;
    if (route === 'blog') return <BlogPage onNavigate={onNavigate} />;
    if (route === 'about') return <AboutPage onNavigate={onNavigate} />;
    if (route === 'contact') return <ContactPage onNavigate={onNavigate} />;
    if (route === 'conditions') return <ConditionsPage onNavigate={onNavigate} />;
    if (route === 'login') return <LoginPage onNavigate={onNavigate} />;
    if (route === 'account') return <ProfilePage onNavigate={onNavigate} />;
    if (route.startsWith('team-')) {
      return <TeamMemberPage onNavigate={onNavigate} memberId={memberId!} />;
    }
    return <HomePage onNavigate={onNavigate} />;
  };

  return (
    <div className="shell">
      <OrganizationSchema />
      <PromoBanner />
      <ShopBanner />
      <Nav route={route} onNavigate={onNavigate} />
      <div key={route}>{renderPage()}</div>
      <Footer onNavigate={onNavigate} />
      <LatticeLab />
      <ChatWidget />
      <ShopToast />
    </div>
  );
}

function routeTitle(route: string): string {
  const map: Record<string, string> = {
    home: 'Wov3 — 3D-Printed Recovery Footwear',
    shop: 'Shop — Wov3 Recovery Collection',
    technology: 'HALS 3D Printing Technology — Wov3',
    fit: 'Fit & Foot Scanning — Wov3',
    faq: 'FAQ — Wov3',
    wholesale: 'Wholesale & Partners — Wov3',
    press: 'Press — Wov3',
    blog: 'Blog — Wov3',
    about: 'About — Wov3',
    contact: 'Contact — Wov3',
    login: 'Log In — Wov3',
    account: 'Your Account — Wov3',
  };
  if (map[route]) return map[route];
  const product = AEO_PRODUCTS.find((p) => p.route === route);
  if (product) return `${product.title} — Wov3`;
  const guide = CONTENT_PAGES.find((c) => c.route === route);
  if (guide) return `${guide.title} — Wov3`;
  return 'Wov3 — 3D-Printed Recovery Footwear';
}
