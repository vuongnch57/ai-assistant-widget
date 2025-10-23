/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark theme color palette for AI Assistant Widget
        widget: {
          // Primary brand colors - vibrant and distinct
          primary: {
            50: '#f0f9ff',
            100: '#e0f2fe',
            200: '#bae6fd',
            300: '#7dd3fc',
            400: '#38bdf8',
            500: '#0ea5e9', // Main primary color
            600: '#0284c7',
            700: '#0369a1',
            800: '#075985',
            900: '#0c4a6e',
          },
          // Secondary accent colors
          accent: {
            50: '#fdf4ff',
            100: '#fae8ff',
            200: '#f5d0fe',
            300: '#f0abfc',
            400: '#e879f9',
            500: '#d946ef', // Main accent color
            600: '#c026d3',
            700: '#a21caf',
            800: '#86198f',
            900: '#701a75',
          },
          // Dark theme backgrounds with high contrast
          dark: {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#64748b',
            600: '#475569',
            700: '#334155',
            800: '#1e293b', // Modal background
            900: '#0f172a', // Deepest dark
            950: '#020617', // Almost black
          },
          // Success, warning, error colors
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
          // High contrast text colors
          text: {
            primary: '#f8fafc',    // Almost white
            secondary: '#cbd5e1',   // Light gray
            muted: '#94a3b8',       // Medium gray
            inverse: '#0f172a',     // Dark for light backgrounds
          },
          // Border colors
          border: {
            light: '#334155',
            medium: '#475569',
            dark: '#1e293b',
          }
        }
      },
      backgroundImage: {
        // Vibrant gradient definitions for AI Assistant Widget
        'gradient-primary': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 25%, #0c4a6e 75%, #075985 100%)',
        'gradient-primary-hover': 'linear-gradient(135deg, #0891b2 0%, #0c4a6e 25%, #075985 75%, #0369a1 100%)',
        'gradient-accent': 'linear-gradient(135deg, #ec4899 0%, #db2777 25%, #be185d 75%, #9d174d 100%)',
        'gradient-accent-hover': 'linear-gradient(135deg, #db2777 0%, #be185d 25%, #9d174d 75%, #831843 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #020617 100%)',
        'gradient-dark-light': 'linear-gradient(135deg, #475569 0%, #334155 50%, #1e293b 100%)',
        'gradient-modal': 'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #020617 100%)',
        'gradient-modal-light': 'linear-gradient(135deg, #334155 0%, #1e293b 50%, #0f172a 100%)',
        'gradient-user-message': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 30%, #0c4a6e 70%, #075985 100%)',
        'gradient-ai-message': 'linear-gradient(135deg, #475569 0%, #334155 50%, #1e293b 100%)',
        'gradient-button': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 50%, #0c4a6e 100%)',
        'gradient-button-hover': 'linear-gradient(135deg, #0891b2 0%, #0c4a6e 50%, #075985 100%)',
        'gradient-glow': 'radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, rgba(8, 145, 178, 0.2) 50%, rgba(12, 74, 110, 0.1) 100%)',
        'gradient-glow-accent': 'radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, rgba(219, 39, 119, 0.2) 50%, rgba(190, 24, 93, 0.1) 100%)',
        'gradient-cyber': 'linear-gradient(135deg, #00d4ff 0%, #0099cc 25%, #006699 75%, #003d66 100%)',
        'gradient-cyber-hover': 'linear-gradient(135deg, #0099cc 0%, #006699 25%, #003d66 75%, #001a33 100%)',
        'gradient-neon': 'linear-gradient(135deg, #00ff88 0%, #00cc6a 25%, #009944 75%, #006622 100%)',
        'gradient-neon-hover': 'linear-gradient(135deg, #00cc6a 0%, #009944 25%, #006622 75%, #003311 100%)',
        'gradient-electric': 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 25%, #6d28d9 75%, #5b21b6 100%)',
        'gradient-electric-hover': 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 25%, #5b21b6 75%, #4c1d95 100%)',
        'gradient-fire': 'linear-gradient(135deg, #f97316 0%, #ea580c 25%, #dc2626 75%, #b91c1c 100%)',
        'gradient-fire-hover': 'linear-gradient(135deg, #ea580c 0%, #dc2626 25%, #b91c1c 75%, #991b1b 100%)',
        'gradient-ocean': 'linear-gradient(135deg, #06b6d4 0%, #0891b2 25%, #0ea5e9 75%, #0284c7 100%)',
        'gradient-ocean-hover': 'linear-gradient(135deg, #0891b2 0%, #0ea5e9 25%, #0284c7 75%, #0369a1 100%)',
      },
      boxShadow: {
        'widget': '0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
        'widget-lg': '0 20px 40px -10px rgba(0, 0, 0, 0.4), 0 10px 20px -5px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(14, 165, 233, 0.3)',
        'glow-accent': '0 0 20px rgba(217, 70, 239, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-glow': {
          '0%': { boxShadow: '0 0 5px rgba(14, 165, 233, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(14, 165, 233, 0.6)' },
        }
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true,
  },
}
