# تحویل پروژه به نشست بعدی

## پروژه
Nimlgraphy — وب‌سایت شخصی استاتیک عکاسی نیما
مخزن: https://github.com/amirali4602/Nimlgraphy

## تصمیم فنی
فقط HTML، CSS و JavaScript خالص با ES Modules؛ بدون framework، backend، API یا پایگاه داده. Playwright فقط ابزار CI است. مکالمه انگلیسی و اسناد مخزن فارسی باشند.

## وضعیت فعلی
- main آخرین بار با SHA `53435e78270f45b3851c99fd1a59092fb78b3668` تأیید شده؛ قبل از هر اقدام وضعیت زنده را تازه‌سازی کن.
- PR #9 باز است: https://github.com/amirali4602/Nimlgraphy/pull/9
- شاخه: `feat/sprint-06-gallery-integrity`.
- تغییرات Sprint 6 شامل اعتبارسنجی داده گالری، آزمون‌های واحد و آزمون مرورگر است.
- run `53005543089` روی SHA `bb99b80b713238d08a71cbfae46dbc1fe280481d` به‌خاطر آزمون مرورگر شکست خورد؛ تست بلافاصله پس از resize وضعیت منو را بررسی می‌کرد.
- در `scripts/browser-check.js` انتظار برای بسته‌شدن منوی موبایل پس از تغییر breakpoint اضافه شده است.
- commit `ef7194f4b47a3d4de2f898e59fc0599c778c9e69` run `53011234326` را آغاز کرد، اما این SHA بعداً با اصلاح قالب log به‌روزرسانی شد.
- head جاری را از GitHub بخوان. هیچ run قدیمی را به‌عنوان تأیید head جدید حساب نکن.
- PR تا CI کامل موفق روی head دقیق و بررسی reviewها ادغام نشود.

## اولین اقدامات نشست بعد
1. تازه‌سازی main، PR #9، branch، changed paths، reviews، review threads و Actions.
2. تعیین SHA دقیق head فعلی PR.
3. پیدا کردن CI run مربوط به همان SHA؛ اگر وجود ندارد، با commit بی‌ضرورت یا شاخه تکراری اقدام نکن. از تغییر مستند/مفید بعدی برای trigger کردن CI استفاده کن یا workflow dispatch موجود را بررسی کن.
4. همه jobها و log آزمون مرورگر را بررسی کن.
5. در صورت شکست، علت را از log مشخص و اصلاح کن؛ سپس CI را دوباره روی head نهایی اجرا کن.
6. فقط پس از موفقیت کامل CI و نبود blocker، PR #9 را squash merge کن و SHA جدید main را تأیید کن.
7. سپس Sprint 7 را اجرا کن.

## Sprint 7 — عملکرد و پایداری تصاویر
- ابعاد/نسبت تصاویر و جلوگیری از layout shift.
- fallback دسترس‌پذیر برای تصاویر خراب.
- مدیریت loading و error state.
- lazy loading و decoding مناسب.
- آزمون مرورگر برای خطای بارگذاری تصویر و پایداری کارت‌ها.
- بدون فریم‌ورک یا وابستگی runtime جدید.

## GitHub Pages
- راهنمای انتشار در `docs/DEPLOYMENT.md`.
- workflow دستی در `.github/workflows/deploy.yml` با `workflow_dispatch`.
- وضعیت Pages باید از تنظیمات واقعی مخزن و نتیجه deploy بررسی شود.
- تا پیش از deploy موفق و تأیید URL، سایت را live اعلام نکن.
- تصاویر فعلی نمونه‌اند؛ اطلاعات تماس، مکان، پروژه‌ها و دامنه واقعی نیما را جعل نکن.

## قواعد الزامی
- تمام اسناد مخزن فارسی باشند.
- CI فقط برای SHA دقیق همان PR معتبر است.
- review blockerها و changed paths بررسی شوند.
- PR فقط پس از موفقیت کامل CI و نبود blocker squash merge شود.
- پایان هر نشست، PROJECT_STATE.md، ROADMAP.md و CHATGPT_HANDOFF.md به‌روز و یک پرامپت ادامه آماده کپی درج شود.

## پرامپت آماده نشست بعد
«Nimlgraphy را ادامه بده: https://github.com/amirali4602/Nimlgraphy

ابتدا وضعیت زنده main، PR #9، شاخه‌ها، changed paths، reviewها، review threads و Actions را تازه‌سازی کن. main قبلاً روی `53435e78270f45b3851c99fd1a59092fb78b3668` بوده، اما SHA فعلی را از GitHub بخوان.

PR #9 در شاخه `feat/sprint-06-gallery-integrity` است. head دقیق را از GitHub بخوان و فقط CI همان SHA را معتبر بدان. runهای قدیمی `53003403999`، `53003448453`، `53005543089` و `53011234326` را به‌عنوان تأیید head جدید حساب نکن. همه jobها و log آزمون مرورگر را بررسی کن. در صورت شکست، اصلاح کن و CI را دوباره روی head دقیق اجرا کن. فقط پس از موفقیت کامل و نبود blocker، squash merge کن و SHA جدید main را تأیید کن.

سپس Sprint 7 را اجرا کن: عملکرد و پایداری رسانه گالری، ابعاد تصویر، جلوگیری از layout shift، fallback دسترس‌پذیر برای تصاویر خراب، loading/error state و آزمون مرورگر. فقط HTML/CSS/Vanilla JavaScript حفظ شود. مستندات فارسی بمانند. وضعیت واقعی GitHub Pages را بررسی کن و تا پیش از deploy موفق و تأیید URL، سایت را live اعلام نکن. در پایان هر سه سند وضعیت/نقشه‌راه/handoff و پرامپت ادامه را به‌روز کن.»
