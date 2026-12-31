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


## اصلاحیه تحویل — ۱۴۰۵/۱۰/۱۰
وضعیت این بخش بر هر وضعیت قدیمی Sprint 7 در بالا اولویت دارد.

- PR #11 با عنوان `feat(sprint-07): improve gallery media reliability` ادغام شد.
- branch: `feat/sprint-07-gallery-media-reliability`.
- head دقیق پیش از merge: `ad9f5ee760a4b074da189b0e6583fbdb9141c6c8`.
- CI دقیق همان head: run `53011927068` با نتیجه success؛ job `validate` و تمام مراحل از جمله Playwright موفق شدند.
- PR #11 changed paths شامل SVG fallback، CSS، JS، تست‌های ساختاری/مرورگر و سه سند فارسی بود. Reviewها و review threads خالی بودند.
- main پس از squash merge: `25a5686473225e4dc30932552f8a992999545b09`.
- CI پس از merge run `53012240241` در لحظه آخرین بررسی queued بود؛ ابتدا وضعیت نهایی آن و تطابق SHA را بررسی کن.
- تنظیم Pages و deploy واقعی هنوز تأیید نشده‌اند؛ سایت را live اعلام نکن.

## اولین اقدامات نشست بعد
1. main، PRها، branchها، issueها و Actions را تازه‌سازی کن.
2. run `53012240241` را بررسی کن و مطمئن شو head SHA آن `25a5686473225e4dc30932552f8a992999545b09` است؛ همه jobها و مراحل را بررسی کن.
3. PR/branch باقی‌مانده Sprint 7 را بررسی و در صورت امن بودن پاک‌سازی کن؛ main را تغییر نده مگر با PR.
4. Sprint 8 را اجرا کن: ممیزی SEO/metadata، responsive images، وزن دارایی‌ها، لینک‌ها، خطاهای مرورگر و دسترس‌پذیری. بهبودها باید بر اساس بررسی واقعی کد و آزمون باشند، نه حدس.
5. وضعیت GitHub Pages را بخوان؛ اگر تنظیم Source یا مجوز آن از طریق ابزارها قابل تغییر نیست، فقط اقدام دستی لازم را دقیق توضیح بده. deploy موفق و URL را مستقل تأیید کن.
6. اسناد فارسی `PROJECT_STATE.md`، `ROADMAP.md` و `CHATGPT_HANDOFF.md` را همگام کن.
7. PR Sprint 8 را فقط پس از CI موفق روی head دقیق و نبود blocker squash merge کن.

## پرامپت آماده نشست بعد
«ادامه بده با Nimlgraphy: https://github.com/amirali4602/Nimlgraphy

مکالمه انگلیسی و تمام اسناد مخزن فارسی باشند. سایت باید فقط HTML/CSS/Vanilla JavaScript ES Modules باشد؛ هیچ framework/backend/database اضافه نکن. اطلاعات شخصی، تصاویر، پروژه‌ها، تماس یا دامنه نیما را جعل نکن.

ابتدا وضعیت زنده main، branchها، PRها، issueها، reviewها، review threads و Actions را تازه‌سازی کن. main پس از merge PR #11 برابر `25a5686473225e4dc30932552f8a992999545b09` است. CI پس از merge run `53012240241` در آخرین بررسی queued بود؛ نتیجه و SHA دقیق را تأیید کن. Sprint 7 / PR #11 ادغام شده؛ head تأییدشده `ad9f5ee760a4b074da189b0e6583fbdb9141c6c8` و CI run `53011927068` موفق بود.

Sprint 8 را اجرا کن: ممیزی و بهینه‌سازی کیفیت انتشار، metadata/SEO، تصاویر responsive و دارایی‌ها، لینک‌ها، خطاهای کنسول و دسترس‌پذیری. هر تغییر باید آزمون‌پذیر باشد. وضعیت واقعی GitHub Pages را بررسی کن و تا پیش از deploy موفق و تأیید URL، سایت را live اعلام نکن. PR را پس از CI موفق روی head دقیق و نبود blocker squash merge کن. در پایان هر نشست سه سند فارسی وضعیت/نقشه‌راه/handoff و پرامپت ادامه را به‌روز کن.»


