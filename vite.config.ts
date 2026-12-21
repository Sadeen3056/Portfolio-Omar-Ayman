import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// @vitejs/plugin-react wires up the automatic JSX runtime,
// so there is no need to `import React` in every file.
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 900 },
});
