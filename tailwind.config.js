export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        foreground: "var(--color-foreground)",
        "muted-foreground": "var(--color-muted-foreground)",
        surface: "var(--color-surface)",
        primary: "var(--color-primary)",
      },
    },
  },
  plugins: [],
}