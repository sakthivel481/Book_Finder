
module.exports = {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        glow: {
          DEFAULT: '#7c3aed',
          50: '#f5f3ff'
        }
      },
      boxShadow: {
        glow: '0 8px 30px rgba(124,58,237,0.25)'
      }
    }
  },
  plugins: [],
}
