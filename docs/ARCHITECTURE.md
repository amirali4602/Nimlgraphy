# معماری فنی پروژه

## نمای کلی
Nimlgraphy یک وب‌سایت تک‌صفحه‌ای، فارسی و کاملاً استاتیک است. مرورگر مستقیماً HTML، CSS، ES Modules و دارایی‌های محلی را دریافت می‌کند. هیچ backend، API اختصاصی، پایگاه داده، framework یا مرحله build وجود ندارد.

`index.html` در ریشه مخزن باقی می‌ماند تا URL ریشه GitHub Pages بدون rewrite یا ابزار build کار کند. این فایل ساختار معنایی، محتوای صفحه، metadata و JSON-LD را نگه می‌دارد؛ CSS و منطق تعاملی در فایل‌های جداگانه قرار دارند.

## ساختار پوشه‌ها
```
/
├── index.html
├── assets/ (favicon، تصاویر portfolio و posts)
├── css/ (tokens.css، site.css)
├── js/
│   ├── app.js
│   ├── data/ (portfolio-images.js، posts.js)
│   └── features/ (images، navigation، router، reveal، gallery، booking، pricing، posts)
├── reference/telegram-channel/
├── scripts/
├── tests/
├── design/
└── docs/
```

## لایه‌ها و مسئولیت‌ها
### HTML
- `index.html` تنها سند صفحه است.
- ساختار، متن‌های تأییدشده، فرم، قیمت‌ها، کنترل‌های ناوبری و JSON-LD در HTML قرار دارند.
- برای CSS یا JavaScript اجرایی از بلوک inline استفاده نمی‌شود؛ JSON-LD استثنا است.
- کلیدهای `data-k` تصاویر به نگاشت مرکزی `js/data/portfolio-images.js` متصل‌اند.

### CSS
- `tokens.css`: مقادیر ریشه و design tokens.
- `site.css`: قواعد فعال صفحه، شامل layout، مؤلفه‌ها و media queryها. ترتیب cascade اصلی هنگام استخراج حفظ شده است تا بازآرایی ساختاری باعث تغییر ناخواسته ظاهر نشود.
- تقسیم بیشتر CSS فقط در صورت وجود مرز مسئولیت روشن و آزمون بصری قابل اتکا انجام شود.

### JavaScript
- `app.js`: composition root؛ فقط featureها را import و initialize می‌کند.
- `data/`: داده‌های بدون وابستگی به DOM؛ نگاشت تصاویر و export پست‌های Telegram.
- `features/`: رفتارهای مستقل صفحه: images، navigation، router، reveal، gallery/lightbox، booking، pricing و posts.
- هر feature فقط DOM و رفتار متعلق به خود را مدیریت می‌کند. ارتباط بین featureها از طریق bootstrap یا eventهای DOM انجام می‌شود، نه import متقابل.

## قواعد وابستگی
1. `app.js` می‌تواند featureها را import کند؛ featureها نباید به `app.js` وابسته شوند.
2. featureها می‌توانند داده‌های `data/` را بخوانند؛ data نباید DOM، window یا featureها را import کند.
3. featureها نباید یکدیگر را import کنند مگر با توجیه روشن.
4. از dependency cycle، global mutable state و selectorهای خارج از محدوده feature تا حد امکان اجتناب شود.
5. از ES Modules بومی و مسیر نسبی با پسوند `.js` استفاده شود؛ bundler لازم نیست.
6. در صورت نبود عنصر اختیاری، initializer باید بدون خطای runtime خارج شود.

## داده و دارایی‌ها
- تصاویر نمونه‌کار در `assets/portfolio/` و تصاویر پست‌ها در `assets/posts/` هستند.
- نگاشت تصاویر پرتفولیو در `js/data/portfolio-images.js` نگهداری می‌شود.
- داده پست‌ها در `js/data/posts.js` قرار دارد؛ caption فقط از منبع Telegram منتقل شده است.
- export خام Telegram در `reference/telegram-channel/` برای provenance نگهداری می‌شود و نباید وارد artifact عمومی شود.
- هیچ تصویر، biography، caption یا اطلاعات تماس جدیدی نباید ساخته یا حدس زده شود.

## آزمون و انتشار
- `scripts/check.js`: اعتبارسنجی HTML، مسیر دارایی‌ها، metadata، import graph، نبود cycle و syntax تمام ماژول‌ها.
- `tests/`: آزمون‌های واحد و ساختاری با Node.js built-in test runner.
- `scripts/browser-check.js`: آزمون تعاملی و واکنش‌گرایی با Playwright در Chromium و Firefox.
- GitHub Actions فقط `index.html`، `css/`، `js/` و `assets/` را به `_site/` کپی می‌کند.
- پوشه‌های `reference/`، `docs/`، `scripts/` و `tests/` عمومی نمی‌شوند.

## تصمیم‌های آگاهانه
این پروژه یک سایت استاتیک کوچک است؛ بنابراین معماری feature-oriented سبک از framework، component runtime یا ساختار چندلایه پیچیده مناسب‌تر است. هدف جداسازی مسئولیت‌ها و کاهش coupling است، نه افزایش تعداد فایل‌ها. تغییرات معماری باید ظاهر و رفتار موجود را حفظ کنند.
