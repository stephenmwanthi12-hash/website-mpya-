export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          50: '#ecfdf7',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#22c55e',
          500: '#16a34a',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14281d',
        },
        teal: {
          50: '#eefff9',
          100: '#d0fae2',
          200: '#a8f3c7',
          300: '#7fe9b9',
          400: '#5dead6',
          500: '#20c8a6',
          600: '#17a981',
          700: '#0f9472',
          800: '#119490',
          900: '#0f3f2d',
        },
      },
    },
  },
  plugins: [],
}