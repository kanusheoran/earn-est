/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FFFDF9', // unified warm white matching landing page
          100: '#FFFDF9',
          200: '#FFF0F3', // soft rose blush tint
          300: '#FFE4E8',
        },
        lavender: {
          50: '#FAF5FF',
          100: '#F3E8FF', // exact landing page lilac
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
        },
        plum: {
          50: '#FFF0F3',
          100: '#FFE4E8',
          200: '#FECDD6',
          300: '#FDA4B6',
          400: '#FB7191',
          500: '#FF3366', // primary energetic brand accent from landing page
          600: '#E62E5C',
          700: '#BE185D',
          800: '#9D174D',
          900: '#0F172A',
        },
        forest: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          400: '#34D399',
          500: '#10B981', // crisp emerald green for verified payouts & safeguards
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#0F172A',
        },
        sage: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#D1FAE5',
          300: '#A7F3D0',
          400: '#6EE7B7',
          500: '#10B981',
        },
        terracotta: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          400: '#FB923C',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
        },
        peach: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#F59E0B',
        },
        mutedYellow: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#F59E0B',
        },
        citron: {
          300: '#FDE68A',
          400: '#FF3366',
          500: '#E62E5C',
        },
        charcoal: {
          900: '#0F172A', // unified midnight slate ink matching landing page
          800: '#1E293B',
          700: '#334155',
        },
        mutedGray: {
          DEFAULT: '#475569',
          light: '#64748B',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Bricolage Grotesque"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        handwriting: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '14px',
        '2xl': '18px',
        '3xl': '24px',
        '4xl': '32px',
        'organic': '48px 24px 48px 24px',
      },
      boxShadow: {
        'soft': '0 2px 10px -2px rgba(15, 23, 42, 0.05), 0 1px 3px -1px rgba(15, 23, 42, 0.03)',
        'soft-lg': '0 12px 32px -6px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)',
        'card': '0 2px 8px 0 rgba(15, 23, 42, 0.05), 0 1px 3px 0 rgba(15, 23, 42, 0.03)',
        'float': '0 16px 40px -8px rgba(255, 51, 102, 0.14), 0 6px 16px -4px rgba(15, 23, 42, 0.08)',
      },
      animation: {
        'spin-slow': 'spin 25s linear infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
