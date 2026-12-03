import type { Config } from "tailwindcss";
const config: Config = {
  // The site has no dark theme; "class" stops OS dark mode from triggering shadcn's dark: styles.
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { background: "#ffffff", foreground: "#202B28", card: "#ffffff", "card-foreground": "#14243A", primary: "#14243A", "primary-foreground": "#ffffff", secondary: "#F5F3EE", "secondary-foreground": "#14243A", accent: "#F0A64A", "accent-foreground": "#14243A", border: "#e4e9e3", ring: "#3768E8" },
    borderRadius: { xl: "0.875rem" }
  } },
  plugins: []
};
export default config;
