module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7fa',
          100: '#eef1f6',
          200: '#d7dde6',
          300: '#bfc9d5',
          400: '#95a6b8',
          500: '#6b829b',
          600: '#576679',
          700: '#3d4955',
          800: '#2b333c',
          900: '#181b1d'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}
