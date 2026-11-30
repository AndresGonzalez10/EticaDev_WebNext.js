import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Colores Principales (Figma / design-tokens.md) */
        primary: {
          DEFAULT: "var(--primary)",
          soft: "var(--primary-soft)",
          dark: "var(--primary-link-dark)",
          alt: "var(--primary-link-alt)",
        },
        "primary-soft": "var(--primary-soft)",
        background: "var(--background)",
        surface: "var(--surface)",
        border: "var(--border)",

        /* Textos */
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-heading-alt": "var(--text-heading-alt)",
        "text-auxiliary": "var(--text-auxiliary)",
        "text-auth-label": "var(--text-auth-label)",

        /* Colores Complementarios y Estados */
        "primary-link-dark": "var(--primary-link-dark)",
        "primary-link-alt": "var(--primary-link-alt)",
        "soft-green": "var(--soft-green)",
        "green-badge-bg": "var(--green-badge-bg)",
        "green-message": "var(--green-message)",
        "neutral-disabled": "var(--neutral-disabled)",
        "danger-account": "var(--danger-account)",
      },
      borderRadius: {
        "sm": "0.375rem",
        "md": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        "card": "0 2px 8px -1px rgba(0, 0, 0, 0.05), 0 1px 4px -1px rgba(0, 0, 0, 0.03)",
        "card-hover": "0 8px 16px -2px rgba(0, 0, 0, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)",
        "modal": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
