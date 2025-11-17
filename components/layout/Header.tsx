"use client";

import Link from "next/link";
import { ShoppingCart, Heart, Menu, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import { useWishlistStore } from "@/lib/store/wishlist";
import { useLanguageStore } from "@/lib/store/language";
import { useState } from "react";

export default function Header() {
  const { totalItems } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { locale, setLocale, t } = useLanguageStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto">
        {/* Top Bar */}
        <div className="flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <h1 className="text-xl font-playfair font-bold text-secondary">
              {t("استودیو النازاشرفی", "Elnaz Ashrafi Studio")}
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium transition-colors hover:text-secondary"
            >
              {t("خانه", "Home")}
            </Link>
            <Link
              href="/shop"
              className="text-sm font-medium transition-colors hover:text-secondary"
            >
              {t("فروشگاه", "Shop")}
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium transition-colors hover:text-secondary"
            >
              {t("درباره هنرمند", "About")}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocale(locale === "fa" ? "en" : "fa")}
              className="text-sm"
            >
              {locale === "fa" ? "EN" : "FA"}
            </Button>

            {/* Search */}
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
              <span className="sr-only">{t("جستجو", "Search")}</span>
            </Button>

            {/* Wishlist */}
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-xs text-white">
                    {wishlistItems.length}
                  </span>
                )}
                <span className="sr-only">{t("علاقه‌مندی‌ها", "Wishlist")}</span>
              </Button>
            </Link>

            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-xs text-white">
                    {totalItems}
                  </span>
                )}
                <span className="sr-only">{t("سبد خرید", "Cart")}</span>
              </Button>
            </Link>

            {/* User */}
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">{t("حساب کاربری", "Account")}</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">{t("منو", "Menu")}</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t py-4 px-4 space-y-3">
            <Link
              href="/"
              className="block text-sm font-medium transition-colors hover:text-secondary"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("خانه", "Home")}
            </Link>
            <Link
              href="/shop"
              className="block text-sm font-medium transition-colors hover:text-secondary"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("فروشگاه", "Shop")}
            </Link>
            <Link
              href="/about"
              className="block text-sm font-medium transition-colors hover:text-secondary"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("درباره هنرمند", "About")}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
