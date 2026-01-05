import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    // 👇 IMPORTANT: this makes sure refreshes don’t cause 404
    fs: {
      allow: ["."],
    },
  },
  // 👇 This tells Vite to serve index.html for all routes
  appType: "spa",
});
