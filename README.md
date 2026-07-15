# Wov3 Marketing Site

Static React site for [wov3.com](https://wov3.com) — AEO-optimized recovery footwear brand site with buyer guides, product pages, and B2B wholesale.

## Deploy on Netlify

1. Connect this repo in [Netlify](https://app.netlify.com)
2. Build settings (auto-detected from `netlify.toml`):
   - **Publish directory:** `.` (root)
   - **Build command:** none (static site)
3. Deploy — Netlify serves `index.html` for all routes via SPA redirect

## Local development

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Site structure

| Path | Page |
|------|------|
| `/` | Home |
| `/shop` | Product catalog (AEO templates) |
| `/technology` | HALS 3D printing |
| `/fit-scanning` | Foot scanner @ Hacker Dojo |
| `/faq` | FAQ hub (25 questions) |
| `/wholesale` | B2B line sheet form |
| `/guides` | Buyer guides index |
| `/guides/*` | 15 bottom-of-funnel content pages |
| `/feedback` | Post-purchase survey (AI referrer tracking) |
| `/press` | Press & media |

## Site config (start here)

Edit **`site-config.js`** — paste your Shopify URL:

```js
shopifyUrl: "https://wov3.com",  // your live storefront
```

Marketing URL is already set to your Netlify deploy. See **[SHOPIFY-SETUP.md](./SHOPIFY-SETUP.md)** for the full GA4 linking walkthrough.

## Analytics

GA4 ID `G-YT7Y8VYS9C` is in `site-config.js`. Tracks SPA page views, AI referrers, and Shopify cross-domain sessions when both URLs are configured.

## Domain

Point your custom domain in Netlify DNS. Update `sitemap.xml` and `robots.txt` canonical URLs if using a Netlify subdomain during staging.
