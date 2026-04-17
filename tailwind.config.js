/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          DEFAULT: '#006B54', // Emerald vibrante
          dark: '#004D3C',
          light: '#E6B2C1', // Ajuste para algo mais harmônico se necessário
        },
        'lavender': '#EBE8F4',
        'soft-pink': '#E68BA8',
        'sand': {
          DEFAULT: '#FCFBF7',
          deep: '#F3EFE9',
        },
        'graphite': '#4A4B6B', // Roxo profundo do site de referência para textos
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Lora', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
