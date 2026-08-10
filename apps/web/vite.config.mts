import path from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Maps the "@" prefix directly to your local "src" directory
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
