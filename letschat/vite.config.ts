import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { host, port } from "./src/assets/config.json";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      "/api": {
        target: `http://${host}:${port}`,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
