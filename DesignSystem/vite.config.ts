import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { fileURLToPath, URL } from "node:url";

const isDemo = process.env.BUILD_DEMO === "true";

export default defineConfig({
  base: isDemo ? "/DesignSystem/" : "/",
  plugins: [
    react(),
    !isDemo &&
      dts({
        entryRoot: "src/lib",
        include: ["src/lib"],
        outDir: "dist",
        insertTypesEntry: true,
        rollupTypes: true,
      }),
  ].filter(Boolean),
  build: isDemo
    ? {
        outDir: "dist-demo",
        emptyOutDir: true,
      }
    : {
        outDir: "dist",
        emptyOutDir: true,
        lib: {
          entry: fileURLToPath(new URL("./src/lib/index.ts", import.meta.url)),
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
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
