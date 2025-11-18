/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      textShadow: {
        sm: "0 1px 2px rgba(0, 0, 0, 0.5)",
        md: "0 2px 4px rgba(0, 0, 0, 0.5)",
        lg: "0 4px 8px rgba(0, 0, 0, 0.5)",
        xl: "0 8px 16px rgba(0, 0, 0, 0.5)",
        neon: "0 0 5px rgb(128, 255, 0), 0 0 10px rgb(128, 255, 0), 0 0 15px rgb(128, 255, 0), 0 0 20px rgb(128, 255, 0)",
        "neon-glow":
          "0 0 10px rgb(128, 255, 0), 0 0 20px rgb(128, 255, 0), 0 0 30px rgb(128, 255, 0), 0 0 40px rgb(128, 255, 0)",
        "wide-glow":
          "0 0 2px rgb(255, 0, 128), 0 0 4px rgb(255, 0, 128), 0 0 6px rgb(255, 0, 128), 0 0 8px rgb(255, 0, 128), 0 0 10px rgb(255, 0, 128), 0 0 12px rgb(255, 0, 128)",
      },
    },
  },
  plugins: [
    function ({ addUtilities, theme }) {
      const newUtilities = {
        ".text-shadow-sm": {
          textShadow: theme("textShadow.sm"),
        },
        ".text-shadow-md": {
          textShadow: theme("textShadow.md"),
        },
        ".text-shadow-lg": {
          textShadow: theme("textShadow.lg"),
        },
        ".text-shadow-xl": {
          textShadow: theme("textShadow.xl"),
        },
        ".text-shadow-neon": {
          textShadow: theme("textShadow.neon"),
        },
        ".text-shadow-neon-glow": {
          textShadow: theme("textShadow.neon-glow"),
        },
        ".text-shadow-wide-glow": {
          textShadow: theme("textShadow.wide-glow"),
        },
      };
      addUtilities(newUtilities);
    },
  ],
};
