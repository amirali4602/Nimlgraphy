# راهنمای انتشار وب‌سایت

## انتخاب میزبان

گزینه پیشنهادی اولیه برای این مخزن **GitHub Pages** است:

- مخزن عمومی است و خروجی وب‌سایت فقط فایل‌های استاتیک HTML، CSS، JavaScript و دارایی‌های محلی است.
- انتشار از طریق GitHub Actions انجام می‌شود؛ نیازی به فریم‌ورک، build system یا سرور اختصاصی نیست.
- فایل‌های سایت در یک پوشه موقت `_site` جمع‌آوری می‌شوند تا فایل‌های توسعه، مستندات و آزمون‌ها وارد artifact عمومی وب‌سایت نشوند.
- هیچ دامنه سفارشی یا canonical URL تنظیم نمی‌شود تا زمانی که دامنه واقعی از صاحب پروژه دریافت و تأیید شود.

GitHub Pages برای مخازن عمومی در GitHub Free در دسترس است. محتوای منتشرشده عمومی خواهد بود؛ پیش از انتشار باید مطمئن شد هیچ داده خصوصی در فایل‌های سایت وجود ندارد.

### گزینه جایگزین: Cloudflare Pages

اگر در آینده preview deployment خودکار برای pull requestها یا کنترل‌های انتشار Cloudflare لازم شد، Cloudflare Pages گزینه جایگزین مناسبی است. اتصال Git آن می‌تواند برای branchها و pull requestها preview ایجاد کند. در تنظیمات پروژه بدون build، فرمان build را خالی/بدون build و پوشه خروجی را مطابق پوشه فایل‌های سایت قرار دهید. برای این پروژه فعلاً GitHub Pages انتخاب ساده‌تر و کم‌وابسته‌تری است.

## آماده‌سازی یک‌باره GitHub Pages

این مرحله باید توسط دارنده دسترسی Admin مخزن انجام شود:

