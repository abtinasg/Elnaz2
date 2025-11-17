"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Share2, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart";
import { useWishlistStore } from "@/lib/store/wishlist";
import { useLanguageStore } from "@/lib/store/language";
import { ProductWithImages } from "@/types";
import { formatPrice } from "@/lib/utils";
import { toast } from "@/components/ui/toaster";
import ProductCard from "./ProductCard";

interface ProductDetailContentProps {
  product: ProductWithImages;
  relatedProducts: ProductWithImages[];
}

export default function ProductDetailContent({
  product,
  relatedProducts,
}: ProductDetailContentProps) {
  const { addItem: addToCart } = useCartStore();
  const {
    addItem: addToWishlist,
    removeItem: removeFromWishlist,
    isInWishlist,
  } = useWishlistStore();
  const { locale, t } = useLanguageStore();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const inWishlist = isInWishlist(product.id);
  const title = locale === "fa" ? product.title : product.titleEn;
  const description = locale === "fa" ? product.description : product.descriptionEn;
  const material = locale === "fa" ? product.material : product.materialEn;
  const style = locale === "fa" ? product.style : product.styleEn;
  const displayPrice = product.discountPrice || product.price;

  const handleAddToCart = () => {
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
      image: product.images[0]?.url || "/images/placeholder.jpg",
    });

    toast({
      title: t("به سبد خرید اضافه شد", "Added to cart"),
      description: title,
    });
  };

  const handleToggleWishlist = () => {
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
        image: product.images[0]?.url || "/images/placeholder.jpg",
      });
      toast({
        title: t("به علاقه‌مندی‌ها اضافه شد", "Added to wishlist"),
      });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: description,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: t("لینک کپی شد", "Link copied"),
        description: t("لینک محصول در کلیپبورد کپی شد", "Product link copied to clipboard"),
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-secondary">
            {t("خانه", "Home")}
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-secondary">
            {t("فروشگاه", "Shop")}
          </Link>
          <span>/</span>
          <span className="text-foreground">{title}</span>
        </nav>
      </div>

      {/* Product Details */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-square rounded-lg overflow-hidden bg-muted"
            >
              <Image
                src={product.images[selectedImageIndex]?.url || "/images/placeholder.jpg"}
                alt={product.images[selectedImageIndex]?.alt || title}
                fill
                className="object-cover"
                priority
              />

              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90"
                    onClick={() =>
                      setSelectedImageIndex((prev) =>
                        prev === 0 ? product.images.length - 1 : prev - 1
                      )
                    }
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90"
                    onClick={() =>
                      setSelectedImageIndex((prev) =>
                        prev === product.images.length - 1 ? 0 : prev + 1
                      )
                    }
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </>
              )}
            </motion.div>

            {/* Thumbnail Grid */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index
                        ? "border-secondary scale-105"
                        : "border-border"
                    }`}
                  >
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title & Price */}
            <div>
              <h1 className="text-4xl font-playfair font-bold text-secondary mb-4">
                {title}
              </h1>

              <div className="flex items-center gap-4">
                {product.discountPrice ? (
                  <>
                    <span className="text-3xl font-bold text-secondary">
                      {formatPrice(product.discountPrice, locale)}
                    </span>
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(product.price, locale)}
                    </span>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {Math.round(
                        ((product.price - product.discountPrice) / product.price) * 100
                      )}
                      % {t("تخفیف", "OFF")}
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-secondary">
                    {formatPrice(product.price, locale)}
                  </span>
                )}
              </div>
            </div>

            {/* Status */}
            <div>
              {product.status === "AVAILABLE" ? (
                <span className="inline-flex items-center gap-2 text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-600" />
                  {t("موجود", "Available")}
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 text-red-600">
                  <span className="h-2 w-2 rounded-full bg-red-600" />
                  {product.status === "SOLD"
                    ? t("فروخته شده", "Sold")
                    : t("رزرو شده", "Reserved")}
                </span>
              )}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-lg font-semibold mb-2">
                {t("توضیحات", "Description")}
              </h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {description}
              </p>
            </div>

            {/* Specifications */}
            <div className="border-t pt-6 space-y-3">
              <h2 className="text-lg font-semibold mb-4">
                {t("مشخصات", "Specifications")}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-muted-foreground">
                    {t("ابعاد", "Dimensions")}
                  </span>
                  <p className="font-medium">{product.dimensions}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">
                    {t("متریال", "Material")}
                  </span>
                  <p className="font-medium">{material}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">
                    {t("سال ساخت", "Year")}
                  </span>
                  <p className="font-medium">{product.year}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">
                    {t("سبک", "Style")}
                  </span>
                  <p className="font-medium">{style}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              {product.status === "AVAILABLE" && (
                <Button size="lg" className="flex-1" onClick={handleAddToCart}>
                  <ShoppingCart className="ml-2 h-5 w-5" />
                  {t("افزودن به سبد خرید", "Add to Cart")}
                </Button>
              )}

              <Button
                size="lg"
                variant="outline"
                onClick={handleToggleWishlist}
              >
                <Heart
                  className={`h-5 w-5 ${
                    inWishlist ? "fill-red-500 text-red-500" : ""
                  }`}
                />
              </Button>

              <Button size="lg" variant="outline" onClick={handleShare}>
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Category */}
            <div className="border-t pt-6">
              <span className="text-sm text-muted-foreground">
                {t("دسته‌بندی", "Category")}:{" "}
              </span>
              <Link
                href={`/shop?categoryId=${product.categoryId}`}
                className="text-secondary hover:underline"
              >
                {locale === "fa" ? product.category.name : product.category.nameEn}
              </Link>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-3xl font-playfair font-bold text-secondary mb-8">
              {t("آثار مشابه", "Related Artworks")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
