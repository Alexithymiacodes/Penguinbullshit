import { defineConfig } from "cf/config";

export default defineConfig({
    worker: {
        domains: ["slayer.penguinodyssey.boats"],
        name: "slayer-penguinodyssey",
        compatibilityDate: "2026-12-08",
    },
});
