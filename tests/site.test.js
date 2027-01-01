import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { posts } from "../js/posts-data.js";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const style = html.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? "";
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";

test("brand and document metadata use the exact Persian site name", () => {
  assert.match(html, /<title>نیمول گرافی \| عکاسی عروس، کودک و پرتره<\/title>/);
  assert.match(html, /<html lang="fa" dir="rtl">/);
  assert.match(html, /aria-label="نیمول گرافی"/);
});

test("all six main sections exist and are addressable", () => {
  for (const id of ["home", "gallery", "posts", "about", "services", "booking"]) assert.match(html, new RegExp(`id=["']${id}["']`));
  assert.match(html, /class="pg"/);
  assert.match(script, /function route\(\)/);
});

test("all used photography is embedded in the supplied HTML source", () => {
  const imageObject = html.match(/var IMG=\{([\s\S]*?)\};/);
  assert.ok(imageObject);
  const keys = [...imageObject[1].matchAll(/"([a-z0-9]+)"\s*:\s*"data:image\//g)].map((match) => match[1]);
  assert.ok(keys.length >= 17);
  const used = [...html.matchAll(/data-k=["']([^"']+)["']/g)].map((match) => match[1]);
  for (const key of used) assert.ok(keys.includes(key), `missing embedded image: ${key}`);
  assert.doesNotMatch(html, /images\.unsplash\.com/);
});

test("gallery includes the supplied categories, image controls and filters", () => {
  assert.ok((html.match(/class="pic"/g) ?? []).length >= 10);
  for (const category of ["wedding", "kids", "street"]) {
    assert.match(html, new RegExp(`data-c=["']${category}["']`));
    assert.match(html, new RegExp(`data-f=["']${category}["']`));
  }
  assert.match(script, /function setF\(f\)/);
  assert.match(script, /function openLb\(el\)/);
});

test("Telegram posts are grouped by source timestamp and retain only source captions", async () => {
  assert.equal(posts.length, 27);
  assert.equal(posts.reduce((sum, post) => sum + post.photos.length, 0), 51);
  assert.equal(posts.filter((post) => post.caption).length, 8);
  assert.equal(posts[0].caption, "دوتا دل کوچیک، روی یک سیم باریک>>");
  assert.equal(posts[1].photos[0].number, 2);
  assert.equal(posts[2].photos.length, 2);
  assert.equal(posts[3].photos.length, 3);
  for (const post of posts) for (const photo of post.photos) await stat(new URL(`../${photo.asset}`, import.meta.url));
});

test("posts section provides progressive disclosure and a native accessible dialog", () => {
  assert.match(html, /id="posts-grid"/);
  assert.match(html, /id="posts-more"/);
  assert.match(html, /<dialog[^>]+id="post-dialog"/);
  assert.match(html, /data-dialog-close/);
  assert.match(html, /type="module" src="js\/posts.js"/);
  assert.match(html, /https:\/\/t\.me\/NimolGraphy/);
});

test("lightbox supports close, previous/next and keyboard shortcuts", () => {
  for (const id of ["lb", "lbx", "lbp", "lbn"]) assert.match(html, new RegExp(`id=["']${id}["']`));
  assert.match(script, /e\.key==="Escape"/);
  assert.match(script, /e\.key==="ArrowLeft"/);
  assert.match(script, /e\.key==="ArrowRight"/);
});

test("booking form exposes labelled controls and Telegram submission", () => {
  for (const id of ["n", "ph", "t", "pk", "age", "d", "lc", "m", "send", "er"]) assert.match(html, new RegExp(`id=["']${id}["']`));
  assert.match(script, /t\.me\/nimolgraphi/);
  assert.match(script, /encodeURIComponent/);
  assert.match(script, /لطفاً نام و راه ارتباطی را وارد کنید/);
});

test("service duration selection updates the package summary and booking link", () => {
  for (const id of ["hrs", "pt", "pcl", "pn", "pp", "pb"]) assert.match(html, new RegExp(`id=["']${id}["']`));
  assert.match(script, /function showH\(i\)/);
  assert.match(script, /H\.forEach/);
});

test("responsive navigation and layout are implemented without a framework", () => {
  assert.match(html, /id="bgb"/);
  assert.match(html, /id="mm"/);
  assert.match(style, /@media\(min-width:820px\)/);
  assert.match(style, /max-width/);
  assert.match(style, /prefers-reduced-motion:reduce/);
});

test("all local fragment links resolve to unique IDs", () => {
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  const set = new Set(ids);
  const fragments = [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
  assert.ok(fragments.length > 0);
  for (const fragment of fragments) assert.ok(set.has(fragment), `broken fragment: #${fragment}`);
});

test("photography image elements have meaningful alternative text", () => {
  const images = [...html.matchAll(/<img\b([^>]*)>/g)].map((match) => match[1]);
  assert.ok(images.length >= 15);
  for (const attributes of images) assert.match(attributes, /alt=/);
});
