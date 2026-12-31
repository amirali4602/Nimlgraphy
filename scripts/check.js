import { readFile } from "node:fs/promises";
import { galleryItems } from "../js/gallery-data.js";
import { getGalleryDataErrors } from "../js/gallery-validation.js";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const required = ["css/styles.css", "css/responsive.css", "js/main.js", "assets/favicon.svg"];
for (const asset of required) {
  if (!html.includes(asset)) throw new Error(`Missing static asset reference: ${asset}`);
}

await readFile(new URL("../assets/image-unavailable.svg", import.meta.url), "utf8");

const galleryErrors = getGalleryDataErrors(galleryItems);
if (galleryErrors.length) throw new Error(`داده گالری نامعتبر است:\n- ${galleryErrors.join("\n- ")}`);

console.log(`ساختار سایت معتبر است؛ ${galleryItems.length} آیتم گالری بررسی شد.`);
