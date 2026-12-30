import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const required = ["css/styles.css", "js/main.js"];
for (const asset of required) {
  if (!html.includes(asset)) throw new Error(`Missing static asset reference: ${asset}`);
}
console.log("ساختار پایه وب‌سایت استاتیک معتبر است.");
