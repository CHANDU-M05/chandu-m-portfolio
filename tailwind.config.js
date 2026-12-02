/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--accent-color)',
        primaryHover: 'var(--accent-color-hover)',
        primaryGlow: 'var(--accent-glow)',
        bgPrimary: 'var(--bg-primary)',
        bgSurface: 'var(--bg-surface)',
        bgElevated: 'var(--bg-elevated)',
        textPrimary: 'var(--text-primary)',
        textSecondary: 'var(--text-secondary)',
        borderSubtle: 'var(--border-color)',
        borderAccent: 'var(--border-accent)',
        background: '#050505',
        accent: '#FF2A2A',
        secondary: '#8B0000',
        cardBg: 'rgba(15, 15, 15, 0.7)',
        cardBorder: 'rgba(255, 42, 42, 0.2)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 42, 42, 0.2)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 42, 42, 0.6)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
