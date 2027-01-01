# Nimlgraphy

وب‌سایت شخصی و نمونه‌کارهای عکاسی نیما؛ یک وب‌سایت فارسی و راست‌چین، کاملاً استاتیک.

## فناوری‌ها
- HTML5 معنایی
- CSS استاندارد
- JavaScript خالص با ES Modules بومی مرورگر
- بدون framework، bundler، backend یا وابستگی runtime
- Playwright فقط برای آزمون مرورگر در CI

## ساختار پروژه
- `index.html`: سند اصلی، محتوای معنایی و metadata
- `css/tokens.css`: توکن‌های طراحی
- `css/site.css`: استایل فعال سایت و breakpointها
- `js/app.js`: نقطه ورود و راه‌اندازی featureها
- `js/features/`: منطق مستقل ناوبری، گالری، رزرو، قیمت‌گذاری و پست‌ها
- `js/data/`: نگاشت تصاویر و داده پست‌های Telegram
- `assets/`: تصاویر و دارایی‌های عمومی
- `reference/telegram-channel/`: export خام منبع Telegram؛ در Pages منتشر نمی‌شود
- `scripts/` و `tests/`: ابزارهای بررسی و آزمون
- `design/` و `docs/`: مرجع طراحی و مستندات فارسی

جزئیات لایه‌ها و قواعد وابستگی در [مستند معماری](docs/ARCHITECTURE.md) آمده است.

## اجرای محلی
از ریشه مخزن یک سرور استاتیک اجرا کنید:
```bash
python -m http.server 4173
```
سپس `http://localhost:4173` را باز کنید. استفاده از سرور محلی به‌جای بازکردن مستقیم فایل برای ES Modules توصیه می‌شود.

## بررسی کیفیت
```bash
npm test
npm run check
npm run test:browser
```
آزمون مرورگر به Playwright و مرورگرهای نصب‌شده نیاز دارد؛ در CI نصب و اجرا می‌شود.

## محتوا و طراحی
تصاویر و متن‌های موجود باید مطابق منبع واقعی و تأییدشده حفظ شوند. از ساختن biography، عکس، caption یا اطلاعات تماس خودداری کنید. فایل Figma مرجع در `design/figma-reference.md` ثبت شده است.
