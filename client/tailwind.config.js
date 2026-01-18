/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom EduManage Palette
        'edu-dark': "#0F2854",   
        'edu-royal': "#1C4D8D", 
        'edu-blue': "#4988C4",    
        'edu-light': "#BDE8F5",   
      },
    },
  },
  plugins: [],
}