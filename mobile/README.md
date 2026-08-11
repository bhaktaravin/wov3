# Wov3 Mobile (skeleton)

React Native + Expo + TypeScript skeleton for the Wov3 companion app. Same stack the web app
uses (React/TypeScript), and it talks to the **same backend** the site already has
(`api/chat.ts`, deployed on Vercel) instead of a separate AI vendor account — that's the whole
point of sharing the API between web and mobile.

## What's here

- **Bottom tab navigation**: Home, Shop, AI Guide, Account (`App.tsx`)
- **Shared chat backend**: `src/api/client.ts` calls `POST /api/chat` on the deployed site
  (`https://wov3.vercel.app` by default — override with `EXPO_PUBLIC_API_BASE_URL`)
- **Demo auth**: `src/auth/AuthContext.tsx` — same login/signup/logout pattern as the web app's
  `AuthProvider`, backed by `AsyncStorage` instead of `localStorage`. Not a real backend yet.
- **Theme**: `src/theme/theme.ts` mirrors the "bone" palette from `src/styles/styles.css` on the
  web app, so colors match.
- **Product data**: `src/data/products.ts` mirrors `site-data.ts` on the web app (manually, for
  now — see below).

## What's NOT here yet (intentionally, for a skeleton)

- Real Shopify checkout / cart
- Product images (using placeholder text cards)
- A shared products API endpoint — mobile has its own copy of the product list; if it drifts
  from the web app, that's the next thing to fix by adding e.g. `GET /api/products` to
  `api/` and having both apps fetch from it
- Push notifications, deep linking, app store assets/icons
- Real user accounts (same caveat as the web app's login — demo-mode only)

## Running it

Requires Node.js and the Expo Go app on your phone (or an iOS/Android simulator).

```bash
cd mobile
npm install
npm start
```

This prints a QR code — scan it with Expo Go (iOS/Android) to run the app on your phone, or
press `i` / `a` in the terminal for a simulator if you have Xcode / Android Studio installed.

Copy `.env.example` to `.env` if you want to point the AI Guide tab at a local backend instead
of the deployed site.

## Next steps toward a real release

1. Add `GET /api/products` to the existing `api/` folder (same Vercel edge functions the web
   app uses) so both apps read one product list instead of two copies.
2. Swap the demo `AuthContext` for real accounts — either Shopify Customer Accounts once store
   credentials exist, or a small accounts API alongside `api/chat.ts`.
3. Add product images and a product detail screen (a `@react-navigation/native-stack` stack
   nested inside the Shop tab works well here — already installed).
4. App icons, splash screen, and `eas build` config when ready to submit to the App Store /
   Play Store.
