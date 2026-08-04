/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          darkest: '#f8fafc',
          dark: '#f1f5f9',
          card: '#ffffff',
          elevated: '#ffffff',
          glass: 'rgba(255, 255, 255, 0.85)'
        },
        cyber: {
          blue: '#2563eb',
          cyan: '#0284c7',
          purple: '#7c3aed',
          pink: '#db2777',
          green: '#059669',
          yellow: '#d97706',
        }
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Fira Code', 'monospace'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'orbit': 'orbit 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'cyber-glow': 'cyberGlow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        cyberGlow: {
          '0%': { boxShadow: '0 0 15px rgba(2, 132, 199, 0.15)' },
          '100%': { boxShadow: '0 0 35px rgba(2, 132, 199, 0.35)' },
        }
      },
      backgroundImage: {
        'cyber-grid': 'radial-gradient(circle, rgba(2, 132, 199, 0.08) 1px, transparent 1px)',
        'hero-gradient': 'radial-gradient(ellipse at top, #f1f5f9 0%, #f8fafc 60%, #ffffff 100%)',
      }
    },
  },
  plugins: [],
};

