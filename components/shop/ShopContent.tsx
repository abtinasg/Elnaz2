"use client";

import { useState, useEffect } from "react";
import { useLanguageStore } from "@/lib/store/language";
import { ProductWithImages } from "@/types";
import ProductCard from "@/components/product/ProductCard";
import ShopFilters from "./ShopFilters";
import ShopHeader from "./ShopHeader";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function ShopContent() {
  const { t } = useLanguageStore();
  const [products, setProducts] = useState<ProductWithImages[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    categoryId: "",
    minPrice: "",
    maxPrice: "",
    style: "",
    dominantColor: "",
    search: "",
    sortBy: "newest",
  });

  useEffect(() => {
    fetchProducts();
  }, [filters, page]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "12",
        ...(filters.categoryId && { categoryId: filters.categoryId }),
        ...(filters.minPrice && { minPrice: filters.minPrice }),
        ...(filters.maxPrice && { maxPrice: filters.maxPrice }),
        ...(filters.style && { style: filters.style }),
        ...(filters.dominantColor && { dominantColor: filters.dominantColor }),
        ...(filters.search && { search: filters.search }),
        sortBy: filters.sortBy,
      });

      const response = await fetch(`/api/products?${params}`);
      if (response.ok) {
        const data = await response.json();
        setProducts(data.products);
        setTotalPages(data.pagination.totalPages);
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <ShopHeader onSearchChange={(search) => handleFilterChange({ search })} />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <ShopFilters filters={filters} onFilterChange={handleFilterChange} />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort & Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                {loading ? (
                  t("در حال بارگذاری...", "Loading...")
                ) : (
                  <>
                    {products.length} {t("محصول", "products")}
                  </>
                )}
              </p>

              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange({ sortBy: e.target.value })}
                className="border rounded-md px-3 py-2 text-sm"
              >
                <option value="newest">{t("جدیدترین", "Newest")}</option>
                <option value="price-asc">{t("ارزان‌ترین", "Price: Low to High")}</option>
                <option value="price-desc">{t("گران‌ترین", "Price: High to Low")}</option>
              </select>
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-[450px] bg-muted/50 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-12 flex justify-center items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                    >
                      {t("قبلی", "Previous")}
                    </Button>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? "default" : "outline"}
                          size="icon"
                          onClick={() => handlePageChange(pageNum)}
                        >
                          {pageNum}
                        </Button>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page === totalPages}
                    >
                      {t("بعدی", "Next")}
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  {t("محصولی یافت نشد", "No products found")}
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setFilters({
                      categoryId: "",
                      minPrice: "",
                      maxPrice: "",
                      style: "",
                      dominantColor: "",
                      search: "",
                      sortBy: "newest",
                    });
                    setPage(1);
                  }}
                >
                  {t("پاک کردن فیلترها", "Clear Filters")}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
