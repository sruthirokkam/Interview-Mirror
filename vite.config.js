import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import fs from "node:fs";

const ABSOLUTE_ROOT = fs.realpathSync.native(process.cwd());

const encodeSpacesInProxyUrl = () => ({
  name: "encode-spaces-in-proxy-url",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (
        typeof req.url === "string" &&
        req.url.includes("html-proxy") &&
        req.url.includes(" ")
      ) {
        const [pathname, query = ""] = req.url.split("?");
        const fixedPath = pathname.split(/\/+/).map(encodeURIComponent).join("/");
        req.url = query ? `${fixedPath}?${query}` : fixedPath;
      }
      next();
    });
  },
});

export default defineConfig(({ mode }) => {
  loadEnv(mode, ABSOLUTE_ROOT, "");
  return {
    plugins: [encodeSpacesInProxyUrl(), react()],
    root: ABSOLUTE_ROOT,
    base: "/",
    cacheDir: path.resolve(ABSOLUTE_ROOT, "node_modules", ".vite"),
    clearScreen: false,
    appType: "spa",
    server: {
      port: 5173,
      host: "0.0.0.0",
      strictPort: false,
      open: false,
      cors: true,
      fs: {
        allow: [ABSOLUTE_ROOT],
        cachedChecks: false,
      },
      hmr: {
        overlay: true,
      },
      watch: {
        usePolling: true,
        interval: 200,
      },
    },
    optimizeDeps: {
      force: true,
      entries: [path.resolve(ABSOLUTE_ROOT, "index.html")],
      include: ["react", "react-dom", "react-router-dom", "lucide-react"],
      exclude: [],
    },
    build: {
      target: "es2020",
      sourcemap: false,
      outDir: "dist",
      emptyOutDir: true,
      rollupOptions: {
        input: path.resolve(ABSOLUTE_ROOT, "index.html"),
      },
    },
    resolve: {
      preserveSymlinks: false,
    },
    ssr: {
      noExternal: [],
    },
    worker: {
      format: "es",
    },
  };
});
