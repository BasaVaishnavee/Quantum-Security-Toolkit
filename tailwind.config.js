/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#050816',
          primary: '#3B82F6', // Primary #3B82F6
          secondary: '#8B5CF6', // Secondary #8B5CF6
          accent: '#22D3EE', // Accent #22D3EE
          dark: '#0a0f24',
          card: 'rgba(13, 21, 39, 0.45)',
          border: 'rgba(59, 130, 246, 0.15)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 15px rgba(34, 211, 238, 0.4)',
        'purple-glow': '0 0 15px rgba(139, 92, 246, 0.4)',
        'blue-glow': '0 0 15px rgba(59, 130, 246, 0.4)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-cyan': 'glow-cyan 2s infinite alternate',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        'glow-cyan': {
          '0%': { boxShadow: '0 0 5px rgba(34, 211, 238, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(34, 211, 238, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
