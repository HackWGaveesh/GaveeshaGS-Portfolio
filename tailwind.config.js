/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        short: { raw: '(max-height: 800px)' },
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'fluid-sm': 'var(--text-fluid-sm)',
        'fluid-base': 'var(--text-fluid-base)',
        'fluid-lg': 'var(--text-fluid-lg)',
        'fluid-xl': 'var(--text-fluid-xl)',
        'fluid-2xl': 'var(--text-fluid-2xl)',
        'fluid-3xl': 'var(--text-fluid-3xl)',
        'fluid-4xl': 'var(--text-fluid-4xl)',
        'fluid-5xl': 'var(--text-fluid-5xl)',
        'fluid-6xl': 'var(--text-fluid-6xl)',
      },
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        'bg-elevated': 'rgb(var(--bg-elevated) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        'surface-strong': 'rgb(var(--surface-strong) / <alpha-value>)',
        foreground: 'rgb(var(--foreground) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        'muted-strong': 'rgb(var(--muted-strong) / <alpha-value>)',
        border: 'rgb(var(--border) / <alpha-value>)',
        'border-strong': 'rgb(var(--border-strong) / <alpha-value>)',
        accent: {
          DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
          soft: 'rgb(var(--accent-soft) / <alpha-value>)',
          strong: 'rgb(var(--accent-strong) / <alpha-value>)',
          secondary: 'rgb(var(--accent-secondary) / <alpha-value>)',
        },
        success: 'rgb(var(--success) / <alpha-value>)',
        warning: 'rgb(var(--warning) / <alpha-value>)',
        danger: 'rgb(var(--danger) / <alpha-value>)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 20px 50px -28px rgba(10, 28, 20, 0.28)',
        panel: '0 30px 80px -34px rgba(4, 18, 12, 0.45)',
        glow: '0 20px 70px -35px rgba(52, 211, 153, 0.45)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, rgba(var(--accent), 1), rgba(var(--accent-soft), 1), rgba(var(--accent-secondary), 1))',
        'surface-gradient': 'linear-gradient(180deg, rgba(var(--surface), 0.98), rgba(var(--surface-strong), 0.92))',
        'timeline-line': 'linear-gradient(180deg, rgba(var(--accent-soft), 0.95), rgba(var(--accent), 0.35), rgba(var(--accent-secondary), 0.7))',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translate3d(0, 30px, 0)' },
          '100%': { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        scaleIn: {
          '0%': { opacity: 0, transform: 'scale(0.95)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-200%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
        gradientShift: {
          '0%': { transform: 'translate3d(-3%, 0, 0) scale(1)' },
          '100%': { transform: 'translate3d(3%, -2%, 0) scale(1.08)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 rgba(52, 211, 153, 0.0)' },
          '50%': { boxShadow: '0 0 42px rgba(52, 211, 153, 0.28)' },
        },
        slideInLeft: {
          '0%': { opacity: 0, transform: 'translate3d(-36px, 0, 0)' },
          '100%': { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        },
        slideInRight: {
          '0%': { opacity: 0, transform: 'translate3d(36px, 0, 0)' },
          '100%': { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        },
        countUp: {
          '0%': { opacity: 0, transform: 'translate3d(0, 12px, 0)' },
          '100%': { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.55s ease-out both',
        'fade-in': 'fadeIn 0.45s ease-out both',
        'scale-in': 'scaleIn 0.45s ease-out both',
        shimmer: 'shimmer 4s linear infinite',
        float: 'float 5s ease-in-out infinite',
        aurora: 'gradientShift 18s ease-in-out infinite alternate',
        glow: 'pulseGlow 3.8s ease-in-out infinite',
        'slide-left': 'slideInLeft 0.55s ease-out both',
        'slide-right': 'slideInRight 0.55s ease-out both',
        'count-up': 'countUp 0.45s ease-out both',
      },
    },
  },
  plugins: [],
};
