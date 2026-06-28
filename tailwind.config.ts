import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FDF8F5',
        blush: '#F9EDE8',
        rose: '#D4847A',
        'rose-dark': '#B5635A',
        'rose-light': '#EAB5AF',
        mauve: '#C4A0A0',
        deep: '#2D1B1B',
        grey: '#7A6E6E',
        light: '#EDE5E5',
      },
      fontFamily: {
        cormorant: ['var(--font-cormorant)', 'serif'],
        dm: ['var(--font-dm-sans)', 'sans-serif'],
        'dm-serif': ['var(--font-dm-serif)', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
