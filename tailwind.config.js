/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    {
      pattern: /(bg|text|border)-(cyan|emerald|amber|orange|rose|purple|blue|slate)-(400|500|600|700|800|900|950)/,
      variants: ['hover', 'group-hover', 'focus'],
    },
    {
      pattern: /(bg|border)-(cyan|emerald|amber|orange|rose|purple|blue|slate)-(400|500|950)\/(20|30|40|50|60|80)/,
    },
  ],
  theme: {
    screens: {
      xs: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        background: '#070b14',
        surface: {
          DEFAULT: '#0d1527',
          hover: '#131f38',
          border: '#1e293b',
        },
        cyber: {
          blue: '#0070f3',
          cyan: '#00f2fe',
          teal: '#05d5b3',
          purple: '#8a2be2',
          neon: '#4facfe',
          danger: '#ff3366',
          warning: '#f59e0b',
          success: '#10b981',
        },
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'cyber-glow': '0 0 25px -5px rgba(0, 242, 254, 0.3)',
        'cyber-glow-danger': '0 0 25px -5px rgba(255, 51, 102, 0.4)',
        'cyber-glow-purple': '0 0 25px -5px rgba(138, 43, 226, 0.35)',
        'cyber-card': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spin 25s linear infinite reverse',
        'radar-sweep': 'radar 4s linear infinite',
      },
      keyframes: {
        radar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
