import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0", // これが重要！すべてのネットワークインターフェースで待機します
    port: 5173, // ポート番号を固定
    watch: {
      usePolling: true,
    },
  },
});
