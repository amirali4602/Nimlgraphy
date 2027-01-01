import { readFile, stat } from "node:fs/promises";
import { posts } from "../js/posts-data.js";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const htmlStats = await stat(new URL("../index.html", import.meta.url));
const postsScript = await readFile(new URL("../js/posts.js", import.meta.url), "utf8");
const requiredIds = ["home", "gallery", "posts", "post-dialog", "posts-grid", "posts-more", "about", "services", "booking", "grid", "lb", "bgb", "hrs", "send"];
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const idSet = new Set(ids);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicateIds.length) throw new Error(`شناسه تکراری در HTML: ${[...new Set(duplicateIds)].join(", ")}`);
for (const id of requiredIds) if (!idSet.has(id)) throw new Error(`بخش یا کنترل ضروری پیدا نشد: #${id}`);

if (!/<html lang="fa" dir="rtl">/.test(html)) throw new Error("زبان فارسی و جهت RTL باید روی عنصر html تعریف شوند.");
if (!/<title>نیمول گرافی/.test(html)) throw new Error("عنوان صفحه باید با نام «نیمول گرافی» شروع شود.");
if (!html.includes("هر قاب") || !html.includes("ماندگار")) throw new Error("محتوای hero مرجع پیدا نشد.");

const imageObject = html.match(/var IMG=(\{[^;]*\});/);
if (!imageObject) throw new Error("نگاشت تصاویر محلی پیدا نشد.");
const imageMap = JSON.parse(imageObject[1]);
const imageEntries = Object.entries(imageMap);
if (imageEntries.length !== 17) throw new Error(`تعداد تصاویر پرتفولیو نامعتبر است: ${imageEntries.length}`);
for (const [key, asset] of imageEntries) {
  if (!/^[a-z0-9]+$/.test(key) || !/^assets\/portfolio\/[a-z0-9]+\.(?:jpg|png)$/.test(asset)) throw new Error(`مسیر تصویر محلی نامعتبر است: ${key}`);
  await stat(new URL(`../${asset}`, import.meta.url));
}
const usedKeys = [...html.matchAll(/data-k=["']([^"']+)["']/g)].map((match) => match[1]);
const missingKeys = [...new Set(usedKeys)].filter((key) => !Object.hasOwn(imageMap, key));
if (missingKeys.length) throw new Error(`تصاویر محلی برای این کلیدها موجود نیست: ${missingKeys.join(", ")}`);
if (/data:image\/(?:png|jpe?g);base64,/i.test(html)) throw new Error("تصاویر پرتفولیو نباید داخل HTML به‌صورت base64 تعبیه شوند.");
if (/images\.unsplash\.com|source\.unsplash\.com/i.test(html)) throw new Error("تصاویر نمونه Unsplash نباید در سایت نهایی وجود داشته باشند.");

