/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // 🎬 Base
        background: "#FFFFFF",
        foreground: "#0A0A0A",

        // 🌑 Dark sections
        dark: "#0A0A0A",
        light: "#FFFFFF",

        // 🎨 Neón
        neon: {
          pink: "#ff00cc",
          purple: "#7b2cff",
          blue: "#00e5ff",
        },
      },

      backgroundImage: {
        "neon-gradient":
          "linear-gradient(90deg, #ff00cc, #7b2cff, #00e5ff)",
      },

      boxShadow: {
        neon:
          "0 0 20px rgba(255,0,204,0.4), 0 0 40px rgba(0,229,255,0.3)",
      },

      blur: {
        xs: "2px",
      },

      animation: {
        glow: "glow 3s ease-in-out infinite alternate",
        float: "float 6s ease-in-out infinite",
      },

      keyframes: {
        glow: {
          "0%": {
            boxShadow:
              "0 0 10px rgba(255,0,204,0.3), 0 0 20px rgba(0,229,255,0.2)",
          },
          "100%": {
            boxShadow:
              "0 0 30px rgba(255,0,204,0.6), 0 0 60px rgba(0,229,255,0.4)",
          },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },

      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "serif"], // para LUMENT logo feel
      },
    },
  },

  plugins: [],
};