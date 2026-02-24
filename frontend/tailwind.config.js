/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: "#22c55e",
          foreground: "#052e16",
        },
        background: "#0a0a0c",
        foreground: "#e1e1e3",
        muted: {
          DEFAULT: "#1f1f23",
          foreground: "#a1a1aa",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        border: "rgba(255, 255, 255, 0.05)",
      },
    },
  },
  plugins: [],
}
