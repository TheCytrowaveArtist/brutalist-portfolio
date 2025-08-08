import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{mdx,md}'
  ],
  theme: {
    extend: {
      colors: {
        xpBlue: '#245EDC',
        xpGreen: '#3DDC84',
        xpGold: '#FFC700',
        xpGrey: '#C0C0C0',
        y2kPink: '#FF71CE',
        y2kMint: '#01FFB3',
        y2kLavender: '#B967FF',
        y2kYellow: '#FFF95B'
      },
      fontFamily: {
        retro: ["'Trebuchet MS'", 'Verdana', 'Tahoma', 'sans-serif'],
        mono: ["'VT323'", 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      backgroundImage: {
        'xp-sky': 'linear-gradient(180deg, #8CC2FF 0%, #E0F0FF 100%)',
        'vhs-noise': 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06) 0, transparent 60%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.04) 0, transparent 60%)'
      },
      boxShadow: {
        xp: 'inset 1px 1px 0 #fff, inset -1px -1px 0 #808080, 0 2px 0 #0005',
      },
      dropShadow: {
        glow: '0 0 10px rgba(255, 113, 206, 0.6)'
      },
      keyframes: {
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100%)' } },
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': { opacity: '0.99' },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': { opacity: '0.4' }
        }
      },
      animation: {
        scanline: 'scan 6s linear infinite',
        flicker: 'flicker 6s linear infinite'
      }
    }
  },
  plugins: [typography]
}
export default config