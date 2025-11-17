"use client";

import Link from "next/link";
import { Instagram, Mail, Phone } from "lucide-react";
import { useLanguageStore } from "@/lib/store/language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "@/components/ui/toaster";

export default function Footer() {
  const { t } = useLanguageStore();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast({
          title: t("عضویت موفق", "Success"),
          description: t(
            "شما با موفقیت در خبرنامه عضو شدید",
            "You have successfully subscribed to our newsletter"
          ),
        });
        setEmail("");
      } else {
        throw new Error("Failed to subscribe");
      }
    } catch (error) {
      toast({
        title: t("خطا", "Error"),
        description: t(
          "مشکلی پیش آمده. لطفا دوباره تلاش کنید",
          "Something went wrong. Please try again"
        ),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-lg font-playfair font-bold text-secondary">
              {t("استودیو النازاشرفی", "Elnaz Ashrafi Studio")}
            </h3>
            <p className="text-sm text-muted-foreground">
              {t(
                "آثار هنری دست‌ساز با کیفیت بالا - تابلوهای نقاشی و بشقاب‌های سفالی",
                "Handcrafted art pieces - Paintings and ceramic plates"
              )}
            </p>
            <p className="text-sm text-muted-foreground">
              {t(
                "عضو انجمن نقاشان ایران",
                "Member of Iranian Painters Association"
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">{t("لینک‌های سریع", "Quick Links")}</h4>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                {t("خانه", "Home")}
              </Link>
              <Link
                href="/shop"
                className="text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                {t("فروشگاه", "Shop")}
              </Link>
              <Link
                href="/about"
                className="text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                {t("درباره هنرمند", "About")}
              </Link>
              <Link
                href="/cart"
                className="text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                {t("سبد خرید", "Cart")}
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">{t("تماس با ما", "Contact Us")}</h4>
            <div className="flex flex-col space-y-3">
              <a
                href="tel:+989123456789"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>+98 912 345 6789</span>
              </a>
              <a
                href="mailto:info@elnazashrafi.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>info@elnazashrafi.com</span>
              </a>
              <a
                href="https://instagram.com/elnazashrafi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span>@elnazashrafi</span>
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-semibold">{t("عضویت در خبرنامه", "Newsletter")}</h4>
            <p className="text-sm text-muted-foreground">
              {t(
                "از آخرین آثار و تخفیف‌ها باخبر شوید",
                "Stay updated with latest artworks and discounts"
              )}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder={t("ایمیل شما", "Your email")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? t("در حال ارسال...", "Sending...") : t("عضویت", "Subscribe")}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>
            {t(
              `© ${new Date().getFullYear()} استودیو النازاشرفی. تمامی حقوق محفوظ است.`,
              `© ${new Date().getFullYear()} Elnaz Ashrafi Studio. All rights reserved.`
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
