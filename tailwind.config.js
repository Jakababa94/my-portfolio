/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0a0a0a",
                surface: "#121212",
                primary: "#3b82f6", // Blue-500
                secondary: "#64748b", // Slate-500
                text: "#f8fafc", // Slate-50
                muted: "#94a3b8", // Slate-400
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
