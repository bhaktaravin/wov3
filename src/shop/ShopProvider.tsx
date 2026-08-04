import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PRODUCTS, type CatalogProduct } from '../data/site-data';
import { openCalendly } from '../lib/calendly';
import {
  createCheckout,
  fetchProducts,
  isShopifyConfigured,
  ShopifyError,
} from '../shopify/shopify.service';

interface ShopContextValue {
  products: CatalogProduct[];
  /** Env vars are present */
  shopifyConfigured: boolean;
  /** Storefront API responded successfully */
  shopifyLive: boolean;
  loading: boolean;
  buyProduct: (sku: string) => Promise<void>;
  buyingSku: string | null;
  toast: { message: string; type: 'error' | 'info' } | null;
  dismissToast: () => void;
}

const SKU_TO_ID: Record<string, string> = {
  'WV-1': 'wv-1',
  'WV-2': 'wv-2',
  'WV-3': 'wv-3',
  CUSTOM: 'wv-4',
};

const ShopContext = createContext<ShopContextValue | null>(null);

function mergeShopifyProducts(shopifyProducts: Awaited<ReturnType<typeof fetchProducts>>): CatalogProduct[] {
  const variantById = new Map(shopifyProducts.map((p) => [p.id, p]));

  return PRODUCTS.map((product) => {
    const mapped = variantById.get(SKU_TO_ID[product.sku] ?? product.sku.toLowerCase());
    if (!mapped) return product;
    return {
      ...product,
      variantId: mapped.variantId,
      price: mapped.price,
      image: mapped.imageUrl ?? product.image,
    };
  });
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const shopifyConfigured = isShopifyConfigured();
  const [shopifyLive, setShopifyLive] = useState(false);
  const [products, setProducts] = useState<CatalogProduct[]>(PRODUCTS);
  const [loading, setLoading] = useState(shopifyConfigured);
  const [buyingSku, setBuyingSku] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'error' | 'info' } | null>(null);

  useEffect(() => {
    if (!shopifyConfigured) {
      setShopifyLive(false);
      setLoading(false);
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const shopifyProducts = await fetchProducts();
        if (cancelled) return;

        if (shopifyProducts.length === 0) {
          // Credentials work but catalog empty — stay in demo quietly
          console.info('[wov3] Shopify connected but returned no products. Using demo catalog.');
          setShopifyLive(false);
          setProducts(PRODUCTS);
          return;
        }

        setProducts(mergeShopifyProducts(shopifyProducts));
        setShopifyLive(true);
      } catch (err) {
        // Bad/expired token, scopes, or Shopify outage — fail quiet into demo
        const msg = err instanceof ShopifyError ? err.message : 'Could not reach Shopify';
        console.info(`[wov3] Shopify unavailable (${msg}). Using demo catalog.`);
        if (!cancelled) {
          setShopifyLive(false);
          setProducts(PRODUCTS);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [shopifyConfigured]);

  const buyProduct = useCallback(
    async (sku: string) => {
      const product = products.find((p) => p.sku === sku);
      if (!product) return;

      if (shopifyLive && product.variantId) {
        setBuyingSku(sku);
        try {
          const checkoutUrl = await createCheckout(product.variantId);
          window.location.href = checkoutUrl;
        } catch (err) {
          const msg = err instanceof ShopifyError ? err.message : 'Checkout failed. Please try again.';
          setToast({ message: msg, type: 'error' });
        } finally {
          setBuyingSku(null);
        }
        return;
      }

      // Demo / offline Shopify: open known product URL or fitting
      if (product.shopUrl) {
        window.open(product.shopUrl, '_blank', 'noopener');
        return;
      }

      openCalendly();
    },
    [products, shopifyLive]
  );

  const value = useMemo(
    () => ({
      products,
      shopifyConfigured,
      shopifyLive,
      loading,
      buyProduct,
      buyingSku,
      toast,
      dismissToast: () => setToast(null),
    }),
    [products, shopifyConfigured, shopifyLive, loading, buyProduct, buyingSku, toast]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
