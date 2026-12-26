/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: { colors: {
    copper: { 200: '#f5d9bf', 300: '#e5b790', 400: '#c88a5d', 500: '#98502e', 600: '#793b20', 700: '#5c2c18' },
    clay: { 200: '#edd7c8', 300: '#dca88e', 400: '#c48666', 500: '#934b39', 600: '#713629', 700: '#54271e' },
    sand: { 200: '#f5e8d1', 300: '#ecd2a8', 400: '#d6ae77', 500: '#b58a54', 600: '#8b673c', 700: '#65492c' },
  } } },
  plugins: [],
};