1. مخزن [Nimlgraphy](https://github.com/amirali4602/Nimlgraphy) را باز کنید.
2. وارد **Settings → Pages** شوید.
3. در بخش **Build and deployment**، گزینه **Source** را روی **GitHub Actions** قرار دهید.
4. workflow با نام **Publish static site** در تب Actions قابل اجرا خواهد بود.

تنظیم Pages از طریق اتصال GitHub در این محیط قابل تغییر/تأیید نبود؛ بنابراین این راهنما آن را به‌عنوان کار انجام‌شده گزارش نمی‌کند.

## اولین انتشار

پس از تنظیم Source:

1. به تب **Actions** بروید.
2. workflow با نام **Publish static site** را انتخاب کنید.
3. گزینه **Run workflow** را روی شاخه `main` اجرا کنید.
4. بررسی کنید مراحل اعتبارسنجی، ساخت artifact و deploy همگی موفق باشند.
5. URL واقعی نمایش‌داده‌شده در بخش **Settings → Pages** را باز کنید و صفحه، CSS، تصاویر و ماژول‌های JavaScript را بررسی کنید.

workflow در ابتدا فقط با اجرای دستی فعال است تا پیش از تنظیم Pages، هر push به `main` باعث شکست بی‌مورد deployment نشود. پس از اولین انتشار موفق، می‌توان trigger خودکار `push: main` را به workflow افزود.

## ساختار artifact

workflow فقط این موارد را به `_site` کپی می‌کند:

- `index.html`
- `css/`
- `js/`
- `assets/`
- فایل خالی `.nojekyll`

مستندات، فایل‌های آزمون، تنظیمات Node و فایل‌های مخزن وارد خروجی منتشرشده نمی‌شوند.

## به‌روزرسانی محتوا

1. تصاویر و داده‌های تأییدشده را با راهنمای `GALLERY_CONTENT.md` جایگزین کنید.
2. تغییرات را در یک branch جداگانه انجام دهید.
3. CI و بررسی pull request را کامل کنید.
4. پس از merge به `main`، تا زمانی که trigger خودکار فعال نشده، workflow انتشار را دستی اجرا کنید.
5. پس از deploy، نسخه زنده را در desktop و mobile بررسی کنید.

## دامنه و HTTPS

- دامنه سفارشی را فقط پس از دریافت دامنه واقعی و دسترسی DNS تنظیم کنید.
- فایل `CNAME` یا metadata مربوط به canonical را با دامنه حدسی اضافه نکنید.
- GitHub Pages تنظیمات دامنه و HTTPS را در Settings → Pages نمایش می‌دهد. پس از اتصال دامنه واقعی، وضعیت HTTPS را همان‌جا تأیید کنید.
- URL پیش‌فرض Pages را تا زمان انتشار موفق، URL زنده یا canonical معرفی نکنید.

## کنترل‌های پیش از انتشار عمومی

- [ ] محتوای عمومی مخزن و پوشه سایت از نظر اطلاعات خصوصی بررسی شود.
- [ ] تصاویر نمونه Unsplash با تصاویر واقعی و مجاز جایگزین شوند یا صریحاً نمونه باقی بمانند.
- [ ] اطلاعات تماس و متن معرفی با صاحب محتوا تأیید شوند.
- [ ] بررسی بصری واقعی، لمس، zoom، کنتراست و screen reader انجام شود.
- [ ] workflow انتشار موفق و URL واقعی در GitHub تأیید شود.
- [ ] دامنه سفارشی فقط در صورت دریافت و تأیید تنظیم شود.

## منابع رسمی

- [GitHub Pages: پیکربندی منبع انتشار](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages: workflow سفارشی](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [Cloudflare Pages: اتصال Git](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Cloudflare Pages: انتشار HTML استاتیک](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)


## وضعیت فعلی انتشار — تأیید کاربر

دارنده دسترسی مخزن تأیید کرده است که گزینه **Settings → Pages → Source** روی **GitHub Actions** تنظیم شده است. بنابراین دیگر نیازی به درخواست تنظیم مجدد این گزینه نیست. workflow انتشار با نام **Publish static site** علاوه بر اجرای دستی، پس از فعال‌شدن trigger push روی شاخه main به‌صورت خودکار اجرا خواهد شد. وضعیت live فقط پس از موفقیت job انتشار و تأیید URL واقعی در GitHub Pages ثبت می‌شود.


## نتیجه نخستین انتشار خودکار

- کاربر تأیید کرده است که Pages Source روی **GitHub Actions** تنظیم شده است.
- پس از ادغام PR #17، workflow «Publish static site» با run `53039607855` روی main SHA `2850acda9dc7d906b011a01003256c7a6fee73aa` اجرا و با نتیجه **success** پایان یافت.
- مرحله «انتشار در GitHub Pages» و بارگذاری artifact موفق بودند؛ artifact با نام `github-pages` و شناسه `18360896421` ثبت شده است.
- URL نهایی environment در خروجی ابزار در دسترس این نشست نبود و بازکردن URL عمومی نیز به دلیل محدودیت شبکه ممکن نشد. بنابراین فقط موفقیت عملیات deployment ثبت می‌شود؛ تأیید مستقل URL و بررسی بصری صفحه همچنان در چک‌لیست باقی است.
- workflow اکنون روی push به شاخه `main` نیز اجرا می‌شود و اجرای دستی همچنان فعال است.


## انتشار نهایی تأییدشده — ۱۴۰۵/۱۰/۱۱
- پس از ادغام PR #18، workflow «Publish static site» با run `53133619521` روی SHA دقیق `9e2636fa6946704a8699fe8b05007f238de72fbf` اجرا و با نتیجه **success** پایان یافت.
- هر ۸ مرحله اصلی job انتشار، از پیکربندی Pages و آماده‌سازی artifact تا deploy، موفق بودند.
- artifact با نام `github-pages`، شناسه `18398818293` و اندازه ۹۷۷۱ بایت ایجاد شد.
- لاگ رسمی deploy مقدار environment URL را ثبت کرده است: **https://amirali4602.github.io/Nimlgraphy/**
- URL از لاگ رسمی workflow استخراج شده است؛ با این حال ابزار مرور وب در نشست فعلی نتوانست آن را باز کند. بنابراین موفقیت انتشار و URL ثبت‌شده تأیید شده‌اند، اما بررسی بصری مستقل صفحه در مرورگر هنوز باز است.
- کاربر قبلاً تأیید کرده Source روی GitHub Actions تنظیم شده است؛ تنظیم مجدد از او درخواست نشود.


## انتشار پس از PR #19 — ۱۴۰۵/۱۰/۱۱
- PR #19 با squash merge روی main ادغام شد؛ SHA: `4e8f78a371895b7cbc566b9a4d604a282fc0761b`.
- workflow «Publish static site» با run `53138336089` روی همین SHA با نتیجه **success** پایان یافت؛ هر ۸ مرحله job موفق شدند.
- artifact نهایی `github-pages` با شناسه `18400039180`، اندازه ۹۷۷۱ بایت و digest برابر `sha256:80db849aeffc9aea5b3168584feac5ee84cef3cbf7f7cf810884f495148a1d64` ساخته شد.
- لاگ رسمی مرحله deploy این URL را ثبت کرد: https://amirali4602.github.io/Nimlgraphy/
- deployment فنی تأیید شده است؛ بازکردن مستقل صفحه و بررسی بصری آن در ابزارهای مرورگر این نشست ممکن نشد. این مورد را با موفقیت deployment یکی ندانید.


## وضعیت تغییرات دسترس‌پذیری — PR #20
- PR #20 فقط اصلاح رنگ‌های دسترس‌پذیری، آزمون نسبت کنتراست و همگام‌سازی مستندات را در بر می‌گیرد؛ تغییر مستقیمی در منطق انتشار یا artifact ندارد.
- پس از ادغام PR، اجرای خودکار Pages را روی SHA دقیق main بررسی کن.


## انتشار پس از PR #20 — ۱۴۰۵/۱۰/۱۱
- PR #20 با squash merge روی main ادغام شد؛ SHA: `87e45a836141fc36c1c35c36428c1709f04077e7`.
- CI پیش از merge روی head دقیق PR `6461dee83098420286519fb15fd96d0323051c96` با دو اجرای موفق پایان یافت: `53138636244` و `53138671460`.
- اجرای خودکار «Publish static site» پس از merge با run `53139894434` روی SHA دقیق merge با نتیجه **success** پایان یافت؛ هر ۸ مرحله موفق شدند.
- artifact `github-pages`: شناسه `18401886209`، اندازه ۹۸۲۰ بایت، digest برابر `sha256:ddf27137da71089d2a600a60a4c68720e726808cdc4b145bccbfa18798763f6e`.
- لاگ deploy URL نهایی را تأیید کرد: https://amirali4602.github.io/Nimlgraphy/.


## انتشار پس از ادغام PR #21 — ۱۴۰۵/۱۰/۱۱
- PR #21 با squash merge روی main ادغام شد؛ SHA دقیق: `4be2c6a8edf65a4e6339255247f4d1e76f520108`.
- CI پس از merge با run `53143008659` روی همین SHA موفق شد.
- انتشار خودکار Pages با run `53143008662` روی همین SHA با نتیجه success پایان یافت؛ هر ۸ مرحله job انتشار موفق بودند.
- URL رسمی: https://amirali4602.github.io/Nimlgraphy/
- Chromium عمومی پاسخ HTTP 200 داد؛ آزمون رندر و تعامل اولیه موفق بود، اما axe-core دو مشکل کنتراست در عناصر تزئینی پیدا کرد که در اصلاحیه بعدی ثبت شده‌اند.


## انتشار پس از PR #22 — ۱۴۰۵/۱۰/۱۱
- PR #22 با squash merge روی main ادغام شد؛ SHA دقیق: `706c99176cad5ad677a0e49b0c838ce6ea7d966b`.
- CI پس از merge با run `53143571456` روی همین SHA با نتیجه success پایان یافت.
- Pages deploy با run `53143571530` روی همین SHA با نتیجه success پایان یافت؛ تمام ۸ مرحله اصلی job موفق شدند.
- artifact `github-pages`: شناسه `18403366751`، اندازه ۱۰۱۴۵ بایت، digest برابر `sha256:0510062a7d4492a7434fe9b89129f9cd17df62f18a244fe1e2b933beee65b8dc`.
- URL رسمی سایت: https://amirali4602.github.io/Nimlgraphy/
- بررسی Chromium پس از انتشار HTTP 200 و بارگذاری CSS جدید را تأیید کرد.
- ممیزی axe-core پس از انتشار در عرض‌های 320، 375، 720، 768، 1024 و 1440 پیکسل هیچ violation گزارش نکرد؛ برخی contrast checks به دلیل پس‌زمینه/تصویر در وضعیت incomplete ماندند و باید دستی بررسی شوند.


## Sprint 10 — بازطراحی نیمول گرافی
- نسخه جدید سایت از HTML مرجع ارائه‌شده در گفتگو استفاده می‌کند و تصاویر عکاسی به‌صورت داده‌های داخلی در همان فایل HTML تعبیه شده‌اند؛ بنابراین برای تصاویر پروژه درخواست خارجی Unsplash وجود ندارد.
- عنوان و برند صفحه «نیمول گرافی» است و پنج بخش خانه، نمونه‌کارها، درباره، خدمات و رزرو در یک وب‌سایت استاتیک RTL ارائه می‌شوند.
- انتشار این نسخه فقط پس از موفقیت CI دقیق head PR #25 و ادغام آن انجام شود؛ سپس run انتشار Pages و URL خروجی روی SHA دقیق merge بررسی شود.
- تا وقتی screenshot فایل Figma برای مقایسه بصری قابل دریافت نشده، تطبیق pixel-perfect با Figma تأییدشده محسوب نمی‌شود.



## انتشار Sprint 10 — PR #25 — ۱۴۰۵/۱۰/۱۱
- PR #25 با squash merge ادغام شد؛ SHA دقیق main: `74086b4113b0b9e09476ed806f12cc43807a5a0c`.
- CI پس از merge روی همین SHA با run `53149345241` موفق شد؛ همه مراحل ساختار، unit و آزمون‌های Playwright مرورگر موفق بودند.
- workflow «Publish static site» با run `53149345269` روی همین SHA با نتیجه success پایان یافت؛ artifact `github-pages` شناسه `18406210689`، اندازه ۱٬۲۲۴٬۳۶۷ بایت، digest برابر `sha256:db1a2395ea485312280aab2c340066087e8f3e44eac10bb380803960c8a30d1f`.
- لاگ رسمی مرحله deploy مقدار environment URL را ثبت کرد: https://amirali4602.github.io/Nimlgraphy/ .
- این موفقیت، انتشار فنی را تأیید می‌کند؛ بررسی بصری مستقل URL در این نشست به دلیل محدودیت شبکه انجام نشد.
- HTML جدید تمام CSS/JavaScript اصلی را درون خود دارد؛ workflow فعلی علاوه بر index.html، پوشه‌های قدیمی css، js و assets را نیز در artifact کپی می‌کند. این فایل‌های قدیمی توسط HTML جدید فراخوانی نمی‌شوند، اما پاک‌سازی آن‌ها می‌تواند در sprint نگهداشت جداگانه بررسی شود.


## دارایی‌های Sprint 11 و محدوده انتشار
- سکشن پست‌های کانال از تصاویر منتخب/thumbnailهای موجود در `assets/posts/` استفاده می‌کند؛ این مسیر بخشی از پوشه `assets/` و در نتیجه در artifact عمومی Pages قرار می‌گیرد.
- workflow فقط `index.html` و پوشه‌های `css`، `js` و `assets` را به `_site` کپی می‌کند. پوشه `reference/`، شامل export خام Telegram، در این فهرست نیست و نباید به artifact عمومی اضافه شود.
- بررسی ساختاری این سیاست در `scripts/check.js` انجام می‌شود؛ آزمون CI وجود همه ۵۱ فایل رسانه‌ای مورد استفاده در داده پست‌ها را کنترل می‌کند.


## اعتبارسنجی Sprint 11 پیش از انتشار
- PR اجرایی #29 با head `eceeb8f982362fbe15a254628c127ecb8087d20f` در CI run `53156494868` با نتیجه success اعتبارسنجی شد.
- این run شامل ساختار، unit tests و مرورگرهای Chromium و Firefox است.
- هنوز این SHA در main ادغام نشده و انتشار Pages مربوط به Sprint 11 انجام نشده است. فقط پس از squash merge، CI و deployment را روی SHA دقیق merge بررسی کن.
- artifact باید شامل `assets/posts/` باشد و فاقد پوشه خام `reference/` بماند.


## انتشار Sprint 11 — PR #29
- merge SHA: `5e9f82dbce5b9b03ca35e459c24884178233fbb6`.
- CI پس از merge run `53156804433` روی همین SHA با نتیجه success.
- Pages run `53156804276` روی همین SHA با نتیجه success؛ تمام مراحل deploy موفق شدند.
- artifact `github-pages` با شناسه `18408147899`، اندازه ۲٬۹۹۴٬۴۵۵ بایت و digest `sha256:b650fd65fde117b991096d3ff7303b1346cd34ea0f374d029dfd10dc390576f2`.
- URL رسمی environment: https://amirali4602.github.io/Nimlgraphy/
- workflow کپی عمومی را به `index.html`، `css`، `js` و `assets` محدود می‌کند؛ پوشه خام `reference/` وارد artifact نمی‌شود. تصاویر پست‌ها از `assets/posts/` منتشر می‌شوند.
- بازبینی بصری مستقل صفحه زنده به دلیل محدودیت دسترسی مرورگر انجام نشد؛ CI و deployment موفق‌اند، ولی بررسی دستی دسکتاپ/موبایل همچنان توصیه می‌شود.


## انتشار پس از Sprint 13 — PR #38
- merge SHA: `b7ad1b726106ac83adc60442a507f6a1e1ac39a5`.
- CI run `53161624517` و Pages deploy run `53161624545` روی همین SHA موفق شدند.
- artifact `18410356836`، حجم ۲٬۹۸۷٬۱۵۸ بایت، digest `sha256:cbf245840a7242e21500e6286ba8e98cc9e624cc5b2071193fad9ca11294f96e`.
- محتوای artifact بررسی شد؛ `index.html`، `css/`، `js/`، `assets/`، `robots.txt` و `sitemap.xml` موجودند و پوشه خام `reference/` منتشر نشده است.
