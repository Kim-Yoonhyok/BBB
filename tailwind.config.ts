import type { Config } from "tailwindcss";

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
        glow: "hsl(var(--glow))",
      },
      backgroundImage: {
        "gradient-primary": "var(--gradient-primary)",
        "gradient-animated": "var(--gradient-animated)",
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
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
        "beer-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "beer-flow-slow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "bbb-glow": {
          "0%": { 
            transform: "scale(1)",
            filter: "drop-shadow(0 0 10px hsl(42 100% 65% / 0.3))"
          },
          "50%": { 
            transform: "scale(1.05)",
            filter: "drop-shadow(0 0 30px hsl(42 100% 65% / 0.6))"
          },
          "100%": { 
            transform: "scale(1)",
            filter: "drop-shadow(0 0 10px hsl(42 100% 65% / 0.3))"
          },
        },
        "spazzing-colors": {
          "0%": { 
            backgroundColor: "hsl(45 100% 50%)",
            boxShadow: "0 0 15px hsl(45 100% 50% / 0.3)"
          },
          "25%": { 
            backgroundColor: "hsl(42 100% 65%)",
            boxShadow: "0 0 15px hsl(42 100% 65% / 0.3)"
          },
          "50%": { 
            backgroundColor: "hsl(30 100% 45%)",
            boxShadow: "0 0 15px hsl(30 100% 45% / 0.3)"
          },
          "75%": { 
            backgroundColor: "hsl(35 100% 55%)",
            boxShadow: "0 0 15px hsl(35 100% 55% / 0.3)"
          },
          "100%": { 
            backgroundColor: "hsl(45 100% 50%)",
            boxShadow: "0 0 15px hsl(45 100% 50% / 0.3)"
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "beer-flow": "beer-flow 4s ease-in-out infinite",
        "beer-flow-slow": "beer-flow-slow 8s ease-in-out infinite",
        "bbb-glow": "bbb-glow 3s ease-in-out infinite",
        "spazzing-colors": "spazzing-colors 3s ease-in-out infinite",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
