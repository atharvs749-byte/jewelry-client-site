/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#F9F8F6',
                textMain: '#2D2D2D',
                accentSag: '#8F9779',
                accentGold: '#D4AF37',
            },
            fontFamily: {
                lora: ['Lora', 'serif'],
                inter: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [
        require('tailwindcss-animate'),
    ],
}
