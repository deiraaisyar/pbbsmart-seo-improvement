/** @type {import('tailwindcss').Config} */
module.exports = {
  // main.js toggles utility classes at runtime, so it must be scanned too.
  content: ['./index.html', ...require('./scripts/pages.json').map((d) => `./${d}/index.html`), './src/main.js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontWeight: {
        400: '400',
        500: '500',
        600: '600',
        700: '700',
        800: '800',
      },
      colors: {
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        'paper-2': 'rgb(var(--c-paper-2) / <alpha-value>)',
        card: 'rgb(var(--c-card) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        'ink-soft': 'rgb(var(--c-ink-soft) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        'line-strong': 'rgb(var(--c-line-strong) / <alpha-value>)',
        green: 'rgb(var(--c-green) / <alpha-value>)',
        'green-deep': 'rgb(var(--c-green-deep) / <alpha-value>)',
        'green-soft': 'rgb(var(--c-green-soft) / <alpha-value>)',
        'on-green': 'rgb(var(--c-on-green) / <alpha-value>)',
        blue: 'rgb(var(--c-blue) / <alpha-value>)',
        'blue-soft': 'rgb(var(--c-blue-soft) / <alpha-value>)',
        rust: 'rgb(var(--c-rust) / <alpha-value>)',
        'rust-soft': 'rgb(var(--c-rust-soft) / <alpha-value>)',
        gold: 'rgb(var(--c-gold) / <alpha-value>)',
      },
      boxShadow: {
        plot: '0 40px 80px -30px rgb(var(--c-ink) / 0.45)',
        glow: '0 0 28px -2px rgb(var(--c-green) / 0.45)',
      },
    },
  },
};
