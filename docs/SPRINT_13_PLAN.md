# Sprint 13 — بازآرایی معماری و پاک‌سازی ساختار

## هدف
استخراج پیاده‌سازی واقعی فعال از HTML، جداسازی مسئولیت‌ها در ماژول‌های کوچک و حذف کدهای قدیمی؛ بدون تغییر ظاهر، محتوا یا رفتار سایت.

## baseline
- Base main پس از ادغام اصلاحیه Figma: `50f10facdfee71581efea62eb5b4dedd9172ed69`.
- HTML اصلی: ۴۲٬۴۸۰ بایت پیش از refactor.
- پیاده‌سازی فعال شامل یک stylesheet و یک application script بزرگ inline بود.
- تنها ماژول خارجی بارگذاری‌شده در HTML، `js/posts.js` بود.
- `js/main.js`، `js/gallery-data.js`، `js/gallery-validation.js` و دو CSS قدیمی در مسیر اجرای صفحه نبودند.
- آرشیو خام Telegram در `refrence/telegram channel/` نام‌گذاری نادرست و دارای فاصله بود.

## تصمیم معماری
- HTML در ریشه؛ JSON-LD در HTML مجاز است.
- CSS فعال به `tokens.css` و `site.css` منتقل شود؛ ترتیب cascade حفظ شود.
- JavaScript با ES Modules بومی به یک bootstrap و feature modules تقسیم شود.
- داده‌ها در `js/data/` و رفتارها در `js/features/` قرار گیرند.
- آرشیو خام Telegram به `reference/telegram-channel/` منتقل شود و از Pages artifact خارج بماند.
- هیچ framework، bundler، backend یا runtime dependency اضافه نشود.

## محدوده
- انتقال رفتارهای تصویر، navigation/router، reveal، gallery/lightbox، booking، pricing و Telegram posts.
- انتقال نگاشت تصاویر و داده پست‌ها به لایه data.
- حذف prototype files بدون مصرف و آزمون‌های وابسته.
- بازنویسی structural checks و به‌روزرسانی مستندات.
- آزمون unit، browser، responsive و Pages artifact.

## معیار پذیرش
- حفظ hash navigation، menu، reveal، filter، lightbox، booking، pricing، posts pagination و dialog.
- نبود inline CSS و application script؛ JSON-LD مستثنا است.
- نبود import path شکسته یا circular dependency.
- syntax check همه ماژول‌ها.
- حفظ ۱۷ تصویر پرتفولیو، ۲۷ پست و ۵۱ تصویر Telegram.
- موفقیت Chromium و Firefox در عرض‌های تست‌شده.
- Pages artifact فقط شامل HTML، CSS، JS و assets باشد.
- بدون تغییر در متن، تصویر، caption، قیمت و اطلاعات تماس.


## نتیجه اجرای Sprint 13
- PR اجرایی: #38؛ شاخه `feat/sprint-13-clean-architecture`.
- head تأییدشده در آزمون‌ها: `6ae9da6e630015d2539f93b9cbc0094a52ae393f`.
- CI دقیق head در run `53161298591` با نتیجه success پایان یافت.
- بررسی ساختار، آزمون‌های واحد، نصب Playwright و آزمون تعاملی/واکنش‌گرایی مرورگرها موفق شدند.
- آزمون مرورگر روی Chromium و Firefox و عرض‌های ۳۲۰ تا ۱۴۴۰ پیکسل اجرا شد.
- حجم فایل HTML از ۴۲٬۴۸۰ بایت به ۲۰٬۱۳۶ بایت رسید؛ کاهش ۵۲٫۶٪. CSS فعال به دو فایل خارجی منتقل شد.
- ۱۷ تصویر پرتفولیو، ۲۷ پست و ۵۱ تصویر Telegram حفظ شدند.
- ۱۴۷ فایل آرشیو خام Telegram بدون تغییر محتوا به `reference/telegram-channel/` منتقل شدند.
- PR و deployment پس از merge باید روی SHA نهایی دوباره تأیید شوند؛ تا پیش از آن انتشار نهایی این Sprint ثبت نشود.


## تأیید نهایی پس از merge
- PR #38 با squash merge ادغام شد؛ merge SHA و main نهایی: `b7ad1b726106ac83adc60442a507f6a1e1ac39a5`.
- CI پس از merge run `53161624517` روی همین SHA با نتیجه success؛ بررسی ساختار، unit، Chromium و Firefox موفق شدند.
- Pages deploy run `53161624545` روی همین SHA با نتیجه success.
- artifact ID `18410356836`؛ حجم ZIP برابر ۲٬۹۸۷٬۱۵۸ بایت؛ digest برابر `sha256:cbf245840a7242e21500e6286ba8e98cc9e624cc5b2071193fad9ca11294f96e`.
- محتوای `artifact.tar` بازبینی شد: `index.html`، دو stylesheet، تمام ماژول‌های JS، دارایی‌های عمومی، `robots.txt` و `sitemap.xml` حاضرند؛ آرشیو `reference/telegram-channel/` وارد artifact نشده است.
- Issue #37 بسته شد؛ پس از closeout، PR باز و Issue باز وجود ندارد.
