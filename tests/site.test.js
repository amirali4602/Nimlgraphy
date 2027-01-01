import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { galleryItems, categoryLabels } from "../js/gallery-data.js";
import { getGalleryDataErrors } from "../js/gallery-validation.js";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../css/styles.css", import.meta.url), "utf8");
const responsiveCss = await readFile(new URL("../css/responsive.css", import.meta.url), "utf8");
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
  assert.match(html, /href="css\/responsive\.css"/);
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
  assert.match(js, /event\.key !== "Tab"/);
  assert.match(js, /focusable\[0\]/);
});

test("page provides share metadata and a local SVG favicon", () => {
  assert.match(html, /name="description"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /property="og:description"/);
  assert.match(html, /name="twitter:card"/);
  assert.match(html, /href="assets\/favicon\.svg"/);
  assert.doesNotMatch(html, /rel="canonical"/);
});

test("keyboard and focus affordances are present", () => {
  assert.match(html, /class="skip-link"/);
  assert.match(css, /:focus-visible/);
  assert.match(js, /event\.key === "Escape"/);
  assert.match(js, /closeMenu\(\{ restoreFocus: true \}\)/);
  assert.match(js, /lastFocusedPhoto\?\.focus/);
});

test("responsive stylesheet covers tablet, mobile and narrow screens", () => {
  assert.match(responsiveCss, /max-width:\s*1100px/);
  assert.match(responsiveCss, /max-width:\s*850px/);
  assert.match(responsiveCss, /max-width:\s*620px/);
  assert.match(responsiveCss, /max-width:\s*420px/);
  assert.match(responsiveCss, /max-height:\s*520px/);
  assert.match(responsiveCss, /aspect-ratio:\s*4\s*\/\s*3/);
});

test("touch controls meet minimum target sizing and reduced-motion preferences", () => {
  assert.match(responsiveCss, /min-width:\s*44px/);
  assert.match(responsiveCss, /min-height:\s*44px/);
  assert.match(responsiveCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(responsiveCss, /hover:\s*none/);
});

test("mobile navigation resets when the viewport returns to desktop", () => {
  assert.match(js, /matchMedia\("\(min-width: 621px\)"\)/);
  assert.match(js, /if \(event\.matches\) closeMenu\(\)/);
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


test("gallery images reserve dimensions and provide a local failure fallback", async () => {
  const fallback = await readFile(new URL("../assets/image-unavailable.svg", import.meta.url), "utf8");
  assert.match(js, /image\.width = 1200/);
  assert.match(js, /image\.height = 900/);
  assert.match(js, /image\.addEventListener\("error"/);
  assert.match(js, /image\.classList\.add\("is-fallback"\)/);
  assert.match(js, /activeLightboxItem/);
  assert.match(fallback, /<svg/);
  assert.match(responsiveCss, /niml-image-loading/);
  assert.match(responsiveCss, /prefers-reduced-motion:\s*reduce/);
});


test("homepage does not publish unverified photographer biography or location", () => {
  assert.match(html, /مجموعه‌کارهای عکاسی/);
  assert.match(html, /متن معرفی و دیدگاه هنری نیما پس از دریافت توضیحات تأییدشده/);
  assert.doesNotMatch(html, /عکاس مستقل · ایران/);
  assert.doesNotMatch(html, /من نیما هستم/);
  assert.doesNotMatch(html, /2022—2026/);
});

test("large editorial images reserve intrinsic dimensions and defer below-fold media", () => {
  assert.match(html, /alt="چشم‌انداز کوهستان و دریاچه؛ تصویر نمونه" width="1500" height="1000" fetchpriority="high"/);
  assert.match(html, /alt="دوربین عکاسی روی میز کار؛ تصویر نمونه" width="1200" height="900" loading="lazy"/);
  assert.match(html, /<meta name="description"/);
  assert.match(html, /<meta property="og:title"/);
});


test("sample gallery cards do not display invented project years", () => {
  assert.ok(galleryItems.every((item) => !Object.hasOwn(item, "year")));
  assert.match(js, /تصویر نمونه/);
  assert.doesNotMatch(js, /item\.year/);
  assert.match(html, /نمونه‌هایی از قاب‌ها و موضوعات عکاسی/);
  assert.doesNotMatch(html, /مسیر من را می‌بینید/);
  assert.doesNotMatch(html, /خوشحال می‌شوم از شما بشنوم/);
});


test("gallery validation rejects unsupported sample years", () => {
  assert.deepEqual(getGalleryDataErrors(galleryItems), []);
  const invalidItems = [{ ...galleryItems[0], year: "۱۴۰۴" }];
  assert.ok(getGalleryDataErrors(invalidItems).some((error) => error.includes("سال بدون منبع")));
});


test("every internal fragment link resolves to an element ID", () => {
  const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]));
  const fragmentTargets = [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
  assert.ok(fragmentTargets.length > 0, "the page should contain internal navigation links");
  for (const target of fragmentTargets) {
    let decodedTarget = target;
    try { decodedTarget = decodeURIComponent(target); } catch {}
    assert.ok(ids.has(decodedTarget), `internal link #${target} has no matching id`);
  }
});


function relativeLuminance(hex) {
  const channels = hex.slice(1).match(/../g).map((channel) => parseInt(channel, 16) / 255);
  const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const values = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("small muted and accent text meet WCAG AA contrast on their intended surfaces", () => {
  assert.match(css, /--muted:#6b6a62/);
  assert.match(css, /--accent:#965039/);
  assert.match(css, /\.contact-section h2 em\{color:#d58b6c\}/);
  assert.ok(contrastRatio("#6b6a62", "#f4f1eb") >= 4.5);
  assert.ok(contrastRatio("#965039", "#f4f1eb") >= 4.5);
  assert.ok(contrastRatio("#d58b6c", "#262720") >= 4.5);
});


test("all remaining visible decorative text meets its applicable WCAG contrast threshold", () => {
  assert.ok(css.includes(".hero-index{color:var(--muted)}"));
  assert.ok(css.includes(".contact-decoration{color:#7d7d75}"));
  assert.ok(contrastRatio("#6b6a62", "#f4f1eb") >= 4.5, "hero index must meet normal-text AA contrast");
  assert.ok(contrastRatio("#7d7d75", "#262720") >= 3, "large decorative contact text must meet large-text AA contrast");
});
