import { copyFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const frontend = resolve(import.meta.dirname, "..");
const modules = resolve(frontend, "node_modules");
const assets = resolve(frontend, "../backend/static");

for (const type of ["css", "js"]) {
  const dist = resolve(modules, "bootstrap/dist", type);
  for (const file of readdirSync(dist)) {
    if (file.startsWith("bootstrap")) {
      copyFileSync(resolve(dist, file), resolve(assets, type, file));
    }
  }
}

for (const file of ["jquery.min.js", "jquery.min.map"]) {
  copyFileSync(resolve(modules, "jquery/dist", file), resolve(assets, "js", file));
}

copyFileSync(
  resolve(modules, "bootstrap-icons/bootstrap-icons.svg"),
  resolve(frontend, "src/assets/icons/bootstrap-icons.svg"),
);
