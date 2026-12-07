/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05080F',
        panel: '#0B1220',
        cyber: {
          50: '#ECFFF6',
          100: '#D1FFEA',
          200: '#A6FFD7',
          300: '#64FFBD',
          400: '#22FF9E',
          500: '#00E588',
          600: '#00BD6E',
          700: '#059659',
          800: '#087549',
          900: '#095F3D',
        },
        neon: {
          cyan: '#00E5FF',
          amber: '#F59E0B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        cyber: '0 0 32px -8px rgba(0, 229, 136, 0.35), 0 18px 45px -18px rgba(0, 0, 0, 0.85)',
        'cyber-sm': '0 0 18px -6px rgba(0, 229, 136, 0.3)',
        'cyan-sm': '0 0 18px -6px rgba(0, 229, 255, 0.35)',
      },
    },
  },
  plugins: [],
};
