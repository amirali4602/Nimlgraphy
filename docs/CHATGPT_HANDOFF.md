# تحویل پروژه به نشست بعدی

## پروژه
Nimlgraphy — وب‌سایت شخصی استاتیک عکاسی نیما

مخزن: https://github.com/amirali4602/Nimlgraphy

## تصمیم فنی
فقط HTML، CSS و JavaScript خالص با ES Modules؛ بدون فریم‌ورک، Express، backend، API یا پایگاه داده. ابزارهای Playwright فقط در CI نصب می‌شوند و بخشی از خروجی سایت نیستند.

## وضعیت GitHub
- PRهای #1 تا #4 ادغام شده‌اند.
- PR #4 (Sprint 3) با CI موفق روی head SHA دقیق `7761a96af98b406563755db83ed647362516dc57` ادغام شد.
- SHA ادغام PR #4 و مبنای Sprint 4: `9952cda6bad21c24bb69670d695da551681f71f0`.
- PR #5 برای Sprint 4 باز است: https://github.com/amirali4602/Nimlgraphy/pull/5
- شاخه: `feat/sprint-04-responsive-refinement`
- آخرین head کد و آزمون مرورگر که CI روی آن موفق شد: `bfd0d99568186d9dd01cafc7a0bde1d495f565ee`.
- CI run شماره `52957050000` روی همین SHA با موفقیت کامل شد؛ بررسی ساختار، ۱۱ آزمون Node.js و آزمون مرورگرها موفق بودند.
- گزارش آزمون مرورگر: Chromium PASS، Firefox PASS، Microsoft Edge PASS و Chromium touch/reduced-motion PASS.
- CI run قبلی `52956952775` به‌علت نرمال‌سازی‌نشدن مسیر ریشه سرور آزمون شکست خورد؛ این ایراد اصلاح و در اجرای موفق بعدی تأیید شد.
- پس از ثبت نتیجه، مستندات PROJECT_STATE و ROADMAP به‌روزرسانی شده‌اند و این handoff نیز اکنون در حال به‌روزرسانی است؛ بنابراین CI باید مجدداً روی head نهایی مستندات اجرا شود.
- PR #5 هنوز ادغام نشده است. QA بصری دستی، لمس واقعی، کنتراست و screen reader هنوز gateهای جداگانه‌اند.

## کارهای Sprint 4
- فایل مستقل `css/responsive.css` برای اصلاحات responsive اضافه شد.
- breakpointهای تبلت، موبایل و نمایشگرهای باریک تا عرض ۳۲۰ پیکسل پوشش داده شده‌اند.
- کنترل‌های لمسی حداقل اندازه ۴۴ پیکسل دارند.
- اندازه lightbox برای viewport کوتاه و حالت افقی بهبود یافته است.
- منوی موبایل با تغییر اندازه به حالت دسکتاپ بسته می‌شود.
- آزمون‌های ساختاری برای breakpointها، کنترل‌های لمسی و رفتار resize اضافه شده‌اند.
- اسکریپت `scripts/browser-check.js` با Playwright اضافه شده است.
- CI مرورگرهای Chromium، Firefox و Microsoft Edge را نصب می‌کند و آزمون‌های overflow، منو، فیلتر، lightbox، صفحه‌کلید، بازیابی focus و landscape را اجرا می‌کند.
- emulation لمس و prefers-reduced-motion نیز در Chromium بررسی می‌شوند.

## محدودیت‌های محتوا و طراحی
- تصاویر Unsplash فقط نمونه نمایشی هستند و نباید عکس واقعی نیما معرفی شوند.
- اطلاعات تماس، تاریخ‌ها، مکان‌ها و توضیحات پروژه‌ها نباید حدس زده شوند.
- دامنه canonical یا تصویر اجتماعی تأییدنشده اضافه نکن.
- Figma قبلاً قابل دسترسی نبود؛ فقط اگر وضعیت دسترسی واقعاً تغییر کرده بود دوباره امتحان کن.
- آزمون headless خودکار جایگزین بررسی بصری دستی روی دستگاه واقعی، لمس واقعی یا screen reader نیست.

## قواعد کار
- ارتباط با کاربر انگلیسی باشد؛ تمام اسناد مخزن فارسی بمانند.
- وضعیت زنده GitHub، PRها، branch head، changed paths، reviewها، review threads و Actions را پیش از ادامه تازه‌سازی کن.
- CI را فقط وقتی موفق اعلام کن که نتیجه به head SHA دقیق همان PR متصل باشد.
- اگر آزمون مرورگر شکست خورد، لاگ دقیق را بررسی و اصلاح کن؛ سپس CI را روی SHA جدید تأیید کن.
- PR فقط پس از موفقیت CI دقیق و نبود مانع review یا merge به‌صورت squash ادغام شود.
- هرگز بدون تأیید محتوایی، اطلاعات یا تصاویر واقعی نیما را جعل نکن.
- پایان هر نشست باید شامل به‌روزرسانی state، roadmap، handoff و پرامپت آماده ادامه باشد.

## پرامپت آماده نشست بعد
«Nimlgraphy را ادامه بده: https://github.com/amirali4602/Nimlgraphy

ابتدا وضعیت زنده main، PR #5، شاخه `feat/sprint-04-responsive-refinement`، head SHA، changed paths، reviewها، review threads و Actions را تازه‌سازی کن. CI run `52957050000` روی SHA دقیق `bfd0d99568186d9dd01cafc7a0bde1d495f565ee` موفق شد. گزارش ثبت‌شده شامل Chromium، Firefox، Microsoft Edge و emulation لمس/reduced-motion است. پس از آن مستندات به‌روزرسانی شده‌اند؛ CI را روی head فعلی PR اجرا و نتیجه را با SHA دقیق تطبیق بده.

اگر CI شکست خورد، لاگ job را بررسی کن و کد یا آزمون را اصلاح کن. آزمون‌های Playwright باید overflow افقی را در عرض‌های ۳۲۰، ۳۶۰، ۴۲۰، ۶۲۰، ۶۲۱، ۸۵۰ و ۱۱۰۰ پیکسل، منوی موبایل و تغییر اندازه به دسکتاپ، فیلتر گالری، باز و بسته‌شدن lightbox با صفحه‌کلید، بازگرداندن focus و حالت landscape بررسی کنند. emulation لمس و reduced-motion نیز باید بررسی شوند.

سایت باید فقط HTML/CSS/Vanilla JavaScript بماند؛ Playwright فقط ابزار CI است و dependency زمان اجرا نیست. آزمون headless را به‌عنوان QA بصری دستی معرفی نکن. اگر امکان مرورگر واقعی وجود ندارد، محدودیت بررسی بصری، لمس واقعی، کنتراست و screen reader را شفاف ثبت کن.

PR را فقط وقتی squash-merge کن که CI روی head دقیق موفق باشد، همه gateهای لازم انجام شده باشند و هیچ review یا merge blocker وجود نداشته باشد. پس از ادغام main و CI پس از merge را بررسی کن. هیچ تصویر، اطلاعات تماس، مکان، تاریخ یا توضیح پروژه واقعی برای نیما جعل نکن. Figma را فقط در صورت تغییر واقعی دسترسی بررسی کن. تمام مستندات را فارسی نگه دار و در پایان PROJECT_STATE.md، ROADMAP.md و CHATGPT_HANDOFF.md و یک پرامپت آماده ادامه را به‌روز کن.»
