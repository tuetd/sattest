/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        'edu-primary': '#5646ff',
        'edu-blue': '#0074ff',
        'edu-light-blue': '#008cff',
        'edu-green': '#00bf8f',
        'edu-pink': '#ff0079',
        'edu-purple': '#b300b6',
        'edu-orange': '#ff7247',
        'edu-blue-ultralight': 'rgba(0, 116, 255, 0.22)',
        'edu-green-ultralight': 'rgba(0, 191, 143, 0.22)',
        'edu-purple-ultralight': 'rgba(179, 0, 182, 0.22)',
        'edu-orange-ultralight': 'rgba(255, 114, 71, 0.22)',
        'edu-pink-ultralight': 'rgba(255, 0, 121, 0.22)',
        'edu-primary-ultralight': 'rgba(86, 70, 255, 0.22)',
        'edu-light-blue-ultralight': 'rgba(0, 140, 255, 0.22)',
        'edu-off-white': '#fdfeff',
        'edu-cream': '#fffef8',
        'edu-pearl': '#f8f9fa',
        'edu-card-white': 'rgba(255, 255, 255, 0.95)',
        'edu-cyan': '#06b6d4',
        'edu-gray': {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        }
      },
      animation: {
        'scroll': 'scroll 40s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}