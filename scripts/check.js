import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const requiredIds = ["home", "gallery", "about", "services", "booking", "grid", "lb", "bgb", "hrs", "send"];
const ids = [...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const idSet = new Set(ids);
const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicateIds.length) throw new Error(`شناسه تکراری در HTML: ${[...new Set(duplicateIds)].join(", ")}`);
for (const id of requiredIds) {
  if (!idSet.has(id)) throw new Error(`بخش یا کنترل ضروری پیدا نشد: #${id}`);
}

if (!/<html lang="fa" dir="rtl">/.test(html)) throw new Error("زبان فارسی و جهت RTL باید روی عنصر html تعریف شوند.");
if (!/<title>نیمول گرافی/.test(html)) throw new Error("عنوان صفحه باید با نام «نیمول گرافی» شروع شود.");
if (!html.includes("هر قاب، یک خاطره ماندگار")) throw new Error("محتوای hero مرجع پیدا نشد.");

const imageObject = html.match(/var IMG=\\{([\\s\\S]*?)\\};/);
if (!imageObject) throw new Error("نگاشت تصاویر تعبیه‌شده پیدا نشد.");
const embeddedKeys = new Set([...imageObject[1].matchAll(/"([a-z0-9]+)"\\s*:\\s*"data:image\\//g)].map((match) => match[1]));
const usedKeys = [...html.matchAll(/data-k=["']([^"']+)["']/g)].map((match) => match[1]);
const missingKeys = [...new Set(usedKeys)].filter((key) => !embeddedKeys.has(key));
if (missingKeys.length) throw new Error(`تصاویر تعبیه‌شده برای این کلیدها موجود نیست: ${missingKeys.join(", ")}`);
if (embeddedKeys.size < 10) throw new Error("تعداد تصاویر مرجع تعبیه‌شده کمتر از حد انتظار است.");
if (/images\\.unsplash\\.com|source\\.unsplash\\.com/i.test(html)) throw new Error("تصاویر نمونه Unsplash نباید در سایت نهایی وجود داشته باشند.");

const fragments = [...html.matchAll(/\\bhref=["']#([^"']+)["']/g)].map((match) => match[1]);
const broken = fragments.filter((target) => !idSet.has(target));
if (broken.length) throw new Error(`پیوندهای داخلی بدون مقصد: ${[...new Set(broken)].join(", ")}`);

const galleryItems = [...html.matchAll(/class=["']pic["'][^>]*data-c=["']([^"']+)["'][^>]*data-k=["']([^"']+)["']/g)];
if (galleryItems.length < 10) throw new Error("گالری باید دست‌کم ده تصویر مرجع داشته باشد.");
const categories = new Set(galleryItems.map((match) => match[1]));
for (const category of ["wedding", "kids", "street"]) {
  if (!categories.has(category)) throw new Error(`دسته‌بندی گالری مفقود است: ${category}`);
}

for (const field of ["n", "ph", "t", "pk", "d", "lc", "m"]) {
  if (!new RegExp(`id=["']${field}["']`).test(html)) throw new Error(`فیلد رزرو مفقود است: ${field}`);
}
for (const feature of ["aria-pressed", "role=\"dialog\"", "prefers-reduced-motion", ":focus-visible", "IntersectionObserver"]) {
  if (!html.includes(feature)) throw new Error(`ویژگی دسترس‌پذیری یا تجربه کاربری مفقود است: ${feature}`);
}

console.log(`ساختار نیمول گرافی معتبر است؛ ${embeddedKeys.size} تصویر داخلی، ${galleryItems.length} کارت گالری و ${fragments.length} پیوند داخلی بررسی شد.`);
