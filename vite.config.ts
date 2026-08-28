import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // Allows the app to work correctly
  // when deployed as a GitHub Pages
  // project site.
  base: "/social-security-calculator/",
});
