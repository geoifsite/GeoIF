const token = (nome) => `rgb(var(--${nome}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Tokens que mudam com o tema (definidos em index.css)
        bg: token('bg'),
        surface: token('surface'),
        raised: token('raised'),
        line: token('line'),
        ink: token('ink'),
        soft: token('soft'),
        accent: token('accent'),
        'accent-ink': token('accent-ink'),
        warm: token('warm'),
        // Paleta mineral fixa (hero, rodapé)
        mineral: '#0f1214',
        grafite: '#1d2326',
        ardosia: '#323b41',
        arenito: '#e6dac5',
        cristal: '#fbfaf7',
        verde: '#3f7a63',
        cobre: '#b8703f',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow) / 0.06), 0 4px 16px -6px rgb(var(--shadow) / 0.10)',
        lift: '0 2px 4px rgb(var(--shadow) / 0.08), 0 14px 32px -12px rgb(var(--shadow) / 0.22)',
      },
      maxWidth: { page: '76rem' },
    },
  },
  plugins: [],
};
