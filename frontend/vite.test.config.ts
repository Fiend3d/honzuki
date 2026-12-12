import { defineConfig } from "vite";
import { fileURLToPath } from "url";

const root = fileURLToPath(new URL(".", import.meta.url));

// Test build: swap the Wails runtime for a mock so the reader runs in a plain
// headless browser with a synthetic book.
export default defineConfig({
    root,
    resolve: {
        alias: { "@wailsio/runtime": root + "test/mock.ts" },
    },
    build: {
        outDir: "test-dist",
        emptyOutDir: true,
        minify: false,
    },
});