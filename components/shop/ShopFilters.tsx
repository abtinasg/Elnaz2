"use client";

import { useEffect, useState } from "react";
import { useLanguageStore } from "@/lib/store/language";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface Filters {
  categoryId: string;
  minPrice: string;
  maxPrice: string;
  style: string;
  dominantColor: string;
  search: string;
  sortBy: string;
}

interface ShopFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Partial<Filters>) => void;
}

interface Category {
  id: string;
  name: string;
  nameEn: string;
}

export default function ShopFilters({ filters, onFilterChange }: ShopFiltersProps) {
  const { t, locale } = useLanguageStore();
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories");
      if (response.ok) {
        const data = await response.json();
        setCategories(data.categories);
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const styles = [
    { value: "رئال", label: t("رئال", "Realistic") },
    { value: "مدرن", label: t("مدرن", "Modern") },
    { value: "میکس‌مدیا", label: t("میکس‌مدیا", "Mixed Media") },
    { value: "کلاسیک", label: t("کلاسیک", "Classic") },
  ];

  const colors = [
    { value: "#E8DCC4", label: t("کرم", "Cream") },
    { value: "#1E3A5F", label: t("آبی", "Blue") },
    { value: "#9CA3AF", label: t("خاکستری", "Gray") },
    { value: "#DC2626", label: t("قرمز", "Red") },
    { value: "#16A34A", label: t("سبز", "Green") },
    { value: "#CA8A04", label: t("طلایی", "Gold") },
  ];

  const hasActiveFilters =
    filters.categoryId ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.style ||
    filters.dominantColor;

  const clearFilters = () => {
    onFilterChange({
      categoryId: "",
      minPrice: "",
      maxPrice: "",
      style: "",
      dominantColor: "",
    });
  };

  return (
    <div className="bg-card border rounded-lg p-6 sticky top-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">{t("فیلترها", "Filters")}</h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 ml-1" />
            {t("پاک کردن", "Clear")}
          </Button>
        )}
      </div>

      <div className="space-y-6">
        {/* Category Filter */}
        <div>
          <Label className="mb-3 block font-semibold">
            {t("دسته‌بندی", "Category")}
          </Label>
          <div className="space-y-2">
            <button
              onClick={() => onFilterChange({ categoryId: "" })}
              className={`w-full text-right px-3 py-2 rounded-md text-sm transition-colors ${
                !filters.categoryId
                  ? "bg-secondary text-white"
                  : "hover:bg-muted"
              }`}
            >
              {t("همه", "All")}
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onFilterChange({ categoryId: category.id })}
                className={`w-full text-right px-3 py-2 rounded-md text-sm transition-colors ${
                  filters.categoryId === category.id
                    ? "bg-secondary text-white"
                    : "hover:bg-muted"
                }`}
              >
                {locale === "fa" ? category.name : category.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <Label className="mb-3 block font-semibold">
            {t("محدوده قیمت", "Price Range")}
          </Label>
          <div className="space-y-2">
            <Input
              type="number"
              placeholder={t("حداقل قیمت", "Min price")}
              value={filters.minPrice}
              onChange={(e) => onFilterChange({ minPrice: e.target.value })}
            />
            <Input
              type="number"
              placeholder={t("حداکثر قیمت", "Max price")}
              value={filters.maxPrice}
              onChange={(e) => onFilterChange({ maxPrice: e.target.value })}
            />
          </div>
        </div>

        {/* Style Filter */}
        <div>
          <Label className="mb-3 block font-semibold">
            {t("سبک", "Style")}
          </Label>
          <div className="space-y-2">
            {styles.map((style) => (
              <button
                key={style.value}
                onClick={() =>
                  onFilterChange({
                    style: filters.style === style.value ? "" : style.value,
                  })
                }
                className={`w-full text-right px-3 py-2 rounded-md text-sm transition-colors ${
                  filters.style === style.value
                    ? "bg-secondary text-white"
                    : "hover:bg-muted"
                }`}
              >
                {style.label}
              </button>
            ))}
          </div>
        </div>

        {/* Color Filter */}
        <div>
          <Label className="mb-3 block font-semibold">
            {t("رنگ غالب", "Dominant Color")}
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {colors.map((color) => (
              <button
                key={color.value}
                onClick={() =>
                  onFilterChange({
                    dominantColor:
                      filters.dominantColor === color.value ? "" : color.value,
                  })
                }
                className={`aspect-square rounded-md border-2 transition-all ${
                  filters.dominantColor === color.value
                    ? "border-secondary scale-110"
                    : "border-border"
                }`}
                style={{ backgroundColor: color.value }}
                title={color.label}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
