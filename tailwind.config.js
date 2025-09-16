/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 20% 98%)',
        accent: 'hsl(140 60% 50%)',
        primary: 'hsl(220 87% 60%)',
        surface: 'hsl(220 20% 100%)',
        'text-primary': 'hsl(220 20% 10%)',
        'text-secondary': 'hsl(220 20% 30%)',
        dark: {
          bg: 'hsl(220 20% 8%)',
          surface: 'hsl(220 20% 12%)',
          'surface-hover': 'hsl(220 20% 16%)',
          border: 'hsl(220 20% 20%)',
          text: 'hsl(220 20% 90%)',
          'text-secondary': 'hsl(220 20% 70%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 20%, 10%, 0.10)',
        'modal': '0 12px 32px hsla(220, 20%, 10%, 0.20)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}