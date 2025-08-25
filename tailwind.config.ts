import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        // AcePrep custom colors
        "edu-primary": "var(--edu-primary)",
        "edu-blue": "var(--edu-blue)",
        "edu-cyan": "var(--edu-cyan)",
        "edu-green": "var(--edu-green)",
        "edu-pink": "var(--edu-pink)",
        "edu-purple": "var(--edu-purple)",
        "edu-orange": "var(--edu-orange)",
        "edu-teal": "var(--edu-teal)",
        "edu-primary-light": "var(--edu-primary-light)",
        "edu-blue-light": "var(--edu-blue-light)",
        "edu-cyan-light": "var(--edu-cyan-light)",
        "edu-green-light": "var(--edu-green-light)",
        "edu-pink-light": "var(--edu-pink-light)",
        "edu-purple-light": "var(--edu-purple-light)",
        "edu-orange-light": "var(--edu-orange-light)",
        "edu-primary-ultralight": "var(--edu-primary-ultralight)",
        "edu-blue-ultralight": "var(--edu-blue-ultralight)",
        "edu-cyan-ultralight": "var(--edu-cyan-ultralight)",
        "edu-green-ultralight": "var(--edu-green-ultralight)",
        "edu-pink-ultralight": "var(--edu-pink-ultralight)",
        "edu-purple-ultralight": "var(--edu-purple-ultralight)",
        "edu-orange-ultralight": "var(--edu-orange-ultralight)",
        "edu-success": "var(--edu-success)",
        "edu-warning": "var(--edu-warning)",
        "edu-error": "var(--edu-error)",
        "edu-cream": "var(--edu-cream)",
        "edu-off-white": "var(--edu-off-white)",
        "edu-warm-white": "var(--edu-warm-white)",
        "edu-pearl": "var(--edu-pearl)",
        "edu-card-white": "var(--edu-card-white)",
        "edu-gray-50": "var(--edu-gray-50)",
        "edu-gray-100": "var(--edu-gray-100)",
        "edu-gray-600": "var(--edu-gray-600)",
        "edu-gray-800": "var(--edu-gray-800)",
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
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
