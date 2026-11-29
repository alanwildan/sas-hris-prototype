module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ocean: { 950: '#0b1c2b', 900: '#10283b', 800: '#183b52', 700: '#20536a', 600: '#28778a' },
        seafoam: { 50: '#effaf7', 100: '#d9f3eb', 500: '#2aa88a', 600: '#218b74' }
      },
      boxShadow: { card: '0 2px 10px rgba(16, 40, 59, .04)' }
    }
  },
  plugins: []
};
