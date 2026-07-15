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

  window.wov3Analytics = {
    getAIReferrer: () => {
      try { return sessionStorage.getItem("wov3-ai-referrer"); } catch (e) { return null; }
    },
    trackPageView: (route) => {
      const payload = { route, ts: Date.now(), aiReferrer: window.wov3Analytics.getAIReferrer() };
      try { window.dispatchEvent(new CustomEvent("wov3-pageview", { detail: payload })); } catch (e) {}
      if (typeof window.gtag === "function") {
        window.gtag("event", "page_view", { page_path: route, ai_referrer: payload.aiReferrer || "(none)" });
      }
    },
    trackConversion: (name, data) => {
      if (typeof window.gtag === "function") {
        window.gtag("event", name, data || {});
      }
    },
  };
})();
