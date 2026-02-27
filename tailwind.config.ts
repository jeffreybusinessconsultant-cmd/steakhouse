import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
        greatVibes: ['var(--font-great-vibes)', 'cursive'],
      },
      colors: {
        background: {
          primary: '#0F0F0F',
          section: '#111111',
        },
        cream: '#F4F1EC',
        gold: '#C6A46C',
        muted: '#B8B8B8',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(198, 164, 108, 0.2)' },
          '100%': { boxShadow: '0 0 40px rgba(198, 164, 108, 0.4)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
