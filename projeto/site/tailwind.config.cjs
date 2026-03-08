/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        heading: '#1A1A1A',
        body: '#333333',
        primary: '#9048F5',
        accent: '#FF5900',
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-card': '0 18px 45px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};

