/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        work: '#ef4444',
        shortBreak: '#22c55e',
        longBreak: '#3b82f6',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
    },
  },
  safelist: [
    'stroke-work',
    'stroke-shortBreak',
    'stroke-longBreak',
    'text-work',
    'text-shortBreak',
    'text-longBreak',
    'bg-work',
    'bg-shortBreak',
    'bg-longBreak',
    'border-work',
    'border-shortBreak',
    'border-longBreak',
  ],
  plugins: [],
}
