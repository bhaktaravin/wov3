// ═══════════════════════════════════════════════════════════════════
// Wov3 site config — edit these 2 URLs and everything else wires up
// ═══════════════════════════════════════════════════════════════════
window.WOV3_CONFIG = {
  // Marketing site (Netlify) — no trailing slash
  marketingUrl: "https://fascinating-clafoutis-b7be56.netlify.app",

  // Shopify storefront — paste your shop URL (custom domain or .myshopify.com)
  shopifyUrl: "https://PASTE-YOUR-SHOPIFY-URL-HERE.com",

  // GA4 Measurement ID (same property for marketing site + Shopify)
  gaId: "G-YT7Y8VYS9C",

  // Shopify product handles — only change if your product URLs differ
  products: {
    "wv-1": "/products/wv-1",
    "wv2": "/products/wv2",
    "wv-3": "/products/wv-3",
    "custom-insoles": "/products/custom-insoles",
  },

  contactEmail: "Lhu@wov3.com",
};

// ── Helpers (don't edit below unless you know what you're doing) ──
(function () {
  var c = window.WOV3_CONFIG;

  window.WOV3_GA_ID = c.gaId;

  window.wov3ShopUrl = function (pathOrKey) {
    var base = (c.shopifyUrl || "").replace(/\/$/, "");
    if (!base || base.indexOf("PASTE-YOUR") !== -1) return "#shop-not-configured";
    if (pathOrKey.charAt(0) === "/") return base + pathOrKey;
    var path = c.products[pathOrKey];
    return path ? base + path : base;
  };

  window.wov3MarketingUrl = function (path) {
    var base = (c.marketingUrl || "").replace(/\/$/, "");
    return path ? base + (path.charAt(0) === "/" ? path : "/" + path) : base;
  };

  window.wov3LinkerDomains = function () {
    var domains = [];
    try {
      domains.push(new URL(c.marketingUrl).hostname);
    } catch (e) {}
    try {
      var shopHost = new URL(c.shopifyUrl).hostname;
      if (shopHost.indexOf("PASTE-YOUR") === -1) domains.push(shopHost);
    } catch (e) {}
    return domains.filter(Boolean);
  };

  // Patch canonical + Organization schema from config
  document.addEventListener("DOMContentLoaded", function () {
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = wov3MarketingUrl("/");

    var schemaEl = document.getElementById("org-schema");
    if (schemaEl) {
      try {
        var schema = JSON.parse(schemaEl.textContent);
        schema.url = wov3MarketingUrl("/");
        schema.logo = wov3MarketingUrl("/assets/wov3-mark.png");
        schemaEl.textContent = JSON.stringify(schema);
      } catch (e) {}
    }
  });
})();
