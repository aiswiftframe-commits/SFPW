import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// "./" keeps every asset path relative, so dist/ works from any folder or host (GitHub Pages included).
export default defineConfig({
  base: "./",
  plugins: [vue()],
});
