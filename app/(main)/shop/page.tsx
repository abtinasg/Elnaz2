import { Metadata } from "next";
import ShopContent from "@/components/shop/ShopContent";

export const metadata: Metadata = {
  title: "فروشگاه | Shop",
  description: "مرور و خرید آثار هنری استودیو النازاشرفی - تابلوهای نقاشی و بشقاب‌های سفالی",
};

export default function ShopPage() {
  return <ShopContent />;
}
