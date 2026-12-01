import type { Config } from "tailwindcss";

export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FBF5EE",
        surface: "#FFFDF9",
        ink: "#4A3A33",
        "ink-muted": "#5C4A42",
        gold: "#C2A061",
        lavender: "#9C8BC4",
        "lavender-deep": "#5E5080",
        sage: "#8FA58A",
        dusty: "#F3DCD6",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Nunito Sans"', "system-ui", "sans-serif"],
      },
      aspectRatio: {
        product: "4 / 5",
      },
    },
  },
  plugins: [],
} satisfies Config;
