"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

interface ShopFiltersProps {
  currentSearch: string;
  currentCategory: string;
  currentSort: string;
}

export default function ShopFilters({
  currentSearch,
  currentCategory,
  currentSort,
}: ShopFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(currentSearch);
  const [isPending, startTransition] = useTransition();

  const handleUpdate = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "All" && value !== "default") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // Reset page back to 1 on filter change
    params.set("page", "1");

    startTransition(() => {
      router.push(`/shop?${params.toString()}`);
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleUpdate("search", search);
  };

  return (
    <div className="bg-white dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md space-y-6">
      
      {/* Search Input Form */}
      <form onSubmit={handleSearchSubmit} className="relative flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search plants (e.g. Monstera)..."
          className="flex-1 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm text-zinc-900 dark:text-white"
        />
        <button
          type="submit"
          className="bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition cursor-pointer shrink-0"
        >
          Search
        </button>
      </form>

      {/* Selectors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Category Selector */}
        <div>
          <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Category</label>
          <select
            value={currentCategory}
            onChange={(e) => handleUpdate("category", e.target.value)}
            className="w-full px-3 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Indoor">Indoor Plants</option>
            <option value="Succulents">Succulents & Cacti</option>
            <option value="Rare">Rare Collection</option>
          </select>
        </div>

        {/* Sort Selector */}
        <div>
          <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Sort By</label>
          <select
            value={currentSort}
            onChange={(e) => handleUpdate("sort", e.target.value)}
            className="w-full px-3 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent cursor-pointer"
          >
            <option value="default">Newest Additions</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>
      
      {isPending && (
        <div className="text-xs text-green-600 dark:text-green-400 animate-pulse text-center">
          Updating results...
        </div>
      )}
    </div>
  );
}
