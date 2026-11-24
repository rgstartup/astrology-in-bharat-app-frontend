const config = {
  plugins: [
    "postcss-simple-vars",
    "@tailwindcss/postcss",
    ["postcss-preset-mantine", {
      breakpoints: {
        xs: "30em",
        sm: "48em",
        md: "62em",
        lg: "75em",
        xl: "88em",
      },
    }],
    require("autoprefixer"),
  ],
};

export default config;
