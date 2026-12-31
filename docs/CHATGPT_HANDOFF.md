# تحویل پروژه به نشست بعدی

## پروژه
Nimlgraphy — وب‌سایت شخصی استاتیک عکاسی نیما

مخزن: https://github.com/amirali4602/Nimlgraphy

## تصمیم فنی
فقط HTML، CSS و JavaScript خالص با ES Modules؛ بدون framework، backend، API یا پایگاه داده. ارتباط با کاربر انگلیسی و مستندات مخزن فارسی باشند.

## وضعیت GitHub
- PR #5 و PR #7 با موفقیت squash merge شدند؛ PR #6 بسته و superseded شد.
- PR #8 (همگام‌سازی مستندات Sprint 5) با موفقیت squash merge شد.
- merge SHA فعلی ثبت‌شده: `53435e78270f45b3851c99fd1a59092fb78b3668`.
- head دقیق PR #8: `0113b4ac16877dc6383022a2fc74342aa2b40946`.
- CI run `53002775102` روی head دقیق PR #8 موفق شد؛ بررسی ساختار، آزمون‌های Node و آزمون مرورگر کامل شدند.
- برای merge commit مربوط به PR #8، run مجزای push/post-merge در بررسی حاضر پیدا نشد؛ آن را موفق فرض نکن.
- شاخه توسعه Sprint 6: `feat/sprint-06-gallery-integrity`؛ تغییرات پیاده‌سازی شده‌اند اما PR و CI هنوز باید بررسی شوند.

## Sprint 6 — تغییرات پیاده‌سازی‌شده روی branch
- `js/gallery-validation.js`: اعتبارسنجی مستقل داده گالری، شامل ساختار آیتم، شناسه یکتا، دسته‌بندی مجاز، فیلدهای متنی ضروری، URL امن تصویر و نوع featured.
- `scripts/check.js`: بررسی ارجاعات فایل‌های استاتیک و اعتبارسنجی داده‌های واقعی گالری.
- `tests/gallery-validation.test.js`: آزمون داده معتبر، شناسه تکراری، دسته‌بندی ناشناخته، alt خالی، URL ناامن و ساختار نامعتبر.
- پیش از merge، تمام CI را روی head دقیق PR بررسی کن.

## Sprint 5 — انتشار
- راهنمای فارسی در `docs/DEPLOYMENT.md`.
- workflow دستی در `.github/workflows/deploy.yml` با trigger فعلی `workflow_dispatch`.
- artifact فقط شامل `index.html`، `css/`، `js/` و `assets/` است.
- GitHub Pages هنوز با Source=GitHub Actions تنظیم و deploy واقعی آن تأیید نشده است.
- پس از تنظیم دستی Pages و اولین deploy موفق، trigger خودکار push به main را فعال کن.
- URL پیش‌فرض Pages را تا قبل از deploy موفق live معرفی نکن.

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

ابتدا وضعیت زنده main، شاخه‌ها، PRها، changed paths، reviewها، review threads و Actions را تازه‌سازی کن. merge SHA ثبت‌شده main برابر `53435e78270f45b3851c99fd1a59092fb78b3668` است؛ با وضعیت زنده تطبیق بده.

ابتدا PR مربوط به شاخه `feat/sprint-06-gallery-integrity` را بررسی کن. تغییرات Sprint 6 اعتبارسنجی داده‌های گالری را شامل می‌شوند. changed paths، patch، reviewها و review threads را بررسی کن؛ CI را روی head دقیق PR اجرا و نتیجه همه jobها را تأیید کن. در صورت موفقیت کامل و نبود blocker، squash merge کن و merge SHA را از GitHub تأیید کن. در صورت شکست، log را بررسی و اصلاح کن.

پس از آن Sprint بعدی را ادامه بده: بهبود کیفیت و دسترس‌پذیری محتوای گالری و آمادگی انتشار، بدون جعل اطلاعات واقعی نیما. فقط HTML/CSS/Vanilla JavaScript حفظ شود. وضعیت GitHub Pages را بررسی کن؛ اگر دسترسی ابزارها برای تأیید Source ممکن نبود، راهنمای دستی Settings → Pages → Source → GitHub Actions را ارائه کن. تا پیش از deploy موفق، سایت را live اعلام نکن. تمام اسناد فارسی بمانند و در پایان state، roadmap، handoff و پرامپت ادامه به‌روز شوند.»
