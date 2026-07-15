# One Domain Setup — Wov3 on Shopify

Everything under **one URL** (e.g. `https://wov3.com`): marketing pages, shop, cart, and checkout.

## Why two folders?

| Folder | Purpose |
|--------|---------|
| **Root** (`index.html`, `pages.jsx`, …) | Full React marketing site — great for Netlify **staging** |
| **`shopify-theme/`** | Shopify theme — deploy to your store for **production one-domain** |

You don't run both on the same domain. Pick Shopify for production.

---

## Quick start (≈15 min)

### 1. Install Shopify CLI

```bash
npm install
```

### 2. Copy design assets into the theme

```bash
npm run assets:copy
```

### 3. Log in & push theme

```bash
npx shopify auth login
npm run shopify:push
```

Select your store when prompted. This uploads the Wov3 theme.

### 4. Publish the theme

Shopify Admin → **Online Store → Themes** → on **Wov3** → **Publish**

### 5. Point your domain to Shopify

Shopify Admin → **Settings → Domains** → connect `wov3.com`

Remove Netlify from that domain (or use Netlify only for `staging.wov3.com`).

### 6. Create marketing pages

In **Online Store → Pages**, create pages with these exact handles:

| Page title | Handle (URL) |
|------------|----------------|
| Technology | `technology` → `/pages/technology` |
| Fit & Scanning | `fit-scanning` |
| FAQ | `faq` |
| Wholesale | `wholesale` |
| Buyer Guides | `guides` |
| About | `about` |
| Contact | `contact` |
| Feedback | `feedback` |

Content is pre-built in the theme for these handles. You can add more HTML in the page editor.

### 7. Connect GA4 (same property)

Install **Google & YouTube** app in Shopify → connect **`G-YT7Y8VYS9C`**

Theme also loads GA from **Theme settings → Analytics**.

### 8. Update `site-config.js` (for any headless/staging use)

```js
deployment: "shopify",
siteUrl: "https://wov3.com",
shopifyStoreDomain: "your-store.myshopify.com",
storefrontAccessToken: "your-token",
```

---

## What you get on one domain

| URL | Served by |
|-----|-----------|
| `wov3.com/` | Marketing homepage |
| `wov3.com/products/wv-1` | Native Shopify product + cart |
| `wov3.com/collections/all` | Shop collection |
| `wov3.com/pages/technology` | Marketing page |
| `wov3.com/checkouts/...` | Shopify checkout (same domain) |

---

## Staging vs production

| Environment | Domain | Deploy |
|-------------|--------|--------|
| **Staging** | `fascinating-clafoutis-b7be56.netlify.app` | Push to GitHub → Netlify |
| **Production** | `wov3.com` | `npm run shopify:push` → Shopify |

Keep Netlify for previewing React changes. Ship to Shopify theme when ready.

---

## Storefront API (optional)

For the **Netlify** React site to show live Shopify prices:

1. Shopify Admin → **Settings → Apps and sales channels → Develop apps**
2. Create app → enable **Storefront API** → install → copy public token
3. Paste into `site-config.js` → `storefrontAccessToken`

---

## Need the full React site on Shopify?

The theme includes homepage, shop, product, and key marketing pages. The React site's 15 buyer guides and full FAQ can be added as Shopify pages over time, or keep guides on Netlify at `staging.wov3.com` until ported.
