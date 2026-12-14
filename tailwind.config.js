/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0866FF',
          cyan: '#20D4F2',
          purple: '#812BFF',
          dark: '#101B45',
          gray: '#F5F7FB',
        },
        mist: {
          50: '#f5f7fb', 100: '#eef3ff', 200: '#dbe8ff', 300: '#b9d1ff', 400: '#6fa0ff',
          500: '#0866FF', 600: '#0757d6', 700: '#0647ad', 800: '#0b3680', 900: '#101B45',
        },
        violet: {
          50: '#faf7ff', 100: '#f2ebff', 200: '#e3d3ff', 300: '#caa9ff', 400: '#a86bff',
          500: '#812BFF', 600: '#6f1fe0', 700: '#5a19b8', 800: '#44158a', 900: '#2d0f5c',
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
