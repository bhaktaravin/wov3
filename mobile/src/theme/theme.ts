// Mirrors the accent/ink palette used on wov3.com (src/styles/styles.css :root)
// so the app and site read as one brand.
export const theme = {
  colors: {
    bg: '#f4f1ec',
    card: '#ffffff',
    fg: '#0c0c0c',
    fgMute: 'rgba(12,12,12,0.65)',
    accent: '#3a719f',
    accentHover: '#2d5d87',
    border: 'rgba(0,0,0,0.08)',
    danger: '#dc4a3f',
  },
  radius: {
    md: 14,
    lg: 22,
    pill: 999,
  },
  spacing: (n: number) => n * 4,
};

export type Theme = typeof theme;