## اصلاحیه وضعیت — پس از PR #12
- PR #11 با CI موفق روی SHA دقیق `ad9f5ee760a4b074da189b0e6583fbdb9141c6c8` (run `53011927068`) squash merge شد؛ main به `25a5686473225e4dc30932552f8a992999545b09` رسید.
- CI پس از merge PR #11، run `53012240241`، موفق شد.
- PR #12 برای همگام‌سازی اسناد با head `6a56b395f5deb45937b9476db809587bdf46e911` و CI run `53012313525` موفق squash merge شد.
- main فعلی پس از PR #12: `83c482a6a0aceeb43d7b14c99e84ca4d28338d03`.

## Sprint 8 — در حال توسعه
- branch جاری: `feat/sprint-08-publication-integrity` (مستقیماً از main جدید ساخته شده).
- تغییرات: حذف مکان/بیوگرافی و تاریخ‌های تأییدنشده؛ placeholder صریح برای معرفی؛ ابعاد ذاتی و alt مناسب برای تصاویر نمونه.
- آزمون‌های جدید برای عدم بازگشت ادعاهای بی‌منبع و کنترل مشخصات تصاویر.
- PR و CI نهایی هنوز ایجاد/تأیید نشده‌اند.

## اقدامات بعدی
1. PR قدیمی #13 را که از base قبلی منشعب شده و یک commit عقب است، merge نکن؛ از branch تازه `feat/sprint-08-publication-integrity` استفاده کن.
2. PR جدید Sprint 8 را از branch تازه بساز و head دقیق را ثبت کن.
3. CI را روی head دقیق PR اجرا کن؛ تمام jobها و مراحل را بررسی کن. در صورت شکست، log را بررسی و اصلاح کن.
4. ممیزی metadata و لینک‌ها را تکمیل کن، بدون canonical یا دامنه حدسی.
5. وضعیت واقعی Pages را بررسی کن؛ تا deploy موفق و URL تأییدشده، سایت live نیست.
6. پس از موفقیت کامل CI و نبود blocker، PR را squash merge کن و main را دوباره تأیید کن.

## پرامپت آماده ادامه
«Nimlgraphy را ادامه بده: https://github.com/amirali4602/Nimlgraphy

با من انگلیسی صحبت کن و تمام مستندات repository را فارسی نگه دار. فقط HTML/CSS/Vanilla JavaScript ES Modules مجاز است؛ framework/backend/database اضافه نکن. اطلاعات شخصی نیما، مکان، سابقه، تصاویر واقعی، پروژه‌ها، تماس یا دامنه را جعل نکن.

main پس از merge PR #12 برابر `83c482a6a0aceeb43d7b14c99e84ca4d28338d03` است؛ وضعیت زنده را تازه کن. PR #11 و #12 merged هستند. PR قدیمی #13 از base قبلی منشعب شده و نباید بدون بررسی ancestry/mergeability ادغام شود. branch تازه Sprint 8: `feat/sprint-08-publication-integrity`.

ابتدا PR قدیمی #13 و Actions را بررسی کن. برای Sprint 8 از branch تازه PR جدید بساز. تغییرات شامل حذف بیوگرافی/مکان و تاریخ‌های بدون منبع، placeholder شفاف برای معرفی، ابعاد و alt تصاویر نمونه و آزمون‌های ساختاری است. CI باید روی head دقیق PR موفق باشد و همه jobها بررسی شوند. سپس ممیزی metadata/linkها و GitHub Pages را انجام بده؛ تا deploy موفق و URL واقعی تأیید نشود، سایت را live اعلام نکن. در پایان اسناد PROJECT_STATE، ROADMAP، CHATGPT_HANDOFF و پرامپت بعدی را به‌روز کن.»


