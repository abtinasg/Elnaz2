# 🚀 راهنمای سریع راه‌اندازی | Quick Setup Guide

## مراحل اولیه | Initial Steps

### 1. نصب Dependencies
```bash
npm install
```

### 2. تنظیم Environment Variables

فایل `.env` ایجاد کنید:
```bash
cp .env.example .env
```

### 3. تنظیمات Database

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init
```

### 4. اضافه کردن فونت‌ها

فایل‌های Vazirmatn را در `app/fonts/` قرار دهید:
- Vazirmatn-Regular.woff2
- Vazirmatn-Medium.woff2
- Vazirmatn-Bold.woff2

دانلود: https://github.com/rastikerdar/vazirmatn/releases

### 5. اضافه کردن تصاویر

تصاویر زیر را در `public/images/` قرار دهید:
- hero-artwork.jpg
- artist-photo.jpg
- og-image.jpg
- placeholder.jpg

### 6. اجرای Development Server

```bash
npm run dev
```

سایت در http://localhost:3000 در دسترس است.

## ⚠️ نکات مهم

### Database
- نیاز به PostgreSQL دارید
- DATABASE_URL را در .env تنظیم کنید
- می‌توانید از Supabase یا Neon برای PostgreSQL رایگان استفاده کنید

### Sanity.io (اختیاری)
1. ثبت‌نام در https://sanity.io
2. ساخت پروژه جدید
3. اضافه کردن credentials به .env

### ZarinPal (اختیاری)
1. ثبت‌نام در https://zarinpal.com
2. دریافت Merchant ID
3. اضافه کردن به .env

## 📝 TODO برای تکمیل

- [ ] اضافه کردن فونت‌های Vazir
- [ ] اضافه کردن تصاویر اصلی
- [ ] راه‌اندازی PostgreSQL
- [ ] تنظیم Sanity.io (اختیاری)
- [ ] تنظیم ZarinPal (اختیاری)
- [ ] Seed کردن database با داده‌های نمونه
- [ ] تست صفحات مختلف
- [ ] Deploy کردن روی Vercel

## 🎨 صفحات موجود

✅ Homepage با Hero, Featured Collection, About section
✅ Shop/Gallery با فیلترهای پیشرفته
✅ Product Detail با image gallery
✅ Shopping Cart
✅ About page
⏳ Checkout (نیاز به تکمیل)
⏳ Admin Panel (نیاز به تکمیل)
⏳ Payment Integration (نیاز به تکمیل)

## 🔧 Script‌های مفید

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm run start

# Prisma Studio (database GUI)
npx prisma studio

# Type checking
npx tsc --noEmit

# Lint
npm run lint
```

## 🐛 رفع مشکلات رایج

### مشکل فونت‌ها
- مطمئن شوید فایل‌های woff2 در `app/fonts/` هستند
- نام فایل‌ها را چک کنید
- سرور را restart کنید

### مشکل تصاویر
- فعلاً از placeholder images استفاده می‌شود
- برای production تصاویر واقعی اضافه کنید

### مشکل Database
- چک کنید PostgreSQL running است
- DATABASE_URL را بررسی کنید
- Migration‌ها را run کنید

## 📧 پشتیبانی

در صورت بروز مشکل:
1. Console errors را چک کنید
2. README.md کامل را مطالعه کنید
3. از GitHub Issues استفاده کنید

---

ساخته شده با ❤️ برای استودیو النازاشرفی
