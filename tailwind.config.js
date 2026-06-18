/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkbg: {
          950: '#070a13',
          900: '#0d111c',
          800: '#161b26',
          700: '#212836',
          600: '#2f384c',
        },
        cryptogreen: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        cryptored: {
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
        },
        cryptoglow: {
          emerald: 'rgba(16, 185, 129, 0.15)',
          indigo: 'rgba(99, 102, 241, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-emerald': 'glowEmerald 2s ease-in-out infinite alternate',
        'glow-indigo': 'glowIndigo 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glowEmerald: {
          '0%': { boxShadow: '0 0 4px rgba(16, 185, 129, 0.1), 0 0 8px rgba(16, 185, 129, 0.05)' },
          '100%': { boxShadow: '0 0 16px rgba(16, 185, 129, 0.4), 0 0 24px rgba(16, 185, 129, 0.2)' },
        },
        glowIndigo: {
          '0%': { boxShadow: '0 0 4px rgba(99, 102, 241, 0.1), 0 0 8px rgba(99, 102, 241, 0.05)' },
          '100%': { boxShadow: '0 0 16px rgba(99, 102, 241, 0.4), 0 0 24px rgba(99, 102, 241, 0.2)' },
        }
      }
    },
  },
  plugins: [],
}
