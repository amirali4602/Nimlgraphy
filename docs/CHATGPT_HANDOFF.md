# تحویل پروژه به نشست بعدی

## پروژه
Nimlgraphy — وب‌سایت شخصی استاتیک عکاسی نیما
مخزن: https://github.com/amirali4602/Nimlgraphy

## تصمیم فنی
فقط HTML، CSS و JavaScript خالص با ES Modules؛ بدون framework، backend، API یا پایگاه داده. Playwright فقط ابزار CI است. مکالمه انگلیسی و اسناد مخزن فارسی باشند.

## وضعیت GitHub
- PR #9 مربوط به Sprint 6 با squash merge تکمیل شد.
- main SHA پس از merge: `0a58f474e513e3f2ba0b97d8fe57c9c8629c0ad4`.
- CI روی head دقیق پیش از merge یعنی `d96c9cf11ff4aa49949ae35c278b7180fffac625` در runهای `53011355900` و `53011377492` موفق شد؛ تمام مراحل ساختار، واحد و مرورگر موفق بودند.
- PR #10 یک PR موقت برای اجرای CI روی SHA دقیق بود و پس از موفقیت CI بسته شد؛ merge نشده است.
- run پس از merge روی main SHA جدید: `53011478613` با موفقیت کامل شد؛ همه jobها موفق بودند.
- شاخه فعال Sprint 7: `feat/sprint-07-gallery-media-reliability`.

## Sprint 7 — پیاده‌سازی موجود روی شاخه
- `js/main.js`: رزرو ابعاد تصویر گالری، eager/high برای اولین تصویر و lazy برای بقیه، loading state، fallback محلی برای thumbnail و lightbox و alt فارسی هنگام شکست.
- `assets/image-unavailable.svg`: تصویر جایگزین محلی و خنثی.
- `css/responsive.css`: استایل fallback و انیمیشن loading با رعایت reduced-motion.
- `scripts/check.js`: بررسی وجود asset جایگزین.
- `tests/site.test.js`: آزمون ساختاری fallback و loading.
- `scripts/browser-check.js`: شبیه‌سازی شکست درخواست تصویر و بررسی fallback در thumbnail و lightbox.
- این تغییرات هنوز CI و merge نشده‌اند. همه نتایج را روی head دقیق PR Sprint 7 تأیید کن.

## اولین اقدامات نشست بعد
1. تازه‌سازی main، branch، PRها، changed paths، reviews، review threads و Actions.
2. CI پس از merge run `53011478613` روی SHA `0a58f474e513e3f2ba0b97d8fe57c9c8629c0ad4` موفق بوده است؛ در ادامه فقط وضعیت فعلی main را تازه‌سازی کن.
3. بررسی شاخه Sprint 7 و اجرای `npm run check`، `npm test` و Playwright در CI روی SHA دقیق PR.
4. اگر CI شکست خورد، log را بررسی و اصلاح کن.
5. پس از موفقیت کامل و نبود blocker، PR را squash merge کن و SHA جدید main را تأیید کن.
6. سپس Sprint بعدی را با بهبود performance و کیفیت media یا آمادگی Pages ادامه بده.

## GitHub Pages
- راهنمای انتشار در `docs/DEPLOYMENT.md`.
- workflow دستی در `.github/workflows/deploy.yml` با `workflow_dispatch`.
- تنظیم Source در Settings → Pages و deploy زنده هنوز تأیید نشده است.
- تا پیش از deploy موفق و تأیید URL، سایت را live اعلام نکن.
- تصاویر فعلی نمونه‌اند؛ اطلاعات تماس، مکان، پروژه‌ها و دامنه واقعی نیما را جعل نکن.

## قواعد الزامی
- تمام اسناد مخزن فارسی باشند.
- CI فقط برای SHA دقیق همان PR معتبر است.
- review blockerها و changed paths بررسی شوند.
- PR فقط پس از موفقیت کامل CI و نبود blocker squash merge شود.
- پایان هر نشست، PROJECT_STATE.md، ROADMAP.md و CHATGPT_HANDOFF.md و پرامپت ادامه به‌روز شوند.

## پرامپت آماده نشست بعد
«Nimlgraphy را ادامه بده: https://github.com/amirali4602/Nimlgraphy

ابتدا وضعیت زنده main، شاخه Sprint 7، PRها، changed paths، reviews، review threads و Actions را تازه‌سازی کن. main قبلاً روی `0a58f474e513e3f2ba0b97d8fe57c9c8629c0ad4` بوده؛ SHA فعلی را از GitHub بخوان و CI پس از merge run `53011478613` را بررسی کن.

شاخه `feat/sprint-07-gallery-media-reliability` را بررسی کن. تغییرات شامل ابعاد ذاتی تصویر، eager/lazy loading، loading state، fallback محلی SVG برای thumbnail و lightbox و آزمون‌های واحد/مرورگر برای شکست بارگذاری هستند. PR را در صورت نبود، از این branch ایجاد کن. همه CI را روی head دقیق PR اجرا و log همه jobها را بررسی کن. فقط پس از موفقیت کامل و نبود blocker، squash merge کن و SHA جدید main را تأیید کن.

بعد از آن Sprint بعدی را اجرا کن. فقط HTML/CSS/Vanilla JavaScript حفظ شود. مستندات فارسی بمانند. وضعیت واقعی GitHub Pages را بررسی کن و تا پیش از deploy موفق و تأیید URL، سایت را live اعلام نکن. در پایان هر سه سند و پرامپت ادامه را به‌روز کن.»
