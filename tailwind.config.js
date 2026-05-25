/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'luxury-serif': ['"Playfair Display"', 'serif'],
        'luxury-sans': ['"Plus Jakarta Sans"', 'sans-serif'],
        'sans': ['"Inter"', 'sans-serif'],
      },
      colors: {
        luxury: {
          blue: {
            DEFAULT: '#0F4C81',
            light: '#2563EB',
            dark: '#0A3356'
          },
          orange: {
            DEFAULT: '#FF7A00',
            light: '#FF9533'
          },
          emerald: '#10B981',
        }
      },
      scale: {
        '102': '1.02',
      },
      animation: {
        'pulse-soft': 'pulseSoft 8s ease-in-out infinite',
        'float-delicate': 'floatDelicate 5s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'shine-hover': 'shineHoverEffect 1.5s infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(1.1)' },
        },
        floatDelicate: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(0.5deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shineHoverEffect: {
          '0%': { left: '-100%' },
          '50%, 100%': { left: '100%' },
        }
      }
    },
  },
  plugins: [],
}
