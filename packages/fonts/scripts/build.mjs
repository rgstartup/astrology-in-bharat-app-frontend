import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, "..");
const distDir = resolve(pkgRoot, "dist");

mkdirSync(distDir, { recursive: true });
copyFileSync(resolve(pkgRoot, "src/css/fonts.css"), resolve(distDir, "fonts.css"));
writeFileSync(resolve(distDir, "fonts.d.ts"), "export {};\n");
