"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import { useWishlistStore } from "@/lib/store/wishlist";
import { useLanguageStore } from "@/lib/store/language";
import { ProductWithImages } from "@/types";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/components/ui/toaster";

interface ProductCardProps {
  product: ProductWithImages;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem: addToCart } = useCartStore();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
  const { locale, t } = useLanguageStore();
  const [isHovered, setIsHovered] = useState(false);

  const inWishlist = isInWishlist(product.id);
  const mainImage = product.images[0]?.url || "/images/placeholder.jpg";
  const title = locale === "fa" ? product.title : product.titleEn;
  const displayPrice = product.discountPrice || product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();

    if (product.status !== "AVAILABLE") {
      toast({
        title: t("خطا", "Error"),
        description: t("این محصول موجود نیست", "This product is not available"),
        variant: "destructive",
      });
      return;
    }

    addToCart({
      productId: product.id,
      title: product.title,
      titleEn: product.titleEn,
      price: product.price,
      discountPrice: product.discountPrice || undefined,
      image: mainImage,
    });

    toast({
      title: t("به سبد خرید اضافه شد", "Added to cart"),
      description: title,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();

    if (inWishlist) {
      removeFromWishlist(product.id);
      toast({
        title: t("از علاقه‌مندی‌ها حذف شد", "Removed from wishlist"),
      });
    } else {
      addToWishlist({
        productId: product.id,
        title: title,
        price: displayPrice,
        image: mainImage,
      });
      toast({
        title: t("به علاقه‌مندی‌ها اضافه شد", "Added to wishlist"),
      });
    }
  };

  return (
    <Link href={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Card className="overflow-hidden group cursor-pointer h-full flex flex-col">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={mainImage}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Status Badge */}
            {product.status !== "AVAILABLE" && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                {product.status === "SOLD"
                  ? t("فروخته شده", "Sold")
                  : t("رزرو شده", "Reserved")}
              </div>
            )}

            {/* Discount Badge */}
            {product.discountPrice && (
              <div className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded-full text-xs font-medium">
                {Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
              </div>
            )}

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2"
            >
              <Button
                size="icon"
                variant="outline"
                className="bg-white hover:bg-white"
                onClick={handleToggleWishlist}
              >
                <Heart
                  className={`h-5 w-5 ${inWishlist ? "fill-red-500 text-red-500" : ""}`}
                />
              </Button>
              {product.status === "AVAILABLE" && (
                <Button
                  size="icon"
                  variant="outline"
                  className="bg-white hover:bg-white"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="h-5 w-5" />
                </Button>
              )}
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="font-playfair font-semibold text-lg mb-2 line-clamp-1">
              {title}
            </h3>

            <p className="text-sm text-muted-foreground mb-3">
              {product.dimensions} • {locale === "fa" ? product.material : product.materialEn}
            </p>

            <div className="mt-auto">
              <div className="flex items-center gap-2">
                {product.discountPrice ? (
                  <>
                    <span className="text-lg font-bold text-secondary">
                      {formatPrice(product.discountPrice, locale)}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      {formatPrice(product.price, locale)}
                    </span>
                  </>
                ) : (
                  <span className="text-lg font-bold text-secondary">
                    {formatPrice(product.price, locale)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}
