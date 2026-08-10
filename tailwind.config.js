/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          primary: '#1E3A5F',
          'primary-hover': '#162c48',
          'primary-light': '#2b4d7c',
          secondary: '#FFFFFF',
          accent: '#22C55E',
          'accent-hover': '#16a34a',
          warning: '#F59E0B',
          'warning-hover': '#d97706',
          danger: '#EF4444',
          'danger-hover': '#dc2626',
          bg: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          'text-main': '#0F172A',
          'text-muted': '#64748B',
          'text-subtle': '#94A3B8',
          badgeGray: '#F1F5F9',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        dropdown: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        card: '8px',
        input: '8px',
        btn: '6px',
        badge: '4px',
      },
      spacing: {
        sidebar: '260px',
        topbar: '64px',
      }
    },
  },
  plugins: [],
}
