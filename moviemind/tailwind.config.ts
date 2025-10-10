import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0B0C',
        surface: '#131316',
        border: '#232327',
        text: '#F2F2F5',
        muted: '#B6B6BD',
        accent: '#7AA2FF',
        error: '#FF6B6B',
        success: '#58D6A8'
      },
      borderRadius: {
        panel: '18px'
      },
      spacing: {
        18: '4.5rem'
      },
      transitionDuration: {
        120: '120ms',
        180: '180ms',
        300: '300ms'
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
