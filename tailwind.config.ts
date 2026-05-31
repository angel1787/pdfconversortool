import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: { sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"] },
      colors: {
        brand: { 50:"#f0f7ff",100:"#e0effe",200:"#baddfd",300:"#7dc4fb",400:"#38a3f8",500:"#0e84ea",600:"#0266c8",700:"#0352a3",800:"#074787",900:"#0c3c70",950:"#082649" },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.4s ease-out forwards",
      },
      keyframes: {
        fadeIn: { from:{ opacity:"0" }, to:{ opacity:"1" } },
        slideUp: { from:{ opacity:"0", transform:"translateY(16px)" }, to:{ opacity:"1", transform:"translateY(0)" } },
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.06)",
        "card-hover": "0 4px 20px rgba(0,0,0,0.1), 0 12px 40px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
