import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ============================================
        // 🎨 MAIN BRAND COLORS - EDIT THESE
        // ============================================
        
        // Primary color (blue-gray from logo)
        // This is used for: buttons, links, accents, hero backgrounds
        primary: {
          50: "#f0f4f8",
          100: "#d9e2ec",
          200: "#bcccdc",
          300: "#A5B8D0",  // <- Main brand color (light)
          400: "#829ab1",
          500: "#617394",  // <- Main brand color (medium)
          600: "#486581",
          700: "#334e68",
          800: "#243b53",
          900: "#102a43",  // <- Main brand color (dark) - used for dark sections
        },
        
        // Accent color (coral/red from logo)
        // This is used for: highlights, badges, special CTAs
        accent: "#E8706E",
        coral: "#E8706E",  // Alias for accent
        
        // ============================================
        // 🖤 TEXT & BACKGROUND COLORS
        // ============================================
        
        // Dark text color (dark brown)
        ink: "#3D2314",
        
        // Muted text color (for descriptions) - medium brown
        muted: "#5D4037",
        
        // Light backgrounds
        offwhite: "#3D2314",
        cream: "#3D2314",
      },
      fontFamily: {
        // ============================================
        // 🔤 FONTS - EDIT THESE
        // ============================================
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Source Sans 3'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};

export default config;
