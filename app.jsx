// Wov3 — app shell with path-based routing + Netlify SPA support
const { useState, useEffect } = React;

function App() {
  const [routeInfo, setRouteInfo] = useState(() => parsePath(window.location.pathname));
  const route = routeInfo.route;
  const guideSlug = routeInfo.slug;

  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "palette": "bone",
    "layout": "standard",
    "accent": "#4f7ffa",
    "gridGap": "clamp(28px, 4vw, 64px)"
  }/*EDITMODE-END*/;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.body.dataset.palette = t.palette;
    document.body.dataset.layout = t.layout;
    if (t.palette === "onyx") {
      document.documentElement.style.setProperty("--accent", t.accent);
    } else {
      document.documentElement.style.removeProperty("--accent");
    }
  }, [t.palette, t.layout, t.accent]);

  useEffect(() => {
    document.documentElement.style.setProperty("--ortho-grid-gap", t.gridGap);
  }, [t.gridGap]);

  const onNavigate = (id, slug) => {
    const info = id === "guide" ? { route: "guide", slug } : { route: id };
    setRouteInfo(info);
    window.history.pushState(null, "", routeToPath(id, slug));
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    if (window.wov3Analytics) window.wov3Analytics.trackPageView(slug ? `guide:${slug}` : id);
  };

  useEffect(() => {
    const onRoute = () => setRouteInfo(parsePath(window.location.pathname));
    window.addEventListener("popstate", onRoute);
    return () => window.removeEventListener("popstate", onRoute);
  }, []);

  useScrollReveal();
  useEffect(() => {
    const id = requestAnimationFrame(() => {});
    return () => cancelAnimationFrame(id);
  }, [route, guideSlug]);

  useEffect(() => {
    if (window.wov3Analytics) window.wov3Analytics.trackPageView(guideSlug ? `guide:${guideSlug}` : route);
  }, [route, guideSlug]);

  let Page = SportsPage;
  if (route === "collection") Page = CollectionPage;
  else if (route === "technology") Page = TechnologyPage;
  else if (route === "fit-scanning") Page = FitScanningPage;
  else if (route === "faq") Page = FAQPage;
  else if (route === "wholesale") Page = WholesalePage;
  else if (route === "press") Page = PressPage;
  else if (route === "guides") Page = GuidesHubPage;
  else if (route === "guide") Page = ContentGuidePage;
  else if (route === "feedback") Page = FeedbackPage;
  else if (route === "conditions") Page = ConditionsPage;
  else if (route === "blog") Page = BlogPage;
  else if (route === "about") Page = AboutPage;
  else if (route === "contact") Page = ContactPage;
  else if (route.startsWith("team-")) Page = TeamMemberPage;

  return (
    <div className="shell">
      <PromoBanner />
      <Nav route={route} onNavigate={onNavigate} />
      <Page
        onNavigate={onNavigate}
        key={route + (guideSlug || "")}
        guideSlug={guideSlug}
        memberId={route.startsWith("team-") ? route.slice(5) : undefined}
      />
      <Footer onNavigate={onNavigate} />
      <LatticeLab />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Palette">
          <TweakRadio
            label="Theme"
            value={t.palette}
            onChange={(v) => setTweak("palette", v)}
            options={[
              { value: "onyx", label: "Onyx" },
              { value: "bone", label: "Bone" },
              { value: "cobalt", label: "Cobalt" },
              { value: "sand", label: "Sand" },
            ]}
          />
          {t.palette === "onyx" && (
            <TweakColor
              label="Accent"
              value={t.accent}
              onChange={(v) => setTweak("accent", v)}
              options={["#4f7ffa", "#22c55e", "#f59e0b", "#ec4899", "#a855f7"]}
            />
          )}
        </TweakSection>
        <TweakSection label="Layout">
          <TweakRadio
            label="Grid style"
            value={t.layout}
            onChange={(v) => setTweak("layout", v)}
            options={[
              { value: "standard", label: "Standard" },
              { value: "magazine", label: "Magazine" },
              { value: "compact", label: "Compact" },
            ]}
          />
          <TweakRadio
            label="Grid spacing"
            value={t.gridGap}
            onChange={(v) => setTweak("gridGap", v)}
            options={[
              { value: "clamp(28px, 4vw, 64px)", label: "Standard" },
              { value: "clamp(20px, 3vw, 48px)", label: "Compact" },
              { value: "clamp(16px, 2.5vw, 40px)", label: "Tight" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
