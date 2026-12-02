/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#f6e2b5', //baige
          // DEFAULT: '#ebf2fa', //light blue
          dark: '#3b3b3b',
        },
        surface: {
          DEFAULT: '#f6e2b5', //baige
          // DEFAULT: '#ebf2fa', // light blue
          dark: '#212121',
        },
        surfaceHover: {
          DEFAULT: '#ebf2fa',
          dark: '#525252',
        },
        border: {
          DEFAULT: '#2a2a2a',
          dark: '#ebf2fa',
        },
        primary: {
          DEFAULT: '#7c5c3a', //brown
          // DEFAULT: '#14467b', //blue
          dark: '#ffffff', //white
        },
        secondary: {
          DEFAULT: '#7c5c3a', //brown
          // DEFAULT: '#14467b', //blue
          dark: '#ffffff', //white
        },
        accent: {
          DEFAULT: '#7c5c3a', //brown
          // DEFAULT: '#818cf8', //blue
          dark: '#818cf8', //blue
        },
        accentHover: {
          DEFAULT: '#7c5c3a', //brown
          // DEFAULT: '#818cf8', //blue
          dark: '#6366f1', //blue

        },
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        visby: ['Visby CF', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
        cardHover: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
        cardDark: '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        cardHoverDark: '0 10px 15px -3px rgba(0,0,0,0.5), 0 4px 6px -2px rgba(0,0,0,0.4)',
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
      },
    },
  },
  plugins: [],
}
