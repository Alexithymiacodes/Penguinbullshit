import { globSync } from "node:fs";
import { resolve } from "node:path";
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

const root = process.cwd();
const pages = globSync("**/*.html", {
    cwd: root,
    exclude: ["node_modules", "dist", ".cloudflare", "public"],
}).map((file) => resolve(root, file));

export default defineConfig({
    root,
    plugins: [cloudflare()],
    build: pages.length ? { rolldownOptions: { input: pages } } : {},
});