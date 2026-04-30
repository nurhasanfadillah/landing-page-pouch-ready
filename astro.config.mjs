import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.jisoi.net",
  vite: {
    plugins: [tailwindcss()],
  },
});
