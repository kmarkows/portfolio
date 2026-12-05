/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Dark green, matching the right half of the logo iris
        forest: {
          50: '#eef6ef',
          100: '#d5ead8',
          200: '#aed5b4',
          300: '#8fcc9c',
          400: '#5fa36d',
          500: '#3f7f4c',
          600: '#2f653b',
          700: '#2a5a35',
          800: '#1f4128',
          900: '#16331d',
          950: '#0c1d10',
        },
        // Brown, matching the left half of the logo iris
        bark: {
          50: '#faf5ef',
          100: '#f2e6d6',
          200: '#e8c9a5',
          300: '#e0ad78',
          400: '#c98d55',
          500: '#b47c46',
          600: '#8f5f34',
          700: '#7a4e2a',
          800: '#5c3b22',
          900: '#4a2f1a',
          950: '#2a190e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
