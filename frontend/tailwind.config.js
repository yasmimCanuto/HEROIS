/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        heading: ['Cinzel', 'serif'],
        body: ['"DM Mono"', 'monospace']
      },
      colors: {
        abyss: '#0a0a0f',
        obsidian: '#12121a',
        slate: '#1a1a28',
        storm: '#252538',
        ember: '#c9a84c',
        'ember-bright': '#e8c547',
        'ember-dim': '#8a7234',
        blood: '#a83232',
        venom: '#32a852',
        frost: '#3287a8',
        parchment: '#f0e8d4',
        ash: '#8a8598'
      },
      boxShadow: {
        glow: '0 0 20px rgba(201,168,76,0.15)',
        'glow-lg': '0 0 40px rgba(201,168,76,0.2)'
      }
    }
  },
  plugins: []
};