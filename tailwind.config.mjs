/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  // Clases de fundaciones: siempre disponibles aunque aún ningún componente las use
  safelist: [
    'section-title',
    'chapter',
    'chapter--alt',
    'cta',
    'cta--lg',
    'cta--ghost',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta CH Polarizados
        brand: {
          black:  '#0A0A0A',
          dark:   '#111111',
          card:   '#1A1A1A',
          border: '#2A2A2A',
          red:    '#C5002C',
          'red-hover': '#E0003A',
          light:  '#F5F5F5',
          glow:   'rgba(197,0,44,0.25)',
          smoke:  '#1F1F22',
          // Texto de acento y grises con contraste AA (ratios medidos WCAG):
          //   red-text #FF4D6D -> 6.16 sobre #0A0A0A, 5.88 sobre #111, 5.42 sobre #1A1A1A
          //   muted    #A1A1AA -> 7.72 sobre #0A0A0A, 7.37 sobre #111, 6.79 sobre #1A1A1A
          //   subtle   #8A8A93 -> 5.79 sobre #0A0A0A, 5.52 sobre #111, 5.09 sobre #1A1A1A
          // El rojo de marca #C5002C (3.1:1) queda solo para botones, fondos y filetes.
          'red-text': '#FF4D6D',
          muted:  '#A1A1AA',
          subtle: '#8A8A93',
          alt:    '#0D0D0F', // fondo de capítulo alterno (.chapter--alt)
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Archivo Ancha', 'Montserrat', 'system-ui', 'sans-serif'],
        numeric: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(.16,1,.3,1)',
      },
      transitionDuration: {
        900: '900ms',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
