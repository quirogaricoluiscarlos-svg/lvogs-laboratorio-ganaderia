/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta institucional LVOGS
        sena: {
          verde:   '#3B6D11',
          'verde-oscuro': '#27500A',
          'verde-claro':  '#EAF3DE',
          'verde-medio':  '#C0DD97',
        },
        lvogs: {
          tierra:  '#854F0B',
          'tierra-claro': '#FAEEDA',
          azul:    '#185FA5',
          'azul-claro':   '#E6F1FB',
          rojo:    '#A32D2D',
          'rojo-claro':   '#FCEBEB',
          gris:    '#5F5E5A',
          'gris-claro':   '#F1EFE8',
          bg:      '#fafaf8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-in-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'bounce-xp':  'bounceXP 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn:   { '0%': { opacity: '0' },           '100%': { opacity: '1' } },
        slideUp:  { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        bounceXP: { '0%': { transform: 'scale(0.5)', opacity: '0' }, '60%': { transform: 'scale(1.2)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.10)',
      }
    },
  },
  plugins: [],
}
