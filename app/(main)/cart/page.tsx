import { Metadata } from "next";
import CartContent from "@/components/cart/CartContent";

export const metadata: Metadata = {
  title: "سبد خرید | Shopping Cart",
  description: "مشاهده و مدیریت سبد خرید شما",
};

export default function CartPage() {
  return <CartContent />;
}
