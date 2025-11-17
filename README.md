# 🎨 استودیو النازاشرفی | Elnaz Ashrafi Studio

فروشگاه آنلاین حرفه‌ای برای فروش آثار هنری (تابلوهای نقاشی و بشقاب‌های سفالی دست‌ساز)

A professional e-commerce platform for selling art pieces (paintings and handmade ceramic wall plates)

## ✨ ویژگی‌ها | Features

### Frontend
- ⚡ **Next.js 14** با App Router
- 🎯 **TypeScript** برای type safety
- 🎨 **Tailwind CSS** برای styling
- 🌊 **Framer Motion** برای انیمیشن‌های smooth
- 🧩 **shadcn/ui** برای کامپوننت‌های UI
- 🌐 **Multi-language** (فارسی/انگلیسی) با RTL/LTR support

### Backend
- 🗄️ **Prisma ORM** برای database management
- 🐘 **PostgreSQL** برای ذخیره‌سازی داده
- 🎨 **Sanity.io** برای CMS و مدیریت محتوا

### Features
- 🛒 سبد خرید پیشرفته
- ❤️ سیستم Wishlist
- 🔍 جستجو و فیلتر قدرتمند
- 💳 یکپارچه‌سازی با درگاه زرین‌پال
- 📱 Responsive و mobile-friendly
- ♿ دسترسی‌پذیر (Accessible)
- 🚀 بهینه‌سازی شده برای performance
- 🔍 SEO optimized

## 🚀 نصب و راه‌اندازی | Installation

### پیش‌نیازها | Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm یا yarn

### مراحل نصب | Installation Steps

1. **Clone کردن پروژه**
```bash
git clone <repository-url>
cd elnaz-ashrafi-studio
```

2. **نصب Dependencies**
```bash
npm install
```

3. **تنظیم Environment Variables**

فایل `.env` ایجاد کنید (از `.env.example` کپی کنید):

```bash
cp .env.example .env
```

متغیرهای زیر را تنظیم کنید:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/elnaz_studio"

# Sanity.io
NEXT_PUBLIC_SANITY_PROJECT_ID="your_project_id"
NEXT_PUBLIC_SANITY_DATASET="production"
SANITY_API_TOKEN="your_api_token"

# ZarinPal
ZARINPAL_MERCHANT_ID="your_merchant_id"
NEXT_PUBLIC_ZARINPAL_CALLBACK_URL="http://localhost:3000/api/payment/verify"

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. **راه‌اندازی Database**

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Seed database با داده‌های نمونه
npx prisma db seed
```

5. **اضافه کردن فونت Vazir**

فایل‌های فونت Vazirmatn را در پوشه `app/fonts/` قرار دهید:
- `Vazirmatn-Regular.woff2`
- `Vazirmatn-Medium.woff2`
- `Vazirmatn-Bold.woff2`

دانلود از: https://github.com/rastikerdar/vazirmatn

6. **اضافه کردن تصاویر placeholder**

تصاویر زیر را در پوشه `public/images/` قرار دهید:
- `hero-artwork.jpg` (عکس اصلی Hero section)
- `artist-photo.jpg` (عکس هنرمند)
- `og-image.jpg` (تصویر Open Graph برای شبکه‌های اجتماعی)
- `placeholder.jpg` (placeholder برای محصولات)

7. **اجرای Development Server**

```bash
npm run dev
```

سایت در آدرس http://localhost:3000 در دسترس است.

## 📁 ساختار پروژه | Project Structure

```
elnaz-ashrafi-studio/
├── app/                      # Next.js App Router
│   ├── (main)/              # Main routes
│   │   ├── shop/            # Shop page
│   │   ├── product/         # Product detail
│   │   ├── cart/            # Shopping cart
│   │   ├── checkout/        # Checkout flow
│   │   ├── about/           # About page
│   │   └── admin/           # Admin panel
│   ├── api/                 # API routes
│   │   ├── products/        # Products API
│   │   ├── orders/          # Orders API
│   │   ├── cart/            # Cart API
│   │   ├── payment/         # Payment API
│   │   ├── wishlist/        # Wishlist API
│   │   └── newsletter/      # Newsletter API
│   ├── fonts/               # Font files
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── layout/              # Layout components (Header, Footer)
│   ├── home/                # Homepage components
│   ├── shop/                # Shop components
│   ├── product/             # Product components
│   ├── cart/                # Cart components
│   ├── checkout/            # Checkout components
│   └── admin/               # Admin components
├── lib/
│   ├── prisma/              # Prisma client
│   ├── sanity/              # Sanity client & config
│   ├── utils/               # Utility functions
│   ├── store/               # Zustand stores
│   └── validators/          # Zod validators
├── prisma/
│   └── schema.prisma        # Database schema
├── public/
│   ├── images/              # Public images
│   └── icons/               # Icons
├── types/                   # TypeScript types
└── next.config.mjs          # Next.js config
```

## 🎨 هویت بصری | Brand Identity

### رنگ‌ها | Colors

- **Primary**: `#E8DCC4` (کرم گرم)
- **Secondary**: `#1E3A5F` (آبی تیره)
- **Accent**: `#9CA3AF` (خاکستری متالیک)

