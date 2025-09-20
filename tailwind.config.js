/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(215, 20%, 98%)',
        'accent': 'hsl(160, 70%, 45%)',
        'primary': 'hsl(220, 80%, 50%)',
        'surface': 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(215, 20%, 15%)',
        'text-secondary': 'hsl(215, 20%, 40%)'
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px'
      },
      boxShadow: {
        'sm': '0 1px 4px hsla(215, 20%, 10%, 0.08)',
        'md': '0 8px 24px hsla(215, 20%, 10%, 0.12)'
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading1': ['2.25rem', { lineHeight: '1.2', fontWeight: '600' }],
        'heading2': ['1.875rem', { lineHeight: '1.2', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.75', fontWeight: '400' }],
        'label': ['0.875rem', { fontWeight: '500' }]
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
        'scale-in': 'scaleIn 150ms cubic-bezier(0.22,1,0.36,1)'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        }
      }
    },
  },
  plugins: [],
}