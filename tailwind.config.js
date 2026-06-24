function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgb(var(${variableName}) / ${opacityValue})`
    }
    return `rgb(var(${variableName}))`
  }
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'ink': withOpacity('--color-bg-900'),
        'ink-900': withOpacity('--color-bg-900'),
        'ink-800': withOpacity('--color-bg-800'),
        'ink-700': withOpacity('--color-bg-700'),
        'ink-600': withOpacity('--color-bg-600'),
        'ink-500': withOpacity('--color-bg-500'),
        
        'mist': withOpacity('--color-text'),
        'mist-dim': withOpacity('--color-text-dim'),
        'mist-faint': withOpacity('--color-text-faint'),
        
        'violet': withOpacity('--color-accent-violet'),
        'violet-soft': withOpacity('--color-accent-violet-soft'),
        
        'magenta': '#EC4899',
        
        'cyan': withOpacity('--color-accent-cyan'),
        'cyan-soft': withOpacity('--color-accent-cyan-soft'),
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      backgroundImage: {
        'aurora': 'radial-gradient(60% 50% at 80% 20%, rgba(139,92,246,0.25) 0%, rgba(139,92,246,0) 60%), radial-gradient(40% 40% at 20% 80%, rgba(34,211,238,0.15) 0%, rgba(34,211,238,0) 60%)',
        'grain-fade': 'linear-gradient(180deg, transparent 0%, var(--color-bg-900) 100%)',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
