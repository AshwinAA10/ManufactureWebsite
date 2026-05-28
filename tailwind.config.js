/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0A1628",
        steel: "#2D3A4A",
        frost: "#F5F7FA",
        ember: "#F97316",
        panel: "#1A2535",
        ink: "#060E1A",
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        industrial: "0 24px 80px rgba(0, 0, 0, 0.28)",
        ember: "0 18px 45px rgba(249, 115, 22, 0.24)",
      },
      backgroundImage: {
        blueprint:
          "linear-gradient(rgba(245,247,250,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(245,247,250,0.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
