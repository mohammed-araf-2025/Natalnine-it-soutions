/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#ffffff',
        ink: {
          DEFAULT: '#0a0a0a',
          primary: '#0a0a0a',
          secondary: '#1e2544',
          muted: '#6b7385',
          subtle: '#8b8b8b',
          faint: '#b3b9ca',
        },
        brand: {
          purple: '#7c1be2',      // Signature Natal Nine Logo Vibrant Purple
          purpleDark: '#6713be',  // Deep logo gradient shade
          purpleLight: '#9333ea', // Bright logo gradient accent
          purpleSoft: '#f3e8ff',  // Soft brand tint
          purpleGlow: 'rgba(124, 27, 226, 0.25)',
        },
        wild: {
          neon: '#7c1be2',        // Mapped to brand logo purple
          neonHover: '#6713be',
          dark: '#0a0a0a',
          navy: '#1e2544',
          sand: '#f6d36d',
          red: '#e0492a',
          line: 'rgba(10, 10, 10, 0.12)',
          line2: 'rgba(10, 10, 10, 0.06)',
          panel: '#fafafa',
          panelDark: '#12151f',
        },
        background: '#ffffff',
        dominant: '#7c1be2',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['"SFMono-Regular"', 'JetBrains Mono', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: {
        '1440': '1440px',
        'readw': '34ch',
      },
      borderRadius: {
        'wild-sm': '4px',
        'wild': '6px',
        'wild-lg': '12px',
        'wild-pill': '9999px',
        'azure-sm': '4px',
        'azure-md': '6px',
        'azure-lg': '8px',
        'azure-xl': '12px',
      },
      boxShadow: {
        'wild-sm': '0 1px 2px rgba(10, 10, 10, 0.04)',
        'wild-card': '0 2px 10px rgba(10, 10, 10, 0.04)',
        'wild-hover': '0 12px 30px -4px rgba(124, 27, 226, 0.12)',
        'brand-btn': '0 4px 14px rgba(124, 27, 226, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
