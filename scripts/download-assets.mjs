import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as assets from "../src/data/assets.js";

const ORIGIN = "https://www.tucknow.com/";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const paths = new Set();
const walk = (v) => {
  if (typeof v === "string" && v.startsWith("/assets/img/")) paths.add(v);
  else if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === "object") Object.values(v).forEach(walk);
};
walk(assets);

let ok = 0;
let failed = 0;
for (const p of paths) {
  const dest = join(root, "public", p);
  try {
    await access(dest);
    ok++;
    continue;
  } catch {}
  try {
    const res = await fetch(ORIGIN + p);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log("saved  ", p);
  } catch (e) {
    failed++;
    console.log("FAILED ", p, e.message);
  }
}
console.log(`\nDone. ${ok} ok, ${failed} failed, ${paths.size} total.`);
