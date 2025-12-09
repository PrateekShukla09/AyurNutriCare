/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#4CAF50",
                    foreground: "#FFFFFF",
                },
                secondary: {
                    DEFAULT: "#8D6E63",
                    foreground: "#FFFFFF",
                },
                background: "#F5F5DC",
                ayur: {
                    green: "#4CAF50",
                    brown: "#8D6E63",
                    beige: "#F5F5DC",
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
