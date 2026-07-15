"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Product {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  rating: number;
  category: string;
  image: string;
}

interface Pagination {
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

interface ShopGridProps {
  search: string;
  category: string;
  sort: string;
  page: number;
}

function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-zinc-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 shadow-md p-5">
      <div className="mb-4 h-44 rounded-3xl bg-zinc-200 dark:bg-zinc-800" />
      <div className="space-y-3">
        <div className="h-5 w-3/4 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-1/2 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-20 rounded-3xl bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-10 rounded-3xl bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}

export default function ShopGrid({ search, category, sort, page }: ShopGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ totalCount: 0, totalPages: 1, currentPage: 1 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category && category !== "All") params.set("category", category);
    if (sort && sort !== "default") params.set("sort", sort);
    params.set("page", String(page));
    params.set("limit", "8");
    return params.toString();
  }, [search, category, sort, page]);

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_URL}/products?${queryParams}`, {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to load products");
        }

        const data = await res.json();
        setProducts(Array.isArray(data.products) ? data.products : []);
        setPagination(data.pagination || { totalCount: data.products?.length ?? 0, totalPages: 1, currentPage: page });
      } catch (err) {
        console.error(err);
        setError("Unable to load plants. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, [queryParams, page]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 dark:bg-red-950/30 p-8 text-red-700 dark:text-red-200">
        {error}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 p-16 text-center">
        <span className="text-4xl">🔍</span>
        <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">No plants found</h3>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Try adjusting your filters to discover new plant companions.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((plant) => (
        <div
          key={plant.id}
          className="group flex flex-col bg-white dark:bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800/80 shadow-md hover:shadow-xl transition-all duration-300"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
            <Image
              src={plant.image}
              alt={plant.title}
              fill
              sizes="(max-width: 768px) 100vw, 300px"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-zinc-800 dark:text-zinc-200 border border-zinc-100 dark:border-zinc-800">
              {plant.category}
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                  {plant.title}
                </h3>
                <span className="text-xs text-amber-500 font-bold flex items-center gap-0.5">
                  ★ {(Number(plant.rating) || 0).toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                {plant.shortDescription}
              </p>
            </div>
            <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-zinc-400">Price</span>
                <span className="text-lg font-black text-green-700 dark:text-green-400">
                  ${(Number(plant.price) || 0).toFixed(2)}
                </span>
              </div>
              <Link
                href={`/shop/${plant.id}`}
                className="block w-full text-center py-2 px-4 rounded-lg bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white text-xs font-bold transition"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
