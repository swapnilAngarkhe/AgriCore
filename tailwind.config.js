/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                ai: {
                    dark: '#F8FAFC', // Light background
                    surface: '#FFFFFF', // Pure white surface
                    primary: '#10B981', // Professional Emerald Green
                    secondary: '#0EA5E9', // Professional Blue
                    accent: '#8B5CF6', // Professional Violet
                    border: '#E2E8F0', // Light border
                    glow: 'rgba(16, 185, 129, 0.1)',
                }
            },
            fontFamily: {
                sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            boxShadow: {
                'glow-primary': '0 4px 14px 0 rgba(16, 185, 129, 0.15)',
                'glow-secondary': '0 4px 14px 0 rgba(14, 165, 233, 0.15)',
                'glow-accent': '0 4px 14px 0 rgba(139, 92, 246, 0.15)',
            },
            backgroundImage: {
                'gradient-ai': 'linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%)',
                'gradient-neon': 'linear-gradient(90deg, #10B981 0%, #0EA5E9 100%)',
                'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0V0zm1 1h38v38H1V1z' fill='%23000000' fill-opacity='0.02'/%3E%3C/svg%3E\")",
            }
        },
    },
    plugins: [],
}
