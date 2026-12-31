# تحویل پروژه به نشست بعدی

## پروژه
Nimlgraphy — وب‌سایت شخصی استاتیک عکاسی نیما

مخزن: https://github.com/amirali4602/Nimlgraphy

## تصمیم فنی
فقط HTML، CSS و JavaScript خالص با ES Modules؛ بدون framework، backend، API یا پایگاه داده. ارتباط با کاربر انگلیسی و مستندات مخزن فارسی باشند.

## وضعیت GitHub
- PRهای #1 تا #5 ادغام شده‌اند.
- PR #5 (Sprint 4) با روش squash ادغام شد.
- merge SHA و مبنای main: `650e5a27a370a3b479a5d867d24d85b431ae713f`.
- head نهایی PR #5: `081ff42aecea24b7c696414234557ce0ab96a1a8`.
- CI run `52999487353` روی head دقیق PR موفق شد؛ تمام مراحل workflow موفق بودند.
- GitHub بسته و merged بودن PR #5 را تأیید کرد و مقایسه main با merge SHA وضعیت identical داشت.
- run مجزای push/post-merge برای merge SHA در بررسی فعلی یافت نشد؛ آن را موفق فرض نکن.
- شاخه فعال Sprint 5: `feat/sprint-05-static-deployment` (بر پایه merge SHA بالا).

## Sprint 5 — تغییرات ثبت‌شده در branch
- `docs/DEPLOYMENT.md`: راهنمای فارسی انتخاب میزبان، تنظیم Pages، اولین انتشار، artifact، به‌روزرسانی محتوا، دامنه و چک‌لیست انتشار.
- `.github/workflows/deploy.yml`: انتشار دستی GitHub Pages با trigger از نوع `workflow_dispatch`.
- workflow آزمون‌های `npm run check` و `npm test` را اجرا می‌کند.
- فقط `index.html`، `css/`، `js/` و `assets/` در پوشه `_site` قرار می‌گیرند؛ docs و تست‌ها وارد artifact نمی‌شوند.
- GitHub Pages از طریق Settings هنوز روی GitHub Actions تنظیم نشده و deploy واقعی انجام نشده است.
- تنظیم Pages با ابزارهای موجود قابل تغییر نبود؛ راهنمای دستی در DEPLOYMENT.md آمده است.
- پس از تنظیم Source و اولین deploy موفق، trigger خودکار push به main را فعال کن.
- Cloudflare Pages جایگزین دارای preview deployment برای branch و PR است.

## محدودیت‌ها
- تصاویر Unsplash صرفاً نمونه هستند.
- اطلاعات تماس، مکان، تاریخ، پروژه‌ها، دامنه و هویت واقعی را جعل نکن.
- GitHub Pages محتوای منتشرشده را عمومی می‌کند؛ پیش از انتشار داده حساس را حذف کن.
- بررسی بصری دستی، لمس واقعی، zoom، کنتراست و screen reader هنوز در چک‌لیست پیش از انتشار عمومی هستند.
- Figma قبلاً در دسترس نبود؛ فقط اگر وضعیت دسترسی واقعاً تغییر کرد دوباره بررسی شود.

## قواعد ادامه
- ابتدا وضعیت زنده main، branch، PRها، changed paths، reviewها، review threads و Actions را تازه‌سازی کن.
- CI را فقط وقتی موفق اعلام کن که روی SHA دقیق همان PR یا commit اجرا شده باشد.
- PRهای واجد شرایط را پس از CI دقیق موفق و نبود blocker به‌صورت squash merge کن.
- همه مستندات مخزن فارسی باشند.
- پایان هر نشست PROJECT_STATE.md، ROADMAP.md، CHATGPT_HANDOFF.md و پرامپت آماده ادامه به‌روز شوند.

## پرامپت آماده نشست بعد
«Nimlgraphy را ادامه بده: https://github.com/amirali4602/Nimlgraphy

ابتدا وضعیت زنده main، شاخه `feat/sprint-05-static-deployment`، PR مرتبط، head SHA، changed paths، reviewها، review threads و Actions را بررسی کن. PR Sprint 5 را بازبینی کن و CI را روی head دقیق اجرا و تأیید کن. در صورت موفقیت کامل و نبود مانع، PR را squash merge کن و merge SHA و main را دوباره بررسی کن.

بعد از merge، بررسی کن GitHub Pages هنوز Source را روی GitHub Actions دارد یا نه؛ اگر از طریق ابزارها قابل خواندن/تغییر نبود، وضعیت را صادقانه ثبت کن و از من فقط اقدام دستی لازم را بخواه: Settings → Pages → Source → GitHub Actions. تا پیش از آن deploy را اجراشده یا سایت را live اعلام نکن. پس از تنظیم، workflow دستی را اجرا کن، خروجی واقعی را بررسی کن و سپس deploy خودکار روی push به main را فعال کن.

فقط HTML/CSS/Vanilla JavaScript حفظ شود. دامنه canonical، اطلاعات تماس، تصاویر یا جزئیات شخصی نیما را جعل نکن. بررسی بصری دستی، لمس واقعی، zoom، کنتراست و screen reader را پیش از انتشار عمومی پیگیری کن. تمام اسناد فارسی بمانند و در پایان state، roadmap، handoff و پرامپت ادامه را به‌روز کن.»
