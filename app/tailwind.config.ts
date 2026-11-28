const config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)", muted: "var(--muted)", paper: "var(--background)", surface: "var(--surface)", card: "var(--card)",
        primary: "var(--primary)", "primary-pressed": "var(--primary-pressed)", success: "var(--success)", warning: "var(--warning)", danger: "var(--danger)", info: "var(--info)",
      },
      borderRadius: { card: "20px", button: "14px" },
      spacing: { "safe-bottom": "env(safe-area-inset-bottom)" },
      transitionDuration: { standard: "200ms", sheet: "320ms" },
    },
  },
  plugins: [],
};

export default config;
