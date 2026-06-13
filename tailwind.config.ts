import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter Variable", "SF Pro Display", ...defaultTheme.fontFamily.sans],
        mono: ["JetBrains Mono Variable", "SF Mono", ...defaultTheme.fontFamily.mono],
        display: ["Satoshi Variable", "Inter Variable", ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.8125rem", { lineHeight: "1.25rem" }],
        base: ["0.875rem", { lineHeight: "1.375rem" }],
        md: ["0.9375rem", { lineHeight: "1.375rem" }],
        lg: ["1rem", { lineHeight: "1.5rem" }],
        xl: ["1.125rem", { lineHeight: "1.5rem" }],
        "2xl": ["1.25rem", { lineHeight: "1.625rem" }],
        "3xl": ["1.5rem", { lineHeight: "1.875rem" }],
        "4xl": ["1.875rem", { lineHeight: "2.25rem" }],
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      letterSpacing: {
        tight: "-0.01em",
        tighter: "-0.02em",
        wide: "0.01em",
        wider: "0.02em",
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
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        surface: {
          50: "hsl(var(--surface-50))",
          100: "hsl(var(--surface-100))",
          200: "hsl(var(--surface-200))",
          300: "hsl(var(--surface-300))",
        },
        glass: {
          DEFAULT: "hsl(var(--glass-bg))",
          border: "hsl(var(--glass-border))",
          highlight: "hsl(var(--glass-highlight))",
        },
        status: {
          green: "hsl(var(--status-green))",
          yellow: "hsl(var(--status-yellow))",
          red: "hsl(var(--status-red))",
          blue: "hsl(var(--status-blue))",
        },
        score: {
          high: "hsl(var(--score-high))",
          mid: "hsl(var(--score-mid))",
          low: "hsl(var(--score-low))",
        },
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        DEFAULT: "8px",
        md: "10px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
        full: "9999px",
      },
      boxShadow: {
        glass: "0 0 0 1px hsl(var(--glass-border)), 0 2px 8px rgba(0, 0, 0, 0.12)",
        "glass-md": "0 0 0 1px hsl(var(--glass-border)), 0 4px 16px rgba(0, 0, 0, 0.16)",
        "glass-lg": "0 0 0 1px hsl(var(--glass-border)), 0 8px 32px rgba(0, 0, 0, 0.2)",
        elevated: "0 4px 24px rgba(0, 0, 0, 0.24), 0 1px 2px rgba(0, 0, 0, 0.08)",
        "elevated-lg": "0 8px 48px rgba(0, 0, 0, 0.32), 0 2px 4px rgba(0, 0, 0, 0.08)",
        "focus-ring": "0 0 0 2px hsl(var(--ring))",
        "focus-ring-error": "0 0 0 2px hsla(var(--destructive))",
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
      },
      transitionDuration: {
        fast: "100ms",
        normal: "150ms",
        slow: "200ms",
        slower: "300ms",
        slowest: "500ms",
      },
      transitionTimingFunction: {
        "in-out-expo": "cubic-bezier(0.87, 0, 0.13, 1)",
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-expo": "cubic-bezier(0.7, 0, 0.84, 0)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-out": {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        "slide-in-from-right": {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "slide-out-to-right": {
          "0%": { transform: "translateX(0)", opacity: "1" },
          "100%": { transform: "translateX(100%)", opacity: "0" },
        },
        "slide-in-from-bottom": {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-out-to-bottom": {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(16px)", opacity: "0" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.96)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "scale-out": {
          "0%": { transform: "scale(1)", opacity: "1" },
          "100%": { transform: "scale(0.96)", opacity: "0" },
        },
        "skeleton-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "status-pulse-green": {
          "0%, 100%": { boxShadow: "0 0 0 0 hsla(var(--status-green) / 0.4)" },
          "50%": { boxShadow: "0 0 0 4px hsla(var(--status-green) / 0)" },
        },
        "status-pulse-yellow": {
          "0%, 100%": { boxShadow: "0 0 0 0 hsla(var(--status-yellow) / 0.4)" },
          "50%": { boxShadow: "0 0 0 4px hsla(var(--status-yellow) / 0)" },
        },
        "status-pulse-red": {
          "0%, 100%": { boxShadow: "0 0 0 0 hsla(var(--status-red) / 0.4)" },
          "50%": { boxShadow: "0 0 0 6px hsla(var(--status-red) / 0)" },
        },
        "score-fill": {
          "0%": { width: "0%" },
          "100%": { width: "var(--score-target)" },
        },
        "notification-slide-in": {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "60%": { transform: "translateX(-8px)", opacity: "1" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 150ms ease-out",
        "fade-out": "fade-out 150ms ease-in",
        "slide-in-right": "slide-in-from-right 200ms cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-out-right": "slide-out-to-right 200ms ease-in",
        "slide-in-bottom": "slide-in-from-bottom 200ms cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-out-bottom": "slide-out-to-bottom 150ms ease-in",
        "scale-in": "scale-in 150ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        "scale-out": "scale-out 100ms ease-in",
        "skeleton-pulse": "skeleton-pulse 1.5s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "status-pulse-green": "status-pulse-green 2s ease-out infinite",
        "status-pulse-yellow": "status-pulse-yellow 2s ease-out infinite",
        "status-pulse-red": "status-pulse-red 1.5s ease-out infinite",
        "score-fill": "score-fill 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "notification-slide-in": "notification-slide-in 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [animate],
};

export default config;
