import fs from "node:fs";
import path from "node:path";

if (!fs.existsSync("./dist")) {
  throw new Error("Le dossier ./dist n'a pas été généré par `npm run build`.");
}

function findIndexDts(dir) {
  if (!fs.existsSync(dir)) return null;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = findIndexDts(fullPath);
      if (found) return found;
    } else if (entry.name === "index.d.ts") {
      return fullPath;
    }
  }
  return null;
}

let foundPath = findIndexDts("./dist/types");

// Si tsc n'a pas généré de index.d.ts dans ./dist/types, on crée un ./dist/index.d.ts minimal
if (!foundPath) {
  const fallbackDts = "./dist/index.d.ts";
  fs.writeFileSync(fallbackDts, "export * from '../src/lib';\n", "utf-8");
  foundPath = fallbackDts;
}

const relativeTypes = `./${path.relative("./dist", foundPath).replaceAll("\\", "/")}`;

const pkg = JSON.parse(fs.readFileSync("./package.json", "utf-8"));

delete pkg.devDependencies;
delete pkg.scripts;
delete pkg.files;

pkg.main = "./designsystem.umd.js";
pkg.module = "./designsystem.es.js";
pkg.types = relativeTypes;
pkg.exports = {
  ".": {
    import: "./designsystem.es.js",
    require: "./designsystem.umd.js",
    types: relativeTypes,
  },
};

fs.writeFileSync("./dist/package.json", JSON.stringify(pkg, null, 2));

if (fs.existsSync("../README.md")) {
  fs.copyFileSync("../README.md", "./dist/README.md");
}