## اصلاحیه ادامه Sprint 8 — شفافیت محتوای نمونه
- PR #14 ادغام شد؛ head دقیق `feb7efcedeba564603c3c05f42be01e2cdc0397b` و CI run `53012583884` موفق بود.
- main پس از PR #14: `b724880b1da03c8d385ac52786aef5b3cf687a76`.
- CI پس از merge main run `53013263556` نیز با موفقیت کامل شد.
- بازبینی بیشتر نشان داد سال‌های ۱۴۰۲ تا ۱۴۰۴ در داده‌های نمونه گالری به‌صورت metadata واقعی نمایش داده می‌شدند. این داده‌ها حذف شدند؛ کارت‌ها اکنون «تصویر نمونه» نمایش می‌دهند. متن معرفی گالری و تماس نیز خنثی شد.
- branch تکمیلی: `feat/sprint-08-demo-content-clarity`.
- Pages Source هنوز از طریق ابزار قابل تأیید/تنظیم نبود؛ اقدام دستی Admin در Settings → Pages → Source → GitHub Actions لازم است. deploy عمومی را تأییدشده فرض نکن.

### گام بعد
1. PR تکمیلی را بساز و CI را روی head دقیق اجرا کن.
2. همه مراحل CI را بررسی کن؛ پس از موفقیت و نبود blocker، squash merge کن.
3. وضعیت Pages را مجدداً بررسی کن؛ اگر API/connector دسترسی نداد، دستور دستی Settings → Pages را در handoff نگه دار.
4. بعد از تأیید Source توسط کاربر/Admin، workflow `Publish static site` را دستی اجرا کن و deployment URL را از GitHub Actions environment output / Settings → Pages استخراج و با بازکردن صفحه تأیید کن.
5. تا آن زمان هیچ URL را live اعلام نکن.

## پرامپت آماده نشست بعد
«ادامه Nimlgraphy: https://github.com/amirali4602/Nimlgraphy

مکالمه انگلیسی و مستندات repository فارسی باشند. فقط HTML/CSS/Vanilla JS ES Modules. اطلاعات شخصی نیما یا تصاویر و پروژه‌های واقعی را جعل نکن.

main پس از PR #14 برابر `b724880b1da03c8d385ac52786aef5b3cf687a76` است. CI پس از merge run `53013263556` موفق بود. branch تکمیلی `feat/sprint-08-demo-content-clarity` شامل حذف سال‌های ساختگی ۱۴۰۲–۱۴۰۴ از گالری، برچسب صریح «تصویر نمونه»، خنثی‌سازی متن اول‌شخص و آزمون‌های regression است. PR هنوز باید ساخته شود؛ پس از ساخت، CI دقیق head و همه مراحل را بررسی کن و فقط پس از موفقیت squash merge کن.

سپس Pages Source را بررسی کن. اگر API امکان تأیید ندارد، از کاربر بخواه Settings → Pages → Source را روی GitHub Actions تنظیم کند. workflow انتشار دستی است؛ فقط پس از deploy موفق و تأیید URL واقعی، سایت را live اعلام کن. اسناد فارسی PROJECT_STATE، ROADMAP و CHATGPT_HANDOFF و پرامپت بعدی را به‌روز نگه دار.»


### شکست و اصلاح CI در PR #15
- CI run `53013442947` روی head اولیه `626b6fe1768f0ce081e0a61a24c81d90b894001f` در `scripts/check.js` شکست خورد، چون `js/gallery-validation.js` هنوز year را اجباری می‌کرد.
- validator اصلاح شد تا year دیگر لازم نباشد و هر year بدون منبع رد شود؛ آزمون regression نیز اضافه شد.
- head فعلی branch: `9440bee678715d3d7ddc514b70cb5297d0419ba3`.
- اقدام بعدی: وضعیت CI دقیق همین head را تازه کن، همه jobها و مراحل را بررسی کن؛ در صورت شکست log را بخوان و اصلاح کن. تا موفقیت کامل merge نکن.