### تایپوگرافی | Typography

- **عناوین**: Playfair Display (Serif)
- **متن انگلیسی**: Inter (Sans-serif)
- **متن فارسی**: Vazirmatn

## 🗄️ Database Schema

پروژه شامل models زیر است:

- **User**: کاربران
- **Category**: دسته‌بندی محصولات
- **Product**: محصولات (آثار هنری)
- **ProductImage**: تصاویر محصول
- **Order**: سفارشات
- **OrderItem**: آیتم‌های سفارش
- **Wishlist**: علاقه‌مندی‌ها
- **Newsletter**: اشتراک خبرنامه
- **DiscountCode**: کدهای تخفیف

## 🔧 Scripts

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm run start

# Lint
npm run lint

# Prisma Studio (database GUI)
npx prisma studio

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev
```

## 📦 Dependencies اصلی | Main Dependencies

```json
{
  "next": "14.2.5",
  "react": "^18.3.1",
  "typescript": "^5",
  "tailwindcss": "^3.4.1",
  "framer-motion": "^11.2.10",
  "prisma": "^5.14.0",
  "@prisma/client": "^5.14.0",
  "zustand": "^4.5.2",
  "@sanity/client": "^6.15.20",
  "next-sanity": "^9.3.7"
}
```

## 🌐 راه‌اندازی Sanity CMS

1. ساخت پروژه Sanity.io
2. تنظیم schemas برای محصولات
3. اضافه کردن credentials به `.env`
4. مشاهده مستندات: https://www.sanity.io/docs

## 💳 راه‌اندازی زرین‌پال | ZarinPal Setup

1. ثبت‌نام در https://zarinpal.com
2. دریافت Merchant ID
3. اضافه کردن Merchant ID به `.env`
4. تست با sandbox mode در حین توسعه

## 🚀 Deployment

### Vercel (توصیه می‌شود)

1. Push کردن کد به GitHub
2. Import کردن پروژه در Vercel
3. تنظیم Environment Variables
4. Deploy!

### سایر پلتفرم‌ها

پروژه با هر پلتفرمی که از Next.js 14 پشتیبانی می‌کند، سازگار است.

## 📝 TODO

- [ ] پیاده‌سازی صفحه Shop با فیلترها
- [ ] پیاده‌سازی صفحه Product Detail
- [ ] پیاده‌سازی Cart و Checkout
- [ ] یکپارچه‌سازی کامل با Sanity.io
- [ ] یکپارچه‌سازی کامل با زرین‌پال
- [ ] پنل ادمین
- [ ] AR Preview برای محصولات
- [ ] پشتیبانی از PWA

## 🤝 مشارکت | Contributing

از مشارکت شما استقبال می‌کنیم! لطفاً یک Pull Request ایجاد کنید.

## 📄 لایسنس | License

این پروژه تحت لایسنس MIT است.

## 📞 تماس | Contact

- **Email**: info@elnazashrafi.com
- **Instagram**: @elnazashrafi
- **Phone**: +98 912 345 6789

---

ساخته شده با ❤️ برای استودیو النازاشرافی

Built with ❤️ for Elnaz Ashrafi Studio
