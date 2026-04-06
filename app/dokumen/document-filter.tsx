"use client";

import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useState, useCallback } from "react";

const categories = [
  { value: "semua", label: "Semua" },
  { value: "sop", label: "SOP" },
  { value: "regulasi", label: "Regulasi" },
  { value: "pedoman", label: "Pedoman" },
];

export function DocumentFilter({
  activeCategory,
  searchQuery,
}: {
  activeCategory: string;
  searchQuery: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState(searchQuery);

  const buildUrl = useCallback(
    (category: string, query: string) => {
      const params = new URLSearchParams();
      if (category !== "semua") params.set("kategori", category);
      if (query) params.set("q", query);
      const qs = params.toString();
      return `/dokumen${qs ? `?${qs}` : ""}`;
    },
    []
  );

  const handleFilter = (value: string) => {
    router.push(buildUrl(value, search));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(buildUrl(activeCategory, search));
  };

  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleFilter(cat.value)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all",
              activeCategory === cat.value
                ? "bg-secondary text-secondary-foreground shadow-sm"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSearch} className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Cari dokumen..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </form>
    </div>
  );
}
