/** @type {import('tailwindcss').Config} */
export const content = [
  "./src/**/*.{js,ts,jsx,tsx}",
  "./components/**/*.{js,ts,jsx,tsx}",
  "./pages/**/*.{js,ts,jsx,tsx}",
  "./app/**/*.{js,ts,jsx,tsx}",
];
export const theme = {
  extend: {
    colors: {
      primary: "var(--e-global-color-primary)",
      secondary: "var(--e-global-color-secondary)",
      accent: "var(--e-global-color-accent)",
      textcolor: "var(--e-global-color-text)",

      background: "var(--background)",
      foreground: "var(--foreground)",
    },

    fontFamily: {
      primary: ["var(--e-global-typography-primary-font-family)"],
      secondary: ["var(--e-global-typography-secondary-font-family)"],
      text: ["var(--e-global-typography-text-font-family)"],
      accent: ["var(--e-global-typography-accent-font-family)"],
      kinetica: ["var(--font-kinetica)"],
      poppins: ["var(--font-poppins)"],
    },
  },
};
export const plugins = [];
