/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    50: '#e6eaf0',
                    100: '#c0c9d9',
                    200: '#97a6bf',
                    300: '#6d83a5',
                    400: '#4d6991',
                    500: '#2d4f7e',
                    600: '#274776',
                    700: '#1f3d6b',
                    800: '#173361',
                    900: '#0a1628',
                    950: '#050b14'
                },
                gold: {
                    50: '#fdf8ed',
                    100: '#faecd0',
                    200: '#f5d9a1',
                    300: '#efc572',
                    400: '#e9b143',
                    500: '#d4a843',
                    600: '#c4903a',
                    700: '#a37130',
                    800: '#855b2c',
                    900: '#6d4a27'
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'Inter', 'system-ui', 'sans-serif']
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                }
            }
        },
    },
    plugins: [],
}
