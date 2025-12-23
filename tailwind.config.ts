import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          black: '#000000',
          green: '#00ff00',
          white: '#ffffff',
          amber: '#ffb000',
          blue: '#4169e1',
          red: '#ff0000',
        },
      },
      fontFamily: {
        dos: ["DOS", "Courier New", "monospace"],
        display: ["var(--font-display)", "IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        'glow-sm': '0 0 10px var(--glow-color)',
        'glow': '0 0 20px var(--glow-color)',
        'glow-lg': '0 0 30px var(--glow-color)',
        'glow-xl': '0 0 40px var(--glow-color)',
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'scanline': 'scanlineMove 8s linear infinite',
        'flicker': 'flicker 0.15s infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 5px var(--glow-color)' },
          '50%': { boxShadow: '0 0 20px var(--glow-color), 0 0 30px var(--glow-color)' },
        },
        scanlineMove: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.98' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;