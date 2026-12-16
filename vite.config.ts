import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: process.env.DEV_LAN === "1" ? "0.0.0.0" : "127.0.0.1",
    port: 8080,
  },
  base: process.env.VITE_BASE_PATH || '/',
  preview: { host: "127.0.0.1", port: 4173 },
  build: { manifest: true },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
