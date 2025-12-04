/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Noto Sans JP', 'Roboto', 'sans-serif'],
            },
            colors: {
                'slider-dark': '#1a1a1a',
                'slider-gray': '#f5f5f5',
            },
        },
    },
    plugins: [],
}
