import { cp, mkdir } from "node:fs/promises";
import { build } from "esbuild";

await mkdir("dist", { recursive: true });
await cp("extension/manifest.json", "dist/manifest.json");
await build({
  entryPoints: ["src/content.js"],
  bundle: true,
  format: "iife",
  target: "chrome120",
  sourcemap: "inline",
  outfile: "dist/content.js",
});
