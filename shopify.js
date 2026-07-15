// Shopify Storefront API — headless product data + cart checkout
// Works on Netlify (staging) OR when embedded in theme via window.WOV3_CONFIG

(function () {
  const API_VERSION = "2024-10";

  function getConfig() {
    const c = window.WOV3_CONFIG || {};
    return {
      storeDomain: (c.shopifyStoreDomain || "").replace(/^https?:\/\//, "").replace(/\/$/, ""),
      token: c.storefrontAccessToken || "",
      handles: c.products || {},
    };
  }

  async function storefrontQuery(query, variables) {
    const { storeDomain, token } = getConfig();
    if (!storeDomain || !token || token.indexOf("PASTE") !== -1) {
      return { errors: [{ message: "Storefront API not configured" }] };
    }
    const res = await fetch(`https://${storeDomain}/api/${API_VERSION}/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
    });
    return res.json();
  }

  const PRODUCT_BY_HANDLE = `
    query ProductByHandle($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        description
        featuredImage { url altText }
        priceRange {
          minVariantPrice { amount currencyCode }
        }
        variants(first: 10) {
          edges {
            node { id title availableForSale price { amount currencyCode } }
          }
        }
      }
    }
  `;

  const PRODUCTS_BY_HANDLES = `
    query Products($query: String!) {
      products(first: 10, query: $query) {
        edges {
          node {
            id title handle description
            featuredImage { url altText }
            priceRange { minVariantPrice { amount currencyCode } }
            variants(first: 1) {
              edges { node { id availableForSale } }
            }
          }
        }
      }
    }
  `;

  const CART_CREATE = `
    mutation CartCreate($lines: [CartLineInput!]!) {
      cartCreate(input: { lines: $lines }) {
        cart {
          id
          checkoutUrl
        }
        userErrors { field message }
      }
    }
  `;

  window.wov3Shopify = {
    isConfigured: () => {
      const { storeDomain, token } = getConfig();
      return !!(storeDomain && token && token.indexOf("PASTE") === -1);
    },

    fetchProduct: async (handle) => {
      const data = await storefrontQuery(PRODUCT_BY_HANDLE, { handle });
      return data.data && data.data.product;
    },

    fetchCatalog: async () => {
      const { handles } = getConfig();
      const keys = Object.values(handles).map((p) => p.split("/").pop()).filter(Boolean);
      const query = keys.map((h) => `handle:${h}`).join(" OR ");
      const data = await storefrontQuery(PRODUCTS_BY_HANDLES, { query });
      return (data.data && data.data.products && data.data.products.edges.map((e) => e.node)) || [];
    },

    buyNow: async (variantId, quantity) => {
      const data = await storefrontQuery(CART_CREATE, {
        lines: [{ merchandiseId: variantId, quantity: quantity || 1 }],
      });
      const cart = data.data && data.data.cartCreate && data.data.cartCreate.cart;
      if (cart && cart.checkoutUrl) {
        window.location.href = cart.checkoutUrl;
        return cart;
      }
      throw new Error((data.data && data.data.cartCreate && data.data.cartCreate.userErrors[0] && data.data.cartCreate.userErrors[0].message) || "Could not create cart");
    },

    formatPrice: (amount, currency) => {
      const n = parseFloat(amount);
      if (isNaN(n)) return "";
      return new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "USD" }).format(n);
    },
  };
})();
