import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

const isDemo = process.env.BUILD_DEMO === "true";

export default defineConfig({
  base: isDemo ? "/DesignSystem/" : "/",
  plugins: [react(), !isDemo && dts({ include: ["src/lib"] })].filter(Boolean),
  build: isDemo
    ? {
        outDir: "dist-demo",
        emptyOutDir: true,
      }
    : {
        outDir: "dist",
        emptyOutDir: true,
        lib: {
          entry: resolve(__dirname, "src/lib/index.ts"),
          name: "DesignSystem",
          formats: ["es", "umd"],
          fileName: (format) => `designsystem.${format}.js`,
        },
        rollupOptions: {
          external: ["react", "react-dom"],
          output: {
            globals: {
              react: "React",
              "react-dom": "ReactDOM",
            },
          },
        },
      },
});
