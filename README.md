# Wov3 Storefront

A Vite + React + TypeScript recreation of [wov3.com](https://www.wov3.com/) with headless Shopify checkout. The site mirrors the live Wov3 editorial design — home, collection, technology, blog, about, contact, and team pages — and connects to the Shopify Storefront API when credentials are configured.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values you need:

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | For AI chat | Server-side only — set in your Vercel project's Environment Variables, never in a file that ships to the client |
| `VITE_SHOPIFY_STORE_DOMAIN` | For live shop | Your Shopify store domain, e.g. `your-store.myshopify.com` |
| `VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | For live shop | Storefront API public access token |

Restart the dev server after changing env vars.

## AI chat guide

The chat widget (`src/components/ChatWidget.tsx`, `src/chat/chat-agent.ts`) posts to `/api/chat`, a Vercel edge function (`api/chat.ts`) that calls the Anthropic Messages API using `ANTHROPIC_API_KEY`. The key stays server-side and is never bundled into client JS.

- **With `ANTHROPIC_API_KEY` set:** replies come from Claude (`claude-haiku-4-5-20251001`), grounded with a system prompt describing the current product catalog.
- **Without it, or if the request fails:** the widget falls back to a small rule-based FAQ matcher (`matchIntent` in `chat-agent.ts`), so the chat still answers basic product/sizing/technology questions with zero backend.

To test the AI path locally you need Vercel's dev server (which emulates `/api` functions), not plain `vite dev`:

```bash
npm install -g vercel   # once
vercel dev
```

Then add `ANTHROPIC_API_KEY` to `.env.local` for local testing, and to the Vercel project's Environment Variables for production.

## Getting a Storefront API token

1. In **Shopify Admin**, go to **Settings → Apps and sales channels → Develop apps**.
2. Create a custom app and configure **Storefront API** scopes:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_write_checkouts` (or cart scopes for API 2024-01+)
3. Install the app on your store.
4. Copy the **Storefront API access token** from API credentials.
5. Add to `.env.local`:

```env
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN=shpat_xxxxxxxxxxxx
```

> Never commit real tokens. `.env.local` is gitignored.

## Demo vs live shop mode

**Demo mode** (default — no Shopify env vars):

- Products use static catalog data from `src/data/site-data.ts`
- "Shop" buttons open wov3.com product URLs or Calendly for custom pieces
- A banner in the corner reads *Demo mode — add Shopify credentials to enable checkout*

**Live shop mode** (both Shopify env vars set):

- Products are fetched from Shopify Storefront API
- WV-1, WV-2, WV-3, and Custom Insoles are matched by handle/title/tags
- "Shop this piece" creates a cart and redirects to Shopify checkout
- Banner shows *Live shop — checkout powered by Shopify*

## Project structure

```
wov3/
├── api/chat.ts              # Vercel edge function — calls Anthropic with server-side key
├── public/assets/          # Product & athlete images from wov3.com
├── src/
│   ├── App.tsx             # Hash routing (home, collection, technology, …)
│   ├── chat/chat-agent.ts  # Chat state + calls /api/chat, falls back to rule-based FAQ
│   ├── components/         # Nav, Footer, LatticeLab, PromoBanner, ChatWidget
│   ├── data/site-data.ts   # Products, athletes, partners, features
│   ├── pages/Pages.tsx     # All page components
│   ├── shop/ShopProvider.tsx  # Shopify catalog + checkout
│   └── shopify/            # Storefront API client
├── index.html
└── .env.example
```

## Shopify product matching

Name your Shopify products so they match Wov3 SKUs:

| SKU | Matches |
|-----|---------|
| WV-1 | `wv-1`, recovery slide |
| WV-2 | `wv-2`, running shoe |
| WV-3 | `wv-3`, massage clog |
| CUSTOM | `wv-4`, custom insole |

Handles like `wv-1`, `wv2`, `custom-insoles` all work via the product mapper.
