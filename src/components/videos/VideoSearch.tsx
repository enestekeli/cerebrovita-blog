"use client";

import { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

interface VideoSearchProps {
  categories: string[];
}

export function VideoSearch({ categories }: VideoSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "Tümü");

  // Sync state with URL params
  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
    setActiveCategory(searchParams.get("category") || "Tümü");
  }, [searchParams]);

  const updateFilters = (search?: string, category?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (search !== undefined) {
      if (search) params.set("search", search);
      else params.delete("search");
    }
    
    if (category !== undefined) {
      if (category && category !== "Tümü") params.set("category", category);
      else params.delete("category");
    }

    router.push(`/videolar?${params.toString()}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters(searchTerm);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search Input */}
        <form 
          onSubmit={handleSearchSubmit}
          className="relative flex-1 max-w-md"
        >
          <input
            type="text"
            placeholder="Video, konuşmacı veya konu ara..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] py-3 pl-12 pr-4 text-sm outline-none transition-all focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[var(--color-accent)]/10"
          />
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-text-muted)]" />
        </form>

        {/* Category Count Info (Desktop) */}
        <div className="hidden md:block">
          <p className="text-sm text-[var(--color-text-muted)]">
            Toplam <span className="font-semibold text-[var(--color-text)]">{categories.length - 1}</span> kategori bulundu
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 mr-2 text-[var(--color-text-muted)]">
          <Filter className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">Filtrele:</span>
        </div>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => updateFilters(undefined, category)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
              activeCategory === category
                ? "bg-[var(--color-accent)] text-white shadow-md shadow-[var(--color-accent)]/20"
                : "bg-white border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-dark)]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
