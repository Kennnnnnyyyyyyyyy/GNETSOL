/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // All files inside your /src
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // If you're using /app directory (App Router)
    "./pages/**/*.{js,ts,jsx,tsx,mdx}", // If you're using /pages
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // If you have a /components folder
    "./public/**/*.html" // Optional if you have static HTML
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
