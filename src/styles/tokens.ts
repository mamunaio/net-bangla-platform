/**
 * Net Bangla Platform Design Tokens
 * 
 * Preserves the exact corporate palette, typography, spacing,
 * and container widths established in the approved reference UI concept.
 */

export const colors = {
  navy: {
    DEFAULT: '#102b40',
    dark: '#0b2437',
    deep: '#0c293f',
    footer: '#0d293d',
    ai: '#102d41',
    public: '#12394f',
  },
  blue: {
    primary: '#14628e',
    hover: '#1784a0',
    accent: '#236e92',
    light: '#248baf',
    subtle: '#edf3fe',
  },
  cyan: {
    soft: '#9ed9e7',
    glow: '#7edcdd',
    badge: '#8cb9c8',
    border: '#76cddd40',
  },
  muted: {
    DEFAULT: '#566776',
    light: '#8fa2b1',
    dark: '#42617f',
  },
  line: {
    DEFAULT: '#d6dfe4',
    dark: '#afc2ce',
    subtle: '#dde5ed',
  },
  surface: {
    paper: '#ffffff',
    soft: '#edf1f3',
    portfolio: '#eff3f5',
    operations: '#edf2f4',
    partners: '#f4f6f6',
    enquiry: '#e4edf1',
    quote: '#e9eff8',
    value: '#fcfdfe',
  },
} as const;

export const typography = {
  fontBody: '"Segoe UI", -apple-system, BlinkMacSystemFont, Arial, sans-serif',
  fontSerif: 'Georgia, Cambria, "Times New Roman", Times, serif',
} as const;

export const layout = {
  containerMax: '1360px',
  headerHeightDesktop: '88px',
  headerHeightMobile: '76px',
  previewBarHeight: '30px',
  scrollMarginDesktop: '116px',
  scrollMarginMobile: '96px',
} as const;

