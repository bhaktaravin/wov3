// ═══════════════════════════════════════════════════════════════════
// Wov3 unified site config
// ONE DOMAIN: set deployment to "shopify", paste siteUrl + store credentials
// STAGING:    keep deployment "netlify" for Netlify preview URL
// ═══════════════════════════════════════════════════════════════════
window.WOV3_CONFIG = {
  // "shopify" = one domain on your Shopify store | "netlify" = staging on Netlify
  deployment: "netlify",

  // THE one domain when live (e.g. https://wov3.com) — used for canonical, sitemap, GA
  siteUrl: "https://PASTE-YOUR-ONE-DOMAIN-HERE.com",

  // Staging URL (Netlify) — only used when deployment === "netlify"
  marketingUrl: "https://fascinating-clafoutis-b7be56.netlify.app",

  // Shopify store domain (myshopify.com hostname, NOT custom domain)
  shopifyStoreDomain: "PASTE-YOUR-STORE.myshopify.com",

  // Headless Storefront API token (Shopify Admin → Headless → Storefront API)
  storefrontAccessToken: "PASTE-YOUR-STOREFRONT-ACCESS-TOKEN",

  // GA4 — same property for marketing + Shopify Google & YouTube app
  gaId: "G-YT7Y8VYS9C",

  products: {
    "wv-1": "/products/wv-1",
    "wv2": "/products/wv2",
    "wv-3": "/products/wv-3",
    "custom-insoles": "/products/custom-insoles",
  },

  contactEmail: "Lhu@wov3.com",
};

(function () {
  var c = window.WOV3_CONFIG;

  window.WOV3_GA_ID = c.gaId;

  // Primary public URL — one domain when on Shopify
  window.wov3SiteUrl = function (path) {
    var base;
    if (c.deployment === "shopify" && c.siteUrl && c.siteUrl.indexOf("PASTE") === -1) {
      base = c.siteUrl.replace(/\/$/, "");
    } else {
      base = (c.marketingUrl || "").replace(/\/$/, "");
    }
    return path ? base + (path.charAt(0) === "/" ? path : "/" + path) : base;
  };

  window.wov3ShopUrl = function (pathOrKey) {
    var base = wov3SiteUrl("");
    if (!base) return "#shop-not-configured";
    if (pathOrKey.charAt(0) === "/") return base + pathOrKey;
    var path = c.products[pathOrKey];
    return path ? base + path : base + "/collections/all";
  };

  window.wov3MarketingUrl = window.wov3SiteUrl;

  window.wov3LinkerDomains = function () {
    var domains = [];
    try { domains.push(new URL(wov3SiteUrl("/")).hostname); } catch (e) {}
    try {
      var shopHost = (c.shopifyStoreDomain || "").replace(/^https?:\/\//, "").split("/")[0];
      if (shopHost && shopHost.indexOf("PASTE") === -1) domains.push(shopHost);
    } catch (e) {}
    return domains.filter(Boolean);
  };

  document.addEventListener("DOMContentLoaded", function () {
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = wov3SiteUrl("/");
    var schemaEl = document.getElementById("org-schema");
    if (schemaEl) {
      try {
        var schema = JSON.parse(schemaEl.textContent);
        schema.url = wov3SiteUrl("/");
        schema.logo = wov3SiteUrl("/assets/wov3-mark.png");
        schemaEl.textContent = JSON.stringify(schema);
      } catch (e) {}
    }
  });
})();
