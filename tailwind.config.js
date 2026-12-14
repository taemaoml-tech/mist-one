/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mist: {
          50: '#f4f7ff', 100: '#e9efff', 200: '#cddcff', 300: '#a7bfff', 400: '#7b97ff',
          500: '#4f6dff', 600: '#3a52e6', 700: '#2f42bf', 800: '#27378f', 900: '#1a2457',
        },
        violet: {
          50: '#f8f5ff', 100: '#efe9ff', 200: '#dccfff', 300: '#c1a8ff', 400: '#a277ff',
          500: '#7c4dff', 600: '#6a3de6', 700: '#5530b8', 800: '#402687', 900: '#2a1857',
        },
      },
      fontFamily: { sans: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'] },
      boxShadow: {
        soft: '0 10px 40px rgba(26,36,87,.08)',
        card: '0 8px 30px rgba(26,36,87,.06)',
        glow: '0 0 0 1px rgba(79,109,255,.12), 0 20px 60px rgba(79,109,255,.18)',
      },
    },
  },
  plugins: [],
}
