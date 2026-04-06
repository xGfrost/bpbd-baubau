"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const categories = [
  { value: "semua", label: "Semua" },
  { value: "berita-utama", label: "Berita Utama" },
  { value: "edukasi", label: "Edukasi" },
  { value: "siaran-pers", label: "Siaran Pers" },
];

export function NewsToolbar({
  activeCategory,
  searchQuery,
}: {
  activeCategory: string;
  searchQuery: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(searchQuery);

  const buildUrl = (category: string, q: string) => {
    const params = new URLSearchParams();
    if (category !== "semua") params.set("kategori", category);
    if (q) params.set("q", q);
    const qs = params.toString();
    return `/berita${qs ? `?${qs}` : ""}`;
  };

  const handleCategory = (value: string) => {
    router.push(buildUrl(value, query));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(buildUrl(activeCategory, query));
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">
      {/* Category tabs */}
      <div className="flex items-center gap-px rounded-md border border-border bg-background overflow-hidden">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleCategory(cat.value)}
            className={cn(
              "px-4 py-2 text-[13px] font-medium transition-colors relative",
              activeCategory === cat.value
                ? "bg-secondary text-secondary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari berita..."
          className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-[13px] text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary/50 focus:ring-2 focus:ring-primary/10 sm:w-56"
        />
      </form>
    </div>
  );
}
