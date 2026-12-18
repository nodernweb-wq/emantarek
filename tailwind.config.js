/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { page: "#f5f0e8", sand: "#eee6db", sand2: "#e6dccd", wine: "#6a1830", wine2: "#4c0f20", deep: "#3a0816", tan: "#c4a07c", ink: "#161012", mute: "#5d5256", edge: "#d9cfc1" },
      fontFamily: { sans: ["var(--f-sans)", "ui-sans-serif", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
