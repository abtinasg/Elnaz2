"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLanguageStore } from "@/lib/store/language";

interface ShopHeaderProps {
  onSearchChange: (search: string) => void;
}

export default function ShopHeader({ onSearchChange }: ShopHeaderProps) {
  const { t } = useLanguageStore();
  const [searchValue, setSearchValue] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchValue);
  };

  return (
    <div className="bg-muted/30 border-b">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-secondary mb-4">
            {t("فروشگاه آثار هنری", "Art Gallery Shop")}
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            {t(
              "مجموعه کامل آثار هنری استودیو النازاشرفی",
              "Complete collection of Elnaz Ashrafi Studio artworks"
            )}
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t("جستجو در آثار هنری...", "Search artworks...")}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="pl-10 h-12"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
