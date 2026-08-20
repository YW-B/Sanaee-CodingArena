/** @type {import('tailwindcss').Config} */
export default {
  // Enable dark mode via class strategy
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // ─── Golden Midnight Design System Tokens ───────────────────────────
      colors: {
        // Core brand palette (spec-defined shorthand tokens)
        midnight:     '#131313',   // Deep editorial dark grey background
        amberGold:    '#fcd34d',   // Glowing amber accent
        nileTeal:     '#007A78',   // Secondary success/brand teal
        royalPurple:  '#7c3aed',   // Highlight flourish

        // Full Stitch Material token surface system
        'on-secondary':                '#560068',
        'surface-dim':                 '#131313',
        'secondary-container':         '#8904a3',
        'surface-container-highest':   '#353534',
        'surface-tint':                '#eac33e',
        'on-tertiary-container':       '#5c5d65',
        'on-error':                    '#690005',
        'tertiary-fixed-dim':          '#c6c6cf',
        'on-primary-container':        '#715b00',
        'tertiary-fixed':              '#e2e1eb',
        'inverse-surface':             '#e5e2e1',
        'primary-container':           '#fcd34d',
        'outline-variant':             '#4d4635',
        'background':                  '#131313',
        'surface-container-lowest':    '#0e0e0e',
        'inverse-primary':             '#735c00',
        'inverse-on-surface':          '#313030',
        'error':                       '#ffb4ab',
        'on-error-container':          '#ffdad6',
        'secondary':                   '#f7adff',
        'on-tertiary-fixed':           '#1a1b22',
        'on-primary':                  '#3c2f00',
        'primary-fixed-dim':           '#eac33e',
        'secondary-fixed-dim':         '#f7adff',
        'secondary-fixed':             '#fed6ff',
        'surface-container':           '#201f1f',
        'on-primary-fixed':            '#231b00',
        'surface':                     '#131313',
        'primary-fixed':               '#ffe086',
        'surface-variant':             '#353534',
        'on-secondary-fixed':          '#350040',
        'surface-container-low':       '#1c1b1b',
        'error-container':             '#93000a',
        'primary':                     '#fff2d6',
        'on-secondary-container':      '#f5a7ff',
        'on-primary-fixed-variant':    '#574500',
        'surface-bright':              '#393939',
        'on-surface':                  '#e5e2e1',
        'outline':                     '#99907b',
        'tertiary-container':          '#d7d6e0',
        'tertiary':                    '#f3f2fc',
        'on-background':               '#e5e2e1',
        'on-tertiary':                 '#2f3037',
        'on-tertiary-fixed-variant':   '#45464e',
        'on-secondary-fixed-variant':  '#7a0092',
        'surface-container-high':      '#2a2a2a',
        'on-surface-variant':          '#d0c6ae',
      },

      // ─── Typography ──────────────────────────────────────────────────────
      fontFamily: {
        // Spec-required shorthand
        serif:  ['Playfair Display', 'serif'],
        sans:   ['Inter', 'system-ui', 'sans-serif'],
        // Stitch semantic role tokens
        'display-lg':          ['Playfair Display', 'serif'],
        'headline-lg':         ['Playfair Display', 'serif'],
        'headline-lg-mobile':  ['Playfair Display', 'serif'],
        'headline-md':         ['Playfair Display', 'serif'],
        'body-lg':             ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        'body-md':             ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        'label-sm':            ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        'data-mono':           ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },

      fontSize: {
        'display-lg':         ['48px', { lineHeight: '1.1',  letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg':        ['32px', { lineHeight: '1.2',  fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '1.2',  fontWeight: '600' }],
        'headline-md':        ['24px', { lineHeight: '1.3',  fontWeight: '500' }],
        'body-lg':            ['18px', { lineHeight: '1.6',  fontWeight: '400' }],
        'body-md':            ['16px', { lineHeight: '1.5',  fontWeight: '400' }],
        'label-sm':           ['13px', { lineHeight: '1',    letterSpacing: '0.05em', fontWeight: '600' }],
        'data-mono':          ['14px', { lineHeight: '1',    letterSpacing: '-0.01em', fontWeight: '500' }],
      },

      // ─── Geometry ────────────────────────────────────────────────────────
      borderRadius: {
        DEFAULT: '0.25rem',
        lg:      '0.5rem',
        xl:      '0.75rem',
        full:    '9999px',
      },

      spacing: {
        'margin-desktop':      '64px',
        'margin-mobile':       '16px',
        'container-padding':   '24px',
        gutter:                '16px',
        unit:                  '8px',
      },

      // ─── Animation ───────────────────────────────────────────────────────
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatAndPop: {
          '0%':   { transform: 'translate(0, 50px) scale(0.5)', opacity: '0' },
          '20%':  { opacity: '1' },
          '80%':  { opacity: '1' },
          '100%': { transform: 'translate(var(--tx, 0px), var(--ty, -120px)) scale(1.2)', opacity: '0' },
        },
        ambientPulse: {
          '0%, 100%': { opacity: '0.04' },
          '50%':      { opacity: '0.08' },
        },
      },
      animation: {
        'fade-in-up':   'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-pop':    'floatAndPop 8s infinite ease-in-out',
        'ambient':      'ambientPulse 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
