import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // This is the account's root Pages site. CSS custom-property image URLs
  // need root-relative paths when consumed by the compiled /assets stylesheet.
  base: '/',
  build: {
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    // Playwright locks files here while tests run; watching them crashes the server.
    watch: { ignored: ["**/artifacts/**", "**/dist/**"] },
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  // Serve the same directory indexes as Pages, before Vite's SPA fallback.
  plugins: [react(), {
    name: 'pixcanto-index',
    configureServer: mountDraw,
    configurePreviewServer: mountDraw,
  }],
});

function mountDraw(server) {
  server.middlewares.use((req, _res, next) => {
    req.url = req.url.replace(/^\/pixcanto\/(?:draw\/)?(?=\?|$)/, '$&index.html');
    next();
  });
}
