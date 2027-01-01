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
