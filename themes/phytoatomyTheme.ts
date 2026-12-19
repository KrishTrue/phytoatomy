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
    "--color-background-body": "#F7EDE1",
    "--color-background-surface": "#F4E9DC",
    "--color-background-card": "#F4E9DC",
    "--color-background-popover": "#FAF3EA",
    "--color-background-muted": "rgba(56, 46, 36, 0.06)",
    "--color-background-inverted": "#382E24",
    "--color-accent": "#382E24",
    "--color-accent-muted": "rgba(56, 46, 36, 0.1)",
    "--color-on-accent": "#F7EDE1",
    "--color-text-primary": "#382E24",
    "--color-text-secondary": "rgba(56, 46, 36, 0.72)",
    "--color-text-accent": "#382E24",
    "--color-icon-primary": "#382E24",
    "--color-icon-secondary": "rgba(56, 46, 36, 0.68)",
    "--color-icon-accent": "#382E24",
    "--color-border": "rgba(56, 46, 36, 0.14)",
    "--color-border-emphasized": "rgba(56, 46, 36, 0.28)",
    "--color-overlay-hover": "rgba(56, 46, 36, 0.07)",
    "--color-overlay-pressed": "rgba(56, 46, 36, 0.13)",
  },
  localTokens: {
    "--phyto-hero-backdrop": "#C9B29E",
    "--phyto-hero-bottom": "#E8CFBC",
    "--phyto-hero-ink": "#FAF3EA",
    "--phyto-hero-ink-muted": "rgba(250, 243, 234, 0.86)",
    "--phyto-hero-cream": "#F7EDE1",
    "--phyto-hero-cream-hover": "#FAF3EA",
    "--phyto-hero-espresso": "#382E24",
    "--phyto-hero-espresso-hover": "#292119",
    "--phyto-hero-scrim-strong": "rgba(56, 46, 36, 0.62)",
    "--phyto-hero-scrim-soft": "rgba(56, 46, 36, 0.22)",
    "--phyto-shadow-penumbra": "rgba(44, 34, 24, 0.42)",
    "--phyto-shadow-penumbra-mid": "rgba(56, 46, 36, 0.26)",
    "--phyto-shadow-core": "rgba(40, 30, 20, 0.58)",
    "--phyto-shadow-core-mid": "rgba(50, 39, 28, 0.36)",
    "--phyto-shadow-ao": "rgba(38, 28, 18, 0.72)",
    "--phyto-shadow-amber": "rgba(138, 92, 54, 0.2)",
    "--phyto-nav-shadow": "0 4px 20px -4px rgba(56, 46, 36, 0.12)",
    "--phyto-medicine-surface": "rgba(250, 243, 234, 0.76)",
    "--phyto-medicine-surface-hover": "rgba(250, 243, 234, 0.92)",
    "--phyto-medicine-border": "rgba(56, 46, 36, 0.14)",
    "--phyto-medicine-border-strong": "rgba(56, 46, 36, 0.28)",
    "--phyto-medicine-scrim-top": "#E8CFBC",
    "--phyto-medicine-scrim-mid": "rgba(241, 230, 214, 0.42)",
    "--phyto-medicine-scrim-bottom": "rgba(191, 182, 149, 0.14)",
    "--phyto-medicine-media-bg": "rgba(241, 230, 214, 0.58)",
    "--phyto-medicine-sage": "#B3AB87",
    "--phyto-medicine-card-shadow": "0 18px 40px -22px rgba(56, 46, 36, 0.22)",
  },
  components: {
    button: {
      base: {
        borderRadius: "9999px",
        fontWeight: "500",
      },
      "variant:cream": {
        backgroundColor: "#F7EDE1",
        color: "#382E24",
        boxShadow: "0 6px 20px -4px rgba(44, 34, 24, 0.2)",
        ":hover": {
          backgroundColor: "#FAF3EA",
          boxShadow: "0 10px 28px -4px rgba(44, 34, 24, 0.26)",
        },
      },
      "variant:espresso": {
        backgroundColor: "#382E24",
        color: "#F7EDE1",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "#382E24",
        boxShadow: "0 8px 20px -8px rgba(44, 34, 24, 0.32)",
        ":hover": {
          backgroundColor: "#292119",
          borderColor: "#292119",
          boxShadow: "0 12px 24px -8px rgba(44, 34, 24, 0.4)",
        },
      },
      "variant:espresso-outline": {
        backgroundColor: "rgba(250, 243, 234, 0.72)",
        color: "#382E24",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "rgba(56, 46, 36, 0.24)",
        ":hover": {
          backgroundColor: "#FAF3EA",
          borderColor: "#382E24",
        },
      },
    },
    card: {
      "variant:apothecary": {
        backgroundColor: "rgba(250, 243, 234, 0.76)",
        color: "#382E24",
        borderColor: "rgba(56, 46, 36, 0.14)",
        borderRadius: "1rem",
        backdropFilter: "blur(12px)",
        boxShadow: "0 10px 30px -20px rgba(56, 46, 36, 0.18)",
        transition:
          "transform 220ms cubic-bezier(0.3, 1.2, 0.5, 1), border-color 200ms ease, background-color 200ms ease, box-shadow 220ms ease",
        ":hover": {
          backgroundColor: "rgba(250, 243, 234, 0.94)",
          borderColor: "rgba(56, 46, 36, 0.28)",
          boxShadow: "0 18px 40px -20px rgba(56, 46, 36, 0.24)",
        },
      },
    },
    badge: {
      "variant:bestseller": {
        backgroundColor: "#382E24",
        color: "#F7EDE1",
      },
      "variant:popular": {
        backgroundColor: "rgba(179, 171, 135, 0.36)",
        color: "#382E24",
      },
      "variant:new-formula": {
        backgroundColor: "#F1E6D6",
        color: "#382E24",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "rgba(56, 46, 36, 0.18)",
      },
      "variant:formula": {
        backgroundColor: "rgba(250, 243, 234, 0.78)",
        color: "#382E24",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "rgba(56, 46, 36, 0.24)",
        borderRadius: "9999px",
        letterSpacing: "0.08em",
      },
    },
  },
});

export default phytoatomyTheme;
