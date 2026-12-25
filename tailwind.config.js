const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Values for light and dark live in src/index.css
      colors: {
        paper: token('paper'),
        card: token('card'),
        ink: token('ink'),
        muted: token('muted'),
        line: token('line'),
        amber: token('amber'),
        accent: token('accent'),
        chart: token('chart'),
        danger: token('danger'),
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
