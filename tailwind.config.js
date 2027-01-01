/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        gallery: {
          bg: 'var(--gallery-bg)',
          wall: 'var(--gallery-wall)',
          plaster: 'var(--gallery-plaster)',
          oak: 'var(--gallery-oak)',
          'oak-dark': 'var(--gallery-oak-dark)',
          ink: 'var(--gallery-ink)',
          muted: 'var(--gallery-muted)',
          accent: 'var(--gallery-accent)',
          gold: 'var(--gallery-gold)',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(28, 25, 23, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
        'glass-lg': '0 24px 64px rgba(28, 25, 23, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.75)',
        frame: '0 18px 40px -12px rgba(28, 25, 23, 0.22), 0 4px 12px rgba(28, 25, 23, 0.08)',
      },
      backdropBlur: {
        museum: '20px',
      },
    },
  },
  plugins: [],
};
