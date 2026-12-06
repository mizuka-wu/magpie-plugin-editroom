// Keeps package.json's magpie.icon the svg in assets/editroom.svg, inlined the
// way magpie reads it (an https:// or data: URL, at most 1 MB). Run it after
// drawing: npm publish ships package.json, not the folder.
import { readFileSync, writeFileSync } from "node:fs";

const svg = readFileSync(new URL("../assets/editroom.svg", import.meta.url), "utf8");
const file = new URL("../package.json", import.meta.url);
const pkg = JSON.parse(readFileSync(file, "utf8"));
pkg.magpie ??= {};
pkg.magpie.icon = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
console.log(`magpie.icon: ${pkg.magpie.icon.length} chars from assets/editroom.svg`);
