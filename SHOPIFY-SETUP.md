# Shopify ↔ GA4 ↔ Marketing Site Setup

One config file drives everything. Edit **`site-config.js`** — paste your Shopify URL and you're done.

## 1. Edit `site-config.js` (2 minutes)

```js
window.WOV3_CONFIG = {
  marketingUrl: "https://fascinating-clafoutis-b7be56.netlify.app",  // ✅ already set
  shopifyUrl:   "https://PASTE-YOUR-SHOPIFY-URL-HERE.com",           // ← paste yours
  gaId:         "G-YT7Y8VYS9C",                                      // ✅ already set
  // ...
};
```

**Shopify URL examples** — use whichever is your live storefront:
- Custom domain: `https://wov3.com`
- Shopify default: `https://your-store-name.myshopify.com`

Save → commit → Netlify redeploys. All "Shop now" buttons, review links, and GA cross-domain tracking update automatically.

---

## 2. Connect Shopify to the same GA4 property

### Install Google & YouTube app
1. Shopify Admin → **Settings → Apps and sales channels** → **Shopify App Store**
2. Search **Google & YouTube** (by Google) → Install

### Connect GA4
1. Open the app → **Settings**
2. Choose **Connect your Google Analytics web stream**
3. Sign in with the Google account that owns **`G-YT7Y8VYS9C`**
4. Select the same property → **Save**

### Do NOT duplicate tracking
- **Don't** paste gtag into your Shopify theme if the app is connected
- Remove any old GA snippets from **Online Store → Themes → Edit code**

---

## 3. GA4 cross-domain (paste these domains)

GA4 Admin → **Data streams** → your web stream → **Configure tag settings** → **Configure your domains**

Add both hostnames (no `https://`):

```
fascinating-clafoutis-b7be56.netlify.app
PASTE-YOUR-SHOPIFY-HOSTNAME-HERE
```

Examples:
- `wov3.com`
- `your-store.myshopify.com`

The marketing site already sends linker domains from `site-config.js` once `shopifyUrl` is set.

---

## 4. Verify

| Check | How |
|-------|-----|
| Marketing site tracking | Visit Netlify URL → GA4 **Realtime** |
| Shopify product views | Browse a product on Shopify → **Realtime** |
| Purchase event | Test order → GA4 **DebugView** → `purchase` |
| Shop buttons work | Click "Shop WV-1" on marketing site → lands on Shopify product |

---

## 5. When you add a custom domain later

Update **one line** in `site-config.js`:

```js
marketingUrl: "https://wov3.com",  // or www.wov3.com
```

Then find-replace the old Netlify URL in `sitemap.xml` and `robots.txt` (or ask me to regenerate).

---

## Product URL mapping

Only edit if your Shopify product handles differ:

```js
products: {
  "wv-1":           "/products/wv-1",
  "wv2":            "/products/wv2",
  "wv-3":           "/products/wv-3",
  "custom-insoles": "/products/custom-insoles",
},
```

Keys match `shopKey` on each product in `components.jsx`.
