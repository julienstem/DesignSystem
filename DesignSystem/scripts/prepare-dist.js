import fs from "node:fs";

const pkg = JSON.parse(fs.readFileSync("./package.json", "utf-8"));

delete pkg.devDependencies;
delete pkg.scripts;
delete pkg.files;

pkg.main = "./designsystem.umd.js";
pkg.module = "./designsystem.es.js";
pkg.types = "./index.d.ts";
pkg.exports = {
  ".": {
    import: "./designsystem.es.js",
    require: "./designsystem.umd.js",
    types: "./index.d.ts",
  },
};

fs.writeFileSync("./dist/package.json", JSON.stringify(pkg, null, 2));
if (fs.existsSync("../README.md")) {
  fs.copyFileSync("../README.md", "./dist/README.md");
}
