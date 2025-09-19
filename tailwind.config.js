/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 25% 15%)',
        text: 'hsl(220 15% 90%)',
        muted: 'hsl(220 15% 60%)',
        accent: 'hsl(160 60% 50%)',
        primary: 'hsl(220 60% 50%)',
        surface: 'hsl(220 25% 20%)',
        border: 'hsl(220 20% 25%)',
        success: 'hsl(120 60% 50%)',
        warning: 'hsl(45 100% 60%)',
        danger: 'hsl(0 60% 50%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 16px 32px hsla(0, 0%, 0%, 0.24)',
      },
    },
  },
  plugins: [],
}