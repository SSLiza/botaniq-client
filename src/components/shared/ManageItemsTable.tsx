"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { deleteProduct, Product } from "@/lib/actions/products";

interface ManageItemsTableProps {
  initialProducts: Product[];
}

export default function ManageItemsTable({ initialProducts }: ManageItemsTableProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this plant listing?")) return;
    setError(null);
    setLoadingId(id);

    const res = await deleteProduct(id);
    setLoadingId(null);

    if (res.success) {
      setProducts(products.filter((p) => p.id !== id));
    } else {
      setError(res.error || "Failed to delete item");
    }
  };

  return (
    <div className="bg-white dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md overflow-hidden">
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/30 border-b border-red-100 dark:border-red-900/50">
          <p className="text-xs font-semibold text-red-800 dark:text-red-400">{error}</p>
        </div>
      )}

      {products.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-400 uppercase bg-zinc-50/50 dark:bg-zinc-950/20">
                <th className="p-4">Plant</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80 text-sm">
              {products.map((plant) => (
                <tr key={plant.id} className="hover:bg-zinc-50/30 dark:hover:bg-zinc-800/20 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <div className="relative h-12 w-16 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-950 shrink-0">
                      <Image
                        src={plant.image}
                        alt={plant.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="font-bold text-zinc-900 dark:text-zinc-50 block line-clamp-1">
                        {plant.title}
                      </span>
                      <span className="text-xs text-zinc-400 block font-mono">
                        {plant.id}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold text-zinc-600 dark:text-zinc-400">
                      {plant.category}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-green-700 dark:text-green-400">
                    ${(Number(plant.price) || 0).toFixed(2)}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <Link
                      href={`/shop/${plant.id}`}
                      className="inline-block py-1.5 px-3 rounded-lg border border-zinc-200 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => handleDelete(plant.id)}
                      disabled={loadingId !== null}
                      className="inline-block py-1.5 px-3 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-bold cursor-pointer disabled:opacity-50 transition"
                    >
                      {loadingId === plant.id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-16 text-center space-y-2">
          <span className="text-3xl block">📦</span>
          <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">Inventory is empty</h3>
          <p className="text-xs text-zinc-500">There are no plant listings currently registered in the database.</p>
        </div>
      )}
    </div>
  );
}
