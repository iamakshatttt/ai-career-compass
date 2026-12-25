/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gotham: {
          950: '#050608',
          900: '#090b10',
          850: '#0e121a',
          800: '#131823',
          700: '#1b2231',
          600: '#273043',
        },
        batgold: {
          300: '#fde047',
          400: '#facc15',
          500: '#f5c518',
          600: '#d4a60a',
          700: '#a37f08',
        },
        navy: {
          50: '#141924',
          100: '#1b2231',
          200: '#273043',
          300: '#475569',
          400: '#64748b',
          500: '#94a3b8',
          600: '#cbd5e1',
          700: '#e2e8f0',
          800: '#f1f5f9',
          900: '#f8fafc',
          950: '#06070a',
        },
        brand: {
          purple: '#f5c518',
          blue: '#eab308',
          sky: '#38bdf8',
          teal: '#2dd4bf',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.08)',
        elevated: '0 16px 40px -10px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(245, 197, 24, 0.14)',
        glow: '0 0 28px -4px rgba(245, 197, 24, 0.38)',
        'glow-sm': '0 0 16px -4px rgba(245, 197, 24, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-signal': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'fade-in': 'fade-in 0.25s ease-out both',
        'pulse-signal': 'pulse-signal 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
