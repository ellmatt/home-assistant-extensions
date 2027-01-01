import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/main.ts",
      formats: ["es"],
      // Must match "filename" in hacs.json
      fileName: () => "home-assistant-extensions.js",
    },
  },
});
