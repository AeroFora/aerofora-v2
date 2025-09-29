/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Refined Aesthetic - Sophisticated Neutrals (90% of interface)
        'paper-white': '#FEFEFE',
        'warm-white': '#F8F7F4',
        'soft-cream': '#F2F0EB',
        'refined-gray': '#E5E3DE',
        
        // Text Hierarchy
        'ink-black': '#1A1A1A',
        'charcoal': '#4A4A4A',
        'warm-gray': '#757575',
        
        // Sophisticated Accent
        'slate-sophisticated': '#6B7280',
        
        // Strategic Color Moments (10% of interface)
        'coastal-terracotta': '#B8896B',
        'sage-accent': '#8B9A7A',
        'warm-stone': '#A39081',
        'gold': '#D4AF37',  // Executive tier accent
        
        // Status Colors - Sophisticated Versions
        'success-sage': '#6B8565',
        'warning-amber': '#D4953A',
        'error-burgundy': '#A24A4A',
        
        // AeroFora Brand Colors (updated to refined versions)
        'aerofora': {
          'cream': '#F2F0EB',       // soft-cream
          'beige': '#E5E3DE',        // refined-gray
          'terracotta': '#B8896B',   // coastal-terracotta
          'warm-brown': '#A39081',   // warm-stone
          'black': '#1A1A1A',        // ink-black
          'charcoal': '#4A4A4A',     // charcoal
          'slate-blue': '#6B7280',   // slate-sophisticated
        },
        
        // Legacy mappings for compatibility
        'terracotta': '#B8896B',
        'terracotta-dark': '#A67C5E',
        'terracotta-light': '#C89A7B',
        'cream': '#F2F0EB',
        'cream-dark': '#E5E3DE',
        'slate-blue': '#6B7280',
        'slate-blue-dark': '#5B6270',
        'olive-green': '#8B9A7A',
        'olive-green-light': '#9BAA8A',
        'warm-brown': '#4A4A4A',
        'warm-brown-light': '#757575',
        
        // Token Status Colors
        'token-abundant': '#6B8565',
        'token-normal': '#6B7280',
        'token-caution': '#D4953A',
        'token-critical': '#A24A4A',
      },
      spacing: {
        'intimate': '8px',
        'comfortable': '16px',
        'generous': '32px',
        'luxurious': '64px',
        'palatial': '128px',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'heading': ['Playfair Display', 'serif'],
        'body': ['Open Sans', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        slideIn: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideOut: {
          '0%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(-20px)' }
        },
        bounce: {
          '0%, 60%, 100%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-10px)' }
        },
        loading: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' }
        }
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-out': 'slideOut 0.3s ease-in',
        'bounce': 'bounce 1.4s infinite',
        'loading': 'loading 1.5s infinite'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}