import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { galleryItems, categoryLabels } from "../js/gallery-data.js";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../css/styles.css", import.meta.url), "utf8");
const js = await readFile(new URL("../js/main.js", import.meta.url), "utf8");

test("static home page contains the portfolio's main sections", () => {
  for (const id of ["top", "work", "about", "contact"]) {
    assert.match(html, new RegExp(`id=["']${id}["']`));
  }
});

test("page uses Persian RTL markup and local static assets", () => {
  assert.match(html, /lang="fa"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /href="css\/styles\.css"/);
  assert.match(html, /src="js\/main\.js"/);
});

test("gallery content has unique IDs and complete image metadata", () => {
  assert.ok(galleryItems.length >= 1);
  assert.equal(new Set(galleryItems.map((item) => item.id)).size, galleryItems.length);
  for (const item of galleryItems) {
    assert.ok(item.id && item.title && item.alt && item.thumbnail && item.full);
    assert.ok(Object.hasOwn(categoryLabels, item.category));
  }
});

test("gallery is rendered from the content module and has accessible filters", () => {
  assert.match(html, /id="gallery"/);
  assert.match(html, /data-filter="nature"/);
  assert.match(js, /galleryItems\.forEach/);
  assert.match(js, /aria-pressed/);
  assert.match(js, /showModal\(\)/);
  assert.match(js, /lastFocusedPhoto\?\.focus/);
});

test("stylesheet includes mobile and reduced-motion support", () => {
  assert.match(css, /@media\(max-width:620px\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test("the project has no framework or server runtime dependency", async () => {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.deepEqual(pkg.dependencies ?? {}, {});
  assert.equal(pkg.type, "module");
});
