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

## Analytics (Phase 4)

1. Create a GA4 property at [analytics.google.com](https://analytics.google.com)
2. Set your Measurement ID in `ga-config.js`:
   ```js
   window.WOV3_GA_ID = "G-XXXXXXXXXX";
   ```
3. Deploy — gtag loads automatically when a valid ID is set

`analytics.js` tracks SPA page views (by path), AI referrer user properties (ChatGPT, Perplexity, Gemini, Claude), and conversion events from the feedback form.

## Domain

Point your custom domain in Netlify DNS. Update `sitemap.xml` and `robots.txt` canonical URLs if using a Netlify subdomain during staging.
