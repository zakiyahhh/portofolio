/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        stoneEditorial: {
          light: '#F7F6F2',
          card: '#FFFFFF',
          subtle: '#EFECE6',
          dark: '#0B132B',
          darkCard: '#141F3D',
          darkSubtle: '#1C2B52',
        },
        slateInk: {
          DEFAULT: '#0B132B',
          muted: '#57606F',
          darkText: '#F1F5F9',
          darkMuted: '#9FB0D0',
        },
        terracotta: {
          DEFAULT: '#D97706',
          hover: '#B45309',
        },
      },
      boxShadow: {
        editorial: '0 10px 28px -12px rgba(20, 24, 31, 0.08)',
        editorialHover: '0 18px 36px -14px rgba(20, 24, 31, 0.14)',
      },
    },
  },
  plugins: [],
};