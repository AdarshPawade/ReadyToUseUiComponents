/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: 'var(--bg-page)',
        card: 'var(--bg-surface)',
        elevated: 'var(--bg-surface-elevated)',
        codeblock: 'var(--bg-code)',
        subtle: 'var(--border-subtle)',
        strong: 'var(--border-strong)',
        ink: 'var(--text-primary)',
        muted: 'var(--text-muted)',
        brand: {
          primary: 'var(--accent-primary)',
          hover: 'var(--accent-primary-hover)',
          fg: 'var(--accent-primary-fg)',
          accent: 'var(--accent-secondary)',
          accentFg: 'var(--accent-secondary-fg)',
        },
        semantic: {
          success: 'var(--status-success)',
          warning: 'var(--status-warning)',
          error: 'var(--status-error)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}
