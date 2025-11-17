import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const vazir = localFont({
  src: [
    {
      path: "./fonts/Vazirmatn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Vazirmatn-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Vazirmatn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "استودیو النازاشرفی | Elnaz Ashrafi Studio",
    template: "%s | استودیو النازاشرفی",
  },
  description:
    "فروشگاه آنلاین آثار هنری دکتر النازاشرفی - تابلوهای نقاشی و بشقاب‌های سفالی دست‌ساز",
  keywords: [
    "نقاشی",
    "تابلو",
    "سفال",
    "هنر مدرن",
    "هنر ایرانی",
    "النازاشرفی",
    "فروش تابلو",
  ],
  authors: [{ name: "Elnaz Ashrafi" }],
  creator: "Elnaz Ashrafi Studio",
  publisher: "Elnaz Ashrafi Studio",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: "استودیو النازاشرفی",
    title: "استودیو النازاشرفی | Elnaz Ashrafi Studio",
    description:
      "فروشگاه آنلاین آثار هنری دکتر النازاشرفی - تابلوهای نقاشی و بشقاب‌های سفالی دست‌ساز",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "استودیو النازاشرفی",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "استودیو النازاشرفی | Elnaz Ashrafi Studio",
    description:
      "فروشگاه آنلاین آثار هنری دکتر النازاشرفی - تابلوهای نقاشی و بشقاب‌های سفالی دست‌ساز",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${playfair.variable} ${inter.variable} ${vazir.variable}`}
      suppressHydrationWarning
    >
      <body className="font-vazir antialiased">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
