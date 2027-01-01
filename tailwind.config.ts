import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--rw-font-sans)"],
        heading: ["var(--rw-font-sans)"],
        mono: ["var(--rw-font-mono)"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        rw: {
          band: "var(--rw-band)",
          "band-hover": "var(--rw-band-hover)",
          "on-band": "var(--rw-on-band)",
          "on-band-2": "var(--rw-on-band-2)",
          lime: "var(--rw-lime)",
          "lime-hover": "var(--rw-lime-hover)",
          "on-bright": "var(--rw-on-bright)",
          deep: "var(--rw-deep)",
          tint: "var(--rw-tint)",
          coral: "var(--rw-coral)",
          gold: "var(--rw-gold)",
          bg: "var(--rw-bg)",
          "surface-soft": "var(--rw-surface-soft)",
          text: "var(--rw-text)",
          "text-2": "var(--rw-text-2)",
          muted: "var(--rw-muted)",
          border: "var(--rw-border)",
          "border-strong": "var(--rw-border-strong)",
          "footer-text": "var(--rw-footer-text)",
          "footer-muted": "var(--rw-footer-muted)",
          "footer-border": "var(--rw-footer-border)",
        },
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        card: "12px",
        control: "10px",
      },
      boxShadow: {
        "rw-card": "var(--rw-card-shadow)",
        "rw-float": "var(--rw-float-shadow)",
      },
      animation: {
        gradient: "gradient 8s linear infinite",
      },
      keyframes: {
        gradient: {
          to: {
            backgroundPosition: "var(--bg-size, 300%) 0",
          },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
