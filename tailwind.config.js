/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        krevo: {
          orange: '#DF542B',
          orangeBright: '#F26438',
          black: '#0A090A',
          obsidian: '#121112',
          charcoal: '#1A1819',
          bone: '#F4F1EC',
          stone: '#9B958E',
        },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
