/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142B4A',
          50: '#EEF2F7',
          100: '#D5DFEC',
          200: '#ABC0D9',
          600: '#1D3E6A',
          700: '#142B4A',
          800: '#0F2139',
          900: '#091526',
        },
        royal: {
          DEFAULT: '#2864DC',
          50: '#EDF3FD',
          100: '#D6E4FB',
          500: '#2864DC',
          600: '#1F52BD',
          700: '#184096',
        },
        teal: {
          DEFAULT: '#13B8A6',
          50: '#E9FAF8',
          100: '#CCF3EE',
          500: '#13B8A6',
          600: '#0E9486',
          700: '#0B7469',
        },
        surface: '#F5F7FA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(20, 43, 74, 0.06), 0 6px 16px rgba(20, 43, 74, 0.04)',
        'card-hover': '0 4px 12px rgba(20, 43, 74, 0.08), 0 12px 28px rgba(20, 43, 74, 0.06)',
        idcard: '0 20px 50px -12px rgba(20, 43, 74, 0.22)',
      },
    },
  },
  plugins: [],
}
