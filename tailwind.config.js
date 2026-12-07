/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F5F0',
        sand: '#EFECE4',
        charcoal: '#1C1B18',
        muted: '#646057',
        pastel: {
          green: '#E5ECE3',
          blue: '#E4ECF2',
          pink: '#F2E4E4',
          beige: '#EFE9DF',
        },
        sec: {
          emerald: '#1F5E4B',
          slate: '#2E4359',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        editorial: '0 22px 50px -24px rgba(28, 27, 24, 0.16)',
        card: '0 14px 36px -20px rgba(28, 27, 24, 0.14)',
      },
    },
  },
  plugins: [],
};
