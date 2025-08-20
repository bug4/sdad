/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'matrix-green': '#00FF41',
        'terminal-gold': '#FFD700',
        'divine-gold': '#FFA500',
        'sacred-yellow': '#FFBF00',
      },
      fontFamily: {
        'mono': ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow': '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
        'glow-sm': '0 0 3px currentColor, 0 0 6px currentColor',
        'glow-lg': '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
      },
      textShadow: {
        'glow': '0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor',
      }
    },
  },
  plugins: [],
};