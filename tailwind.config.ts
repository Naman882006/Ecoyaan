import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './context/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefbf6',
          100: '#d2f4e3',
          500: '#2f9e63',
          700: '#206c45'
        }
      },
      keyframes: {
        pulseIn: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        }
      },
      animation: {
        pulseIn: 'pulseIn 400ms ease-out'
      }
    }
  },
  plugins: []
};

export default config;
