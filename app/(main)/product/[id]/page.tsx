import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailContent from "@/components/product/ProductDetailContent";

interface ProductPageProps {
  params: { id: string };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/products/${params.id}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return {
        title: "محصول یافت نشد | Product Not Found",
      };
    }

    const { product } = await response.json();

    return {
      title: `${product.title} | ${product.titleEn}`,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: product.images.map((img: any) => ({
          url: img.url,
          alt: img.alt,
        })),
      },
    };
  } catch (error) {
    return {
      title: "محصول | Product",
    };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/products/${params.id}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      notFound();
    }

    const { product, relatedProducts } = await response.json();

    return <ProductDetailContent product={product} relatedProducts={relatedProducts} />;
  } catch (error) {
    notFound();
  }
}
