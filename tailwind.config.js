/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // Blue 600
        header: '#1e293b',  // Slate 800
        background: '#f9fafb', // Gray 50
        // Legacy support (mapped to new palette or kept for transition)
        'brand-navy': '#1e293b', // Map to Header color
        'brand-pink': '#2563eb', // Map to Primary color
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
