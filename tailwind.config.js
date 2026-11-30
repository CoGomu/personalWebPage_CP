/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#ebf2fa',
          // dark: '#1a1a1a',
          // dark: '#212121',
          dark: '#3b3b3b',
        },
        surface: {
          DEFAULT: '#ebf2fa',
          // dark: '#1a1a1a',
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
          DEFAULT: '#14467b',
          dark: '#ffffff',
        },
        secondary: {
          DEFAULT: '#14467b',
          dark: '#ffffff',
        },
        accent: '#818cf8',
        accentHover: '#6366f1',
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
