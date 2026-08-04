import { useEffect } from 'react';
import { useShop } from '../shop/ShopProvider';

export function ShopBanner() {
  const { shopifyLive, shopifyConfigured } = useShop();

  const label = shopifyLive
    ? 'Live shop — checkout powered by Shopify'
    : shopifyConfigured
      ? 'Demo mode — Shopify credentials present but not connected'
      : 'Demo mode — add Shopify credentials to enable checkout';

  return (
    <div
      className={`shop-mode-banner shop-mode-banner--${shopifyLive ? 'live' : 'demo'}`}
      role="status"
      style={{
        position: 'fixed',
        bottom: 16,
        left: 16,
        zIndex: 90,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 14px',
        fontSize: '0.75rem',
        fontWeight: 500,
        borderRadius: 999,
        border: '1px solid var(--border)',
        background: 'var(--bg-elev)',
        color: shopifyLive ? 'var(--accent)' : 'var(--fg-mute)',
        maxWidth: 'min(360px, calc(100vw - 32px))',
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: shopifyLive ? 'var(--accent)' : 'var(--fg-dim)',
          flexShrink: 0,
        }}
      />
      {label}
    </div>
  );
}

export function ShopToast() {
  const { toast, dismissToast } = useShop();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(dismissToast, 4000);
    return () => clearTimeout(t);
  }, [toast, dismissToast]);

  if (!toast) return null;

  return (
    <div
      role="alert"
      style={{
        position: 'fixed',
        bottom: 64,
        right: 24,
        zIndex: 200,
        padding: '12px 20px',
        background: 'var(--card)',
        border: `1px solid ${toast.type === 'error' ? 'rgba(255,107,53,0.4)' : 'var(--border)'}`,
        borderRadius: 12,
        fontSize: '0.875rem',
        color: toast.type === 'error' ? '#ff6b35' : 'var(--fg)',
        boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
        maxWidth: 360,
      }}
    >
      {toast.message}
    </div>
  );
}
