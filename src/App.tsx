import { useEffect, useState } from 'react';
import { Nav, Footer, PromoBanner, LatticeLab, useScrollReveal } from './components/layout';
import { ShopBanner, ShopToast } from './components/ShopUI';
import { ChatWidget } from './components/ChatWidget';
import {
  SportsPage,
  CollectionPage,
  TechnologyPage,
  ConditionsPage,
  BlogPage,
  AboutPage,
  ContactPage,
  TeamMemberPage,
} from './pages/Pages';

const ROUTES = [
  'home',
  'collection',
  'technology',
  'conditions',
  'blog',
  'about',
  'contact',
  'team-barry',
  'team-bruce',
  'team-philip',
  'team-lucy',
] as const;

type Route = (typeof ROUTES)[number];

function parseRoute(hash: string): Route {
  const id = (hash || '#home').replace('#', '');
  return ROUTES.includes(id as Route) ? (id as Route) : 'home';
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    document.body.dataset.palette = 'bone';
    document.body.dataset.layout = 'standard';
  }, []);

  useScrollReveal();

  useEffect(() => {
    const onPop = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.reveal').forEach(() => {});
    });
  }, [route]);

  const onNavigate = (id: string) => {
    const next = ROUTES.includes(id as Route) ? (id as Route) : 'home';
    setRoute(next);
    window.history.pushState(null, '', `#${next}`);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? ('instant' as ScrollBehavior) : 'auto' });
  };

  const memberId = route.startsWith('team-') ? route.slice(5) : undefined;

  const renderPage = () => {
    if (route === 'collection') return <CollectionPage onNavigate={onNavigate} />;
    if (route === 'technology') return <TechnologyPage onNavigate={onNavigate} />;
    if (route === 'conditions') return <ConditionsPage onNavigate={onNavigate} />;
    if (route === 'blog') return <BlogPage onNavigate={onNavigate} />;
    if (route === 'about') return <AboutPage onNavigate={onNavigate} />;
    if (route === 'contact') return <ContactPage onNavigate={onNavigate} />;
    if (route.startsWith('team-')) {
      return <TeamMemberPage onNavigate={onNavigate} memberId={memberId!} />;
    }
    return <SportsPage onNavigate={onNavigate} />;
  };

  return (
    <div className="shell">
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
