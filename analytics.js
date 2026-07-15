// Phase 4 — referral detection for AI search + analytics hooks
(function () {
  const AI_REFERRERS = [
    { match: /chatgpt\.com/i, label: "ChatGPT" },
    { match: /chat\.openai\.com/i, label: "ChatGPT" },
    { match: /perplexity\.ai/i, label: "Perplexity" },
    { match: /gemini\.google\.com/i, label: "Gemini" },
    { match: /copilot\.microsoft\.com/i, label: "Copilot" },
    { match: /claude\.ai/i, label: "Claude" },
  ];

  function detectAIReferrer() {
    const ref = document.referrer || "";
    for (const r of AI_REFERRERS) {
      if (r.match.test(ref)) return r.label;
    }
    return null;
  }

  const aiSource = detectAIReferrer();
  if (aiSource) {
    try {
      sessionStorage.setItem("wov3-ai-referrer", aiSource);
      sessionStorage.setItem("wov3-ai-referrer-at", new Date().toISOString());
    } catch (e) {}
    try {
      window.dispatchEvent(new CustomEvent("wov3-ai-referral", { detail: { source: aiSource } }));
    } catch (e) {}
  }

  if (aiSource && typeof window.gtag === "function" && window.WOV3_GA_ID) {
    window.gtag("set", "user_properties", { ai_referrer: aiSource });
  }

  window.wov3Analytics = {
    getAIReferrer: () => {
      try { return sessionStorage.getItem("wov3-ai-referrer"); } catch (e) { return null; }
    },
    trackPageView: (route) => {
      const path = window.location.pathname || "/";
      const aiReferrer = window.wov3Analytics.getAIReferrer();
      const payload = { route, path, ts: Date.now(), aiReferrer };
      try { window.dispatchEvent(new CustomEvent("wov3-pageview", { detail: payload })); } catch (e) {}
      if (typeof window.gtag === "function" && window.WOV3_GA_ID) {
        window.gtag("event", "page_view", {
          page_path: path,
          page_location: window.location.href,
          page_title: document.title,
          route_id: route,
          ai_referrer: aiReferrer || "(none)",
        });
      }
    },
    trackConversion: (name, data) => {
      if (typeof window.gtag === "function" && window.WOV3_GA_ID) {
        window.gtag("event", name, {
          ai_referrer: window.wov3Analytics.getAIReferrer() || "(none)",
          ...(data || {}),
        });
      }
    },
  };
})();
