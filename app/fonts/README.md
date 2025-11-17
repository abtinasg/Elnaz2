# راهنمای نصب فونت‌ها | Font Installation Guide

## فونت Vazirmatn (فارسی)

### دانلود

فونت Vazirmatn را از لینک زیر دانلود کنید:
https://github.com/rastikerdar/vazirmatn/releases

### فایل‌های مورد نیاز

سه فایل زیر را در این پوشه قرار دهید:

1. **Vazirmatn-Regular.woff2** (وزن 400)
2. **Vazirmatn-Medium.woff2** (وزن 500)
3. **Vazirmatn-Bold.woff2** (وزن 700)

### مراحل نصب

1. از صفحه releases مخزن GitHub، آخرین نسخه را دانلود کنید
2. فایل zip را استخراج کنید
3. از پوشه `fonts/webfonts/`، فایل‌های woff2 با وزن‌های مشخص شده را کپی کنید
4. فایل‌ها را در این پوشه (`app/fonts/`) قرار دهید

### نام‌گذاری فایل‌ها

مطمئن شوید نام فایل‌ها دقیقاً به صورت زیر است:
- `Vazirmatn-Regular.woff2`
- `Vazirmatn-Medium.woff2`
- `Vazirmatn-Bold.woff2`

## فونت‌های انگلیسی

فونت‌های Playfair Display و Inter از Google Fonts به صورت خودکار لود می‌شوند.
نیازی به دانلود و قرار دادن فایل ندارند.

## استفاده در پروژه

فونت‌ها در فایل `app/layout.tsx` تنظیم شده‌اند و از طریق CSS variables در دسترس هستند:

- `font-playfair` - برای عناوین
- `font-inter` - برای متن انگلیسی
- `font-vazir` - برای متن فارسی (default)

## تست

پس از قرار دادن فایل‌ها، سرور را restart کنید:

```bash
npm run dev
```

اگر فونت‌ها به درستی لود نشده باشند، در Console مرورگر خطا نمایش داده می‌شود.
