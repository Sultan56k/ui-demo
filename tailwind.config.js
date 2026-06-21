/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          900: "#0a0a0f",
          800: "#0e0e16",
          700: "#14141f",
          600: "#1b1b2a",
        },
        accent: {
          violet: "#7c5cff",
          blue: "#3b82f6",
          cyan: "#22d3ee",
          green: "#34d399",
          pink: "#f472b6",
          amber: "#fbbf24",
        },
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(124,92,255,0.45)",
        card: "0 8px 32px -12px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 0%, rgba(124,92,255,0.18), transparent 40%), radial-gradient(circle at 90% 10%, rgba(34,211,238,0.12), transparent 40%)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
      },
    },
  },
  plugins: [],
};
