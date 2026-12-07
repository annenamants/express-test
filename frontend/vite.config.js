import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, "../backend", "PORT");
  return {
    base: "./",
    server: {
      proxy: {
        "/api": {
          target: "http://127.0.0.1:" + (process.env.PORT || env.PORT || 80),
          rewrite: path => path.replace(/^\/api/, ""),
        },
      },
    },
  };
});
