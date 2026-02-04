/** @type {import('tailwindcss').Config} */
export default {
   content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
                extend: {
                    fontFamily: {
                        sans: ['Outfit', 'sans-serif'],
                    },
                    colors: {
                        primary: {
                            50: '#f5f3ff',
                            100: '#ede9fe',
                            400: '#a78bfa',
                            500: '#8b5cf6', // Violet
                            600: '#7c3aed',
                            700: '#6d28d9',
                            900: '#4c1d95',
                        },
                        accent: {
                            400: '#818cf8', // Indigo
                            500: '#6366f1',
                        },
                        dark: {
                            bg: '#030014', // Deep dark blue/black
                            card: 'rgba(23, 23, 41, 0.6)',
                            border: 'rgba(255, 255, 255, 0.08)',
                        }
                    },
                    backgroundImage: {
                        'hero-pattern': "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')",
                    }
                }
            },
  plugins: [],
}

