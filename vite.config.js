import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import { createSvgIconsPlugin } from "vite-plugin-svg-icons";
import express from "express";

function mockServerPlugin() {
  return {
    name: "mock-server",
    configureServer(server) {
      // Vite использует connect под капотом, так же как и Webpack dev-server
      const app = express(); // <-- 2. Создаем полноценный Express
      require("./mock/mock-server.js")(app); // <-- 3. Отдаем его старому скрипту
      server.middlewares.use(app); // <-- 4. Встраиваем в сервер Vite
    },
  };
}

export default defineConfig({
  plugins: [
    vue(),
    createSvgIconsPlugin({
      // Указываем папку с иконками
      iconDirs: [path.resolve(process.cwd(), "src/icons/svg")],
      // Формат ID, как было в svg-sprite-loader
      symbolId: "icon-[name]",
    }),
    mockServerPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
    // Указываем расширения, которые Vite будет пытаться подставить автоматически
    extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json", ".vue"],
  },
  server: {
    port: 9529,
    open: true,
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Указываем компилятору молчать об @import
        silenceDeprecations: ["import", "global-builtin"],
      },
    },
  },
});
