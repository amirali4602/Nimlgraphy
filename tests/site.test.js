import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { posts } from "../js/data/posts.js";
import { portfolioImages } from "../js/data/portfolio-images.js";
const root = new URL("../", import.meta.url);
const html = await readFile(new URL("index.html", root), "utf8");

test("Persian document metadata and primary sections remain present", () => {
  assert.match(html, /<html lang="fa" dir="rtl">/);
  assert.match(html, /<title>نیمول گرافی \| عکاسی عروس، کودک و پرتره<\/title>/);
  for (const id of ["home","gallery","posts","about","services","booking"]) assert.match(html, new RegExp(`id=["']${id}["']`));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
});
test("HTML loads external CSS and one application module", async () => {
  assert.doesNotMatch(html, /<style\b/i);
  assert.match(html, /<script type="module" src="js\/app.js"><\/script>/);
  const inline = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].filter(m=>!/application\/ld\+json/i.test(m[1])&&!/\bsrc=/.test(m[1]));
  assert.equal(inline.length, 0);
  for (const [,href] of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) await stat(new URL(href,root));
});
test("all 17 original portfolio images remain local and mapped", async () => {
  assert.equal(Object.keys(portfolioImages).length,17);
  for (const asset of Object.values(portfolioImages)) { assert.match(asset,/^assets\/portfolio\/[a-z0-9]+\.(?:jpg|png)$/); await stat(new URL(asset,root)); }
});
test("Telegram export retains 27 posts, 51 photos and original captions", async () => {
  assert.equal(posts.length,27);
  assert.equal(posts.reduce((sum,p)=>sum+p.photos.length,0),51);
  assert.equal(posts.filter(p=>p.caption).length,8);
  for (const post of posts) for (const photo of post.photos) await stat(new URL(photo.asset,root));
});
test("feature modules keep their responsibilities", async () => {
  const read=p=>readFile(new URL(p,root),"utf8");
  const [router,gallery,booking,pricing,postFeature,images]=await Promise.all(["js/features/router.js","js/features/gallery.js","js/features/booking.js","js/features/pricing.js","js/features/posts.js","js/features/images.js"].map(read));
  assert.match(router,/hashchange/); assert.match(gallery,/ArrowLeft/); assert.match(gallery,/ArrowRight/);
  assert.match(booking,/t\.me\/nimolgraphi/); assert.match(pricing,/۳,۹۰۰,۰۰۰/);
  assert.match(postFeature,/loading = "lazy"/); assert.match(postFeature,/showModal/); assert.match(images,/fetchPriority = "high"/);
});
test("SEO and crawl files remain present", async () => {
  const canonical="https://amirali4602.github.io/Nimlgraphy/";
  assert.match(html,/<meta name="description"/); assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`));
  const robots=await readFile(new URL("robots.txt",root),"utf8"), sitemap=await readFile(new URL("sitemap.xml",root),"utf8");
  assert.ok(robots.includes("Allow: /")); assert.ok(sitemap.includes(`<loc>${canonical}</loc>`));
});
test("obsolete prototype modules and styles are removed", async () => {
  for (const path of ["js/main.js","js/gallery-data.js","js/gallery-validation.js","css/styles.css","css/responsive.css","tests/gallery-validation.test.js"]) await assert.rejects(stat(new URL(path,root)));
});
