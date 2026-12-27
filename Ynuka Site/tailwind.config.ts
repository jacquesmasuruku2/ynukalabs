import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontWeight: {
        extrabold: "700",
        black: "700",
      },
      fontSize: {
        display: ["clamp(2rem, 3.6vw + 0.875rem, 3.25rem)", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        page: ["clamp(1.75rem, 1.8vw + 1rem, 2.25rem)", { lineHeight: "1.12", letterSpacing: "-0.028em" }],
        section: ["clamp(1.375rem, 1.1vw + 1rem, 1.625rem)", { lineHeight: "1.2", letterSpacing: "-0.022em" }],
        lead: ["clamp(1.0625rem, 0.45vw + 0.95rem, 1.1875rem)", { lineHeight: "1.55" }],
        support: ["0.9375rem", { lineHeight: "1.55" }],
        label: ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.06em" }],
        meta: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.06em" }],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        glow: "hsl(var(--glow))",
        "glow-purple": "hsl(var(--glow-purple))",
        brand: {
          navy: "hsl(var(--brand-navy) / <alpha-value>)",
          "navy-muted": "hsl(var(--brand-navy-muted) / <alpha-value>)",
          gold: "hsl(var(--brand-gold) / <alpha-value>)",
          periwinkle: "hsl(var(--brand-periwinkle) / <alpha-value>)",
          "periwinkle-soft": "hsl(var(--brand-periwinkle-soft) / <alpha-value>)",
          cloud: "hsl(var(--brand-cloud) / <alpha-value>)",
        },
        /** Surfaces : fond, carte, élément surélevé (valeurs dans index.css). */
        night: {
          DEFAULT: "rgb(var(--night) / <alpha-value>)",
          card: "rgb(var(--night-card) / <alpha-value>)",
          raised: "rgb(var(--night-raised) / <alpha-value>)",
        },
        /** Texte, bordures et voiles : blanc en sombre, presque noir en clair. */
        ink: "rgb(var(--ink) / <alpha-value>)",
        /** Accent du logo : jaune en sombre, bleu en clair (lisible dans les deux thèmes). */
        gold: "rgb(var(--gold) / <alpha-value>)",
        /** Gris sombres teintés du bleu du logo. */
        slate: {
          600: "rgb(62 74 100 / <alpha-value>)",
          700: "rgb(35 50 84 / <alpha-value>)",
          800: "rgb(20 38 77 / <alpha-value>)",
          900: "rgb(9 18 38 / <alpha-value>)",
          950: "rgb(0 0 0 / <alpha-value>)",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        /** Rayon unique pour toutes les cartes contenu du site */
        card: "calc(var(--radius) - 2px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
