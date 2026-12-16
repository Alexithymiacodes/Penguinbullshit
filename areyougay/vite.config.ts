import { globSync } from "node:fs";
import { resolve } from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

const root = import.meta.dirname;

export default defineConfig({
  plugins: [cloudflare()],
  build: {
    rolldownOptions: {
      input: globSync("**/*.html", {
        cwd: root,
        exclude: ["node_modules", "dist", ".cloudflare", "public"],
      }).map((file) => resolve(root, file)),
    },
  },
});

