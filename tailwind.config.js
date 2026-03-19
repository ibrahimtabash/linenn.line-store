// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: ["./*.html", "./src/**/*.js"],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// };
module.exports = {
  theme: {
    extend: {
      colors: {
        "linenn-white": "hsl(30, 33%, 98%)", // Example: pulling from your :root background
        "linenn-black": "hsl(240, 10%, 3.9%)", // foreground
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        playfair: ["Playfair Display", "serif"],
        // cormorant: ["Cormorant Garamond", "serif"],
        // cairo: ["Cairo", "sans-serif"],
      },
    },
  },
  plugins: [],
};

// tailwind.config.js
// tailwind.config.js
// tailwind.config.js
