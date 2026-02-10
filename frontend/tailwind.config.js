/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        "right-default": "2px 4px 5.3px 0px rgba(0, 0, 0, 0.15)",
        pro: "2px 4px 5.3px 0px #00000026",
      },
      backgroundColor: {
        "light-default": "#F0F2F5",
        "grey-secondary": "rgba(114, 114, 114, 0.5)",
      },
      colors: {
        primary: "#e07b2e",
        light: "#999999",
        "iris-100": "#5D5FEF",
        error: {
          main: "#F74747",
          light: "rgba(247, 71, 71, 0.12)",
        },
        info: {
          main: "#EDDFFF",
        },
        success: {
          main: "#E5F8EE",
        },
      },
    },
  },
  plugins: [],
};
