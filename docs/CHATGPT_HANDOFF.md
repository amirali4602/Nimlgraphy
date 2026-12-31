# تحویل پروژه به نشست بعدی

## پروژه
Nimlgraphy — وب‌سایت شخصی استاتیک عکاسی نیما

مخزن: https://github.com/amirali4602/Nimlgraphy

## تصمیم فنی
فقط HTML، CSS و JavaScript خالص با ES Modules؛ بدون framework، backend، API یا پایگاه داده. ارتباط با کاربر انگلیسی و مستندات مخزن فارسی باشند.

## وضعیت GitHub
- PRهای #1 تا #5 ادغام شده‌اند.
- PR #5 (Sprint 4) با squash merge شد؛ SHA: `650e5a27a370a3b479a5d867d24d85b431ae713f`.
- PR #7 (Sprint 5: آماده‌سازی GitHub Pages) با squash merge شد.
- merge SHA و مبنای فعلی main: `631223b8d4b4ae4e85da85ee04c2c4880eda23a6`.
- PR #6 بسته شد و merge نشد؛ PR #7 همان تغییرات نهایی را روی همان head تأییدشده ارائه کرد.
- head ادغام‌شده Sprint 5: `6b506822ed118383b999cd839493f90c20096f8f`.
- CI run `53002482333` روی همین SHA دقیق با موفقیت کامل شد؛ تمام مراحل workflow موفق بودند.
- CI run `53002523849` نیز برای PR #7 روی همین SHA اجرا شده بود؛ در صورت نیاز وضعیت نهایی آن را از Actions دوباره بررسی کن.
- GitHub بسته و merged بودن PR #7 را تأیید کرد و مقایسه main با merge SHA وضعیت identical داشت.
- برای merge commit، run مجزای push/post-merge در بررسی فعلی یافت نشد؛ آن را موفق فرض نکن.

## Sprint 5 — پیاده‌سازی ادغام‌شده
- `docs/DEPLOYMENT.md`: راهنمای فارسی میزبانی، تنظیم Pages، اولین انتشار، artifact، به‌روزرسانی محتوا، دامنه و چک‌لیست.
- `.github/workflows/deploy.yml`: انتشار دستی GitHub Pages با trigger از نوع `workflow_dispatch`.
- workflow از `actions/configure-pages@v5`، `actions/upload-pages-artifact@v3` و `actions/deploy-pages@v4` استفاده می‌کند.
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

ابتدا وضعیت زنده main، شاخه‌ها، PRها، changed paths، reviewها، review threads و Actions را تازه‌سازی کن. مبنای ثبت‌شده main برابر `631223b8d4b4ae4e85da85ee04c2c4880eda23a6` است؛ این مقدار را با وضعیت زنده تطبیق بده. PR #7 ادغام شده و PR #6 بسته و superseded شده است.

اول وضعیت GitHub Pages را بررسی کن. اگر از طریق ابزارها قابل خواندن نبود، از من فقط اقدام دستی لازم را بخواه: Settings → Pages → Source → GitHub Actions. تا پیش از تنظیم، workflow انتشار را اجراشده یا سایت را live اعلام نکن. پس از تنظیم، workflow دستی را اجرا کن، artifact و URL واقعی را بررسی کن و فقط پس از موفقیت، trigger خودکار push به main را فعال کن.

اگر GitHub Pages هنوز آماده نیست، به‌جای توقف، Sprint بعدی را با بهبود آماده‌سازی محتوا، عملکرد، SEO و accessibility ادامه بده. فقط HTML/CSS/Vanilla JavaScript حفظ شود. دامنه canonical، اطلاعات تماس، تصاویر یا جزئیات شخصی نیما را جعل نکن. بررسی بصری دستی، لمس واقعی، zoom، کنتراست و screen reader را پیش از انتشار عمومی پیگیری کن. تمام اسناد فارسی بمانند و در پایان state، roadmap، handoff و پرامپت ادامه را به‌روز کن.»
