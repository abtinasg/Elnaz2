"use client";

import { useCartStore } from "@/lib/store/cart";
import { useLanguageStore } from "@/lib/store/language";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function CartContent() {
  const { items, totalItems, totalPrice, removeItem, updateQuantity } = useCartStore();
  const { locale, t } = useLanguageStore();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-playfair font-bold mb-2">
            {t("سبد خرید شما خالی است", "Your cart is empty")}
          </h2>
          <p className="text-muted-foreground mb-6">
            {t(
              "هنوز محصولی به سبد خرید اضافه نکرده‌اید",
              "You haven't added any items to your cart yet"
            )}
          </p>
          <Link href="/shop">
            <Button size="lg">
              {t("مشاهده محصولات", "Browse Products")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-playfair font-bold text-secondary mb-8">
        {t("سبد خرید", "Shopping Cart")}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, index) => (
            <motion.div
              key={item.productId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="bg-card border rounded-lg p-4 flex gap-4"
            >
              {/* Image */}
              <Link
                href={`/product/${item.productId}`}
                className="relative w-24 h-24 flex-shrink-0 rounded-md overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt={locale === "fa" ? item.title : item.titleEn}
                  fill
                  className="object-cover"
                />
              </Link>

              {/* Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link
                    href={`/product/${item.productId}`}
                    className="font-semibold hover:text-secondary transition-colors"
                  >
                    {locale === "fa" ? item.title : item.titleEn}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1">
                    {formatPrice(item.discountPrice || item.price, locale)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Price & Remove */}
              <div className="flex flex-col items-end justify-between">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.productId)}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-5 w-5" />
                </Button>

                <p className="font-bold text-lg">
                  {formatPrice(
                    (item.discountPrice || item.price) * item.quantity,
                    locale
                  )}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border rounded-lg p-6 sticky top-20">
            <h2 className="text-xl font-semibold mb-4">
              {t("خلاصه سفارش", "Order Summary")}
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {t("تعداد کالا", "Items")}
                </span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {t("جمع جزء", "Subtotal")}
                </span>
                <span>{formatPrice(totalPrice, locale)}</span>
              </div>

              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-lg">
                  <span>{t("جمع کل", "Total")}</span>
                  <span className="text-secondary">
                    {formatPrice(totalPrice, locale)}
                  </span>
                </div>
              </div>
            </div>

            <Link href="/checkout">
              <Button size="lg" className="w-full">
                {t("تسویه حساب", "Proceed to Checkout")}
              </Button>
            </Link>

            <Link href="/shop">
              <Button variant="outline" size="lg" className="w-full mt-3">
                {t("ادامه خرید", "Continue Shopping")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
