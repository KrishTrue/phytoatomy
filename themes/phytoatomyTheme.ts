import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

export const phytoatomyTheme = defineTheme({
  name: "phytoatomy",
  extends: neutralTheme,
  typography: {
    body: {
      family: "DM Sans",
      fallbacks: "var(--font-geist-sans), system-ui, sans-serif",
    },
    heading: {
      family: "var(--font-playfair-display)",
      fallbacks: "Georgia, serif",
    },
  },
  motion: {
    tempo: 1.05,
    character: "expressive",
  },
  tokens: {
    "--color-background-body": "#FFFDF4",
    "--color-background-surface": "#FCF8D9",
    "--color-background-card": "#FCF8D9",
    "--color-background-popover": "#FFFDF4",
    "--color-background-muted": "rgba(59, 36, 11, 0.06)",
    "--color-background-inverted": "#3B240B",
    "--color-accent": "#3B240B",
    "--color-accent-muted": "rgba(59, 36, 11, 0.1)",
    "--color-on-accent": "#FCF8D9",
    "--color-text-primary": "#3B240B",
    "--color-text-secondary": "rgba(59, 36, 11, 0.76)",
    "--color-text-accent": "#3B240B",
    "--color-icon-primary": "#3B240B",
    "--color-icon-secondary": "rgba(59, 36, 11, 0.72)",
    "--color-icon-accent": "#3B240B",
    "--color-border": "rgba(59, 36, 11, 0.14)",
    "--color-border-emphasized": "rgba(59, 36, 11, 0.28)",
    "--color-overlay-hover": "rgba(59, 36, 11, 0.07)",
    "--color-overlay-pressed": "rgba(59, 36, 11, 0.14)",
  },
  localTokens: {
    "--phyto-hero-backdrop": "#C7B3A3",
    "--phyto-hero-ink": "#FFFDF7",
    "--phyto-hero-ink-muted": "rgba(255, 253, 247, 0.85)",
    "--phyto-hero-cream": "#FCF8D9",
    "--phyto-hero-cream-hover": "#FFFDF4",
    "--phyto-hero-espresso": "#3B240B",
    "--phyto-hero-espresso-hover": "#291806",
    "--phyto-hero-scrim-strong": "rgba(43, 23, 6, 0.66)",
    "--phyto-hero-scrim-soft": "rgba(43, 23, 6, 0.24)",
    "--phyto-shadow-penumbra": "rgba(43, 23, 6, 0.45)",
    "--phyto-shadow-penumbra-mid": "rgba(59, 36, 11, 0.28)",
    "--phyto-shadow-core": "rgba(38, 19, 5, 0.62)",
    "--phyto-shadow-core-mid": "rgba(46, 24, 8, 0.4)",
    "--phyto-shadow-ao": "rgba(36, 18, 5, 0.78)",
    "--phyto-shadow-amber": "rgba(138, 66, 16, 0.24)",
    "--phyto-nav-shadow": "0 4px 20px -4px rgba(59, 36, 11, 0.12)",
  },
  components: {
    button: {
      base: {
        borderRadius: "9999px",
        fontWeight: "500",
      },
      "variant:cream": {
        backgroundColor: "#FCF8D9",
        color: "#3B240B",
        boxShadow: "0 6px 20px -4px rgba(43, 23, 6, 0.22)",
        ":hover": {
          backgroundColor: "#FFFDF4",
          boxShadow: "0 10px 28px -4px rgba(43, 23, 6, 0.28)",
        },
      },
    },
  },
});

export default phytoatomyTheme;