const fragments = [...html.matchAll(/\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
const broken = fragments.filter((target) => !idSet.has(target));
if (broken.length) throw new Error(`پیوندهای داخلی بدون مقصد: ${[...new Set(broken)].join(", ")}`);

const galleryItems = [...html.matchAll(/class=["']pic["'][^>]*data-c=["']([^"']+)["'][^>]*data-k=["']([^"']+)["']/g)];
if (galleryItems.length < 10) throw new Error("گالری باید دست‌کم ده تصویر مرجع داشته باشد.");
const categories = new Set(galleryItems.map((match) => match[1]));
for (const category of ["wedding", "kids", "street"]) if (!categories.has(category)) throw new Error(`دسته‌بندی گالری مفقود است: ${category}`);

for (const field of ["n", "ph", "t", "pk", "d", "lc", "m"]) if (!new RegExp(`id=["']${field}["']`).test(html)) throw new Error(`فیلد رزرو مفقود است: ${field}`);
for (const feature of ["aria-pressed", "prefers-reduced-motion", ":focus-visible", "IntersectionObserver", "post-dialog"]) if (!html.includes(feature)) throw new Error(`ویژگی دسترس‌پذیری یا تجربه کاربری مفقود است: ${feature}`);

const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
const canonical = "https://amirali4602.github.io/Nimlgraphy/";
if (!description || description.length < 40) throw new Error("توضیح متای فارسی مفقود یا بیش‌ازحد کوتاه است.");
if (!html.includes(`<link rel="canonical" href="${canonical}">`)) throw new Error("canonical باید به URL رسمی GitHub Pages اشاره کند.");
for (const meta of ['property="og:title"', 'property="og:description"', 'property="og:url"', 'property="og:image"', 'name="twitter:card"', 'name="twitter:image"']) {
  if (!html.includes(meta)) throw new Error(`فراداده شبکه‌های اجتماعی مفقود است: ${meta}`);
}
const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
if (!jsonLd) throw new Error("JSON-LD مفقود است.");
const structuredData = JSON.parse(jsonLd);
const graph = structuredData["@graph"] ?? [];
if (!graph.some((item) => item["@type"] === "WebSite" && item.url === canonical && item.inLanguage === "fa-IR")) throw new Error("گره WebSite در JSON-LD معتبر نیست.");
if (!graph.some((item) => item["@type"] === "WebPage" && item.url === canonical)) throw new Error("گره WebPage در JSON-LD معتبر نیست.");
if (graph.some((item) => ["LocalBusiness", "Person", "Review", "AggregateRating"].includes(item["@type"]))) throw new Error("داده شخصی یا تجاری تأییدنشده در JSON-LD مجاز نیست.");

const robots = await readFile(new URL("../robots.txt", import.meta.url), "utf8");
const sitemap = await readFile(new URL("../sitemap.xml", import.meta.url), "utf8");
if (!robots.includes("User-agent: *") || !robots.includes("Allow: /") || !robots.includes(`Sitemap: ${canonical}sitemap.xml`)) throw new Error("robots.txt با مسیر رسمی sitemap هماهنگ نیست.");
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (sitemapUrls.length !== 1 || sitemapUrls[0] !== canonical) throw new Error("sitemap باید فقط URL canonical صفحه استاتیک را فهرست کند.");

if (!html.includes('id="bgb" aria-label="منو" aria-expanded="false" aria-controls="mm"')) throw new Error("دکمه منوی موبایل باید به منو متصل باشد.");
if (!html.includes('<div id="mm" aria-hidden="true" inert>') || !html.includes("mm.inert=!o")) throw new Error("منوی بسته باید از ترتیب focus و درخت دسترس‌پذیری خارج شود.");
if (!html.includes('id="lb" role="dialog" aria-modal="true" aria-hidden="true"') || !html.includes("lastPhoto.focus()") || !html.includes("im.alt=vis[cur].querySelector")) throw new Error("دیالوگ گالری باید modal باشد، متن جایگزین عکس را تنظیم کند و focus را بازگرداند.");
if (!postsScript.includes('image.loading = "lazy"')) throw new Error("تصاویر پست‌های خارج از viewport باید lazy-load شوند.");
if (!html.includes('i.loading=(key==="logo"||i.closest(".hero"))?"eager":"lazy"') || !html.includes('i.fetchPriority="high"')) throw new Error("تصویر hero باید اولویت بالا و تصاویر غیر بحرانی باید lazy باشند.");
if (!/<h1\b/.test(html) || (html.match(/<h1\b/g) ?? []).length !== 1) throw new Error("صفحه باید دقیقاً یک عنوان اصلی h1 داشته باشد.");
const images = [...html.matchAll(/<img\b([^>]*)>/g)].map((match) => match[1]);
for (const attributes of images) if (!/\balt=/.test(attributes)) throw new Error("هر تصویر باید ویژگی alt داشته باشد.");

const deploy = await readFile(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");
if (!deploy.includes("cp -R css js assets _site") || !deploy.includes("cp robots.txt sitemap.xml _site/") || deploy.includes("cp -R refrence")) throw new Error("فایل‌های عمومی، robots و sitemap باید منتشر شوند و آرشیو خام Telegram نباید وارد artifact صفحات شود.");

console.log(`ساختار معتبر است؛ HTML برابر ${htmlStats.size.toLocaleString("en-US")} بایت، ${imageEntries.length} تصویر پرتفولیو، ${galleryItems.length} کارت گالری، ${posts.length} پست و ${posts.reduce((sum, post) => sum + post.photos.length, 0)} تصویر کانال بررسی شد.`);
