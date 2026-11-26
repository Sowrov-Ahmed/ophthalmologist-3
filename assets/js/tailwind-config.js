/* FROZEN SHARED FILE — do not edit. Tailwind theme tokens for every page. */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#1E3A6D', 900: '#14284D', 800: '#193263', 700: '#274A87', 100: '#D7E2F2' },
        cyan: { DEFAULT: '#00C4DF', 600: '#00A6BF', 700: '#008CA3', 50: '#E0F9FD', 100: '#B8F0F8' },
        ice: { DEFAULT: '#F4F8FB', 2: '#E7EFF6' },
        copy: '#4A5568',
        line: '#DCE6EF'
      },
      fontFamily: {
        heading: ['Quicksand', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"Fira Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 2px 6px rgba(30,58,109,0.06), 0 16px 36px -18px rgba(30,58,109,0.28)',
        lift: '0 4px 10px rgba(30,58,109,0.08), 0 28px 50px -22px rgba(30,58,109,0.42)',
        cyan: '0 14px 30px -12px rgba(0,196,223,0.65)'
      },
      backgroundImage: {
        'navy-gradient': 'linear-gradient(135deg, #14284D 0%, #1E3A6D 55%, #274A87 100%)',
        'cyan-gradient': 'linear-gradient(135deg, #00C4DF 0%, #36D9EE 100%)',
        'plus-dark': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44'%3E%3Cpath d='M22 15v14M15 22h14' stroke='%23ffffff' stroke-opacity='.07' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E\")",
        'plus-light': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44'%3E%3Cpath d='M22 15v14M15 22h14' stroke='%231E3A6D' stroke-opacity='.06' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E\")"
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        marqueeRev: { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        pulseRing: { '0%': { transform: 'scale(0.9)', opacity: '0.6' }, '100%': { transform: 'scale(1.8)', opacity: '0' } },
        shine: { '0%': { transform: 'translateX(-130%)' }, '100%': { transform: 'translateX(230%)' } },
        drawLine: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        blink: { '0%,92%,100%': { transform: 'scaleY(1)' }, '96%': { transform: 'scaleY(0.1)' } }
      },
      animation: {
        float: 'float 6s ease-in-out infinite', 'fade-up': 'fadeUp 0.8s ease-out both', 'fade-in': 'fadeIn 0.8s ease-out both',
        marquee: 'marquee 45s linear infinite', 'marquee-rev': 'marqueeRev 50s linear infinite',
        'pulse-ring': 'pulseRing 2.4s ease-out infinite', shine: 'shine 3.4s ease-in-out infinite',
        'draw-line': 'drawLine 1.2s ease-out both', 'spin-slow': 'spinSlow 30s linear infinite', blink: 'blink 6s ease-in-out infinite'
      }
    }
  },
  plugins: [function (api) { api.addVariant('dk', '.dk &'); }]
};
