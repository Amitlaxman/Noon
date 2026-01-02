/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {}, // Note: It is NOT just 'tailwindcss' anymore in v4
  },
};

export default config;