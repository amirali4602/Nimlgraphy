import { readFile, stat } from "node:fs/promises";
import { posts } from "../js/posts-data.js";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const requiredIds = ["home", "gallery", "posts", "post-dialog", "posts-grid", "posts-more", "about", "services", "booking", "grid", "lb", "bgb", "hrs", "send"];
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const idSet = new Set(ids);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicateIds.length) throw new Error(`شناسه تکراری در HTML: ${[...new Set(duplicateIds)].join(", ")}`);
for (const id of requiredIds) if (!idSet.has(id)) throw new Error(`بخش یا کنترل ضروری پیدا نشد: #${id}`);

if (!/<html lang="fa" dir="rtl">/.test(html)) throw new Error("زبان فارسی و جهت RTL باید روی عنصر html تعریف شوند.");
if (!/<title>نیمول گرافی/.test(html)) throw new Error("عنوان صفحه باید با نام «نیمول گرافی» شروع شود.");
if (!html.includes("هر قاب") || !html.includes("ماندگار")) throw new Error("محتوای hero مرجع پیدا نشد.");

const imageObject = html.match(/var IMG=\{([\s\S]*?)\};/);
if (!imageObject) throw new Error("نگاشت تصاویر تعبیه‌شده پیدا نشد.");
const embeddedKeys = new Set([...imageObject[1].matchAll(/"([a-z0-9]+)"\s*:\s*"data:image\//g)].map((match) => match[1]));
const usedKeys = [...html.matchAll(/data-k=["']([^"']+)["']/g)].map((match) => match[1]);
const missingKeys = [...new Set(usedKeys)].filter((key) => !embeddedKeys.has(key));
if (missingKeys.length) throw new Error(`تصاویر تعبیه‌شده برای این کلیدها موجود نیست: ${missingKeys.join(", ")}`);
if (embeddedKeys.size < 10) throw new Error("تعداد تصاویر مرجع تعبیه‌شده کمتر از حد انتظار است.");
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

if (posts.length !== 27) throw new Error(`تعداد پست‌های گزینش‌شده نامعتبر است: ${posts.length}`);
const photoCount = posts.reduce((sum, post) => sum + post.photos.length, 0);
if (photoCount !== 51) throw new Error(`تعداد تصاویر پست‌ها نامعتبر است: ${photoCount}`);
if (posts.filter((post) => post.caption).length !== 8) throw new Error("کپشن‌های استخراج‌شده با منبع مطابقت ندارند.");
const postIds = new Set();
for (const post of posts) {
  if (!post.id || postIds.has(post.id) || !post.date || !post.photos.length) throw new Error("رکورد پست ناقص یا تکراری است.");
  postIds.add(post.id);
  if (!/^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}:\d{2} UTC\+03:30$/.test(post.date)) throw new Error(`تاریخ منبع نامعتبر است: ${post.date}`);
  for (const photo of post.photos) {
    if (!photo.alt || !photo.width || !photo.height || !photo.asset.startsWith("assets/posts/")) throw new Error("فراداده تصویر ناقص است.");
    await stat(new URL(`../${photo.asset}`, import.meta.url));
  }
}
const deploy = await readFile(new URL("../.github/workflows/deploy.yml", import.meta.url), "utf8");
if (!deploy.includes("cp -R css js assets _site") || deploy.includes("cp -R refrence")) throw new Error("آرشیو خام Telegram نباید وارد artifact صفحات شود.");

console.log(`ساختار معتبر است؛ ${embeddedKeys.size} تصویر داخلی، ${galleryItems.length} کارت گالری، ${posts.length} پست و ${photoCount} تصویر کانال بررسی شد.`);
