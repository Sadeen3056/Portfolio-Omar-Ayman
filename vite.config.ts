import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Portfolio-Omar-Ayman/",

  plugins: [react()],
  build: { chunkSizeWarningLimit: 900 },
});