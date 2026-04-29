module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./app/**/*.{js,jsx}"] ,
  theme: {
    extend: {
      colors: {
        deepblue: '#07102a',
        neon: '#48e5ff'
      },
      boxShadow: {
        'neon-lg': '0 6px 30px rgba(72,229,255,0.12), 0 0 12px rgba(72,229,255,0.08)'
      }
    }
  },
  plugins: [],
}
