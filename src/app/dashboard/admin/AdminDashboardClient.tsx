"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, deleteProduct } from "@/lib/actions/products";

interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  image?: string;
}

interface AdminDashboardClientProps {
  initialProducts: Product[];
  initialUsers: User[];
}

export default function AdminDashboardClient({
  initialProducts,
  initialUsers,
}: AdminDashboardClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [users] = useState<User[]>(initialUsers);
  const [activeTab, setActiveTab] = useState<"overview" | "inventory" | "users">("overview");
  
  // Search state
  const [productSearch, setProductSearch] = useState("");
  const [userSearch, setUserSearch] = useState("");
  
  // Delete loading state
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Stats calculation
  const totalProducts = products.length;
  const totalUsers = users.length;
  const avgRating =
    totalProducts > 0
      ? products.reduce((sum, p) => sum + p.rating, 0) / totalProducts
      : 0;
  const maxPrice =
    totalProducts > 0
      ? Math.max(...products.map((p) => p.price))
      : 0;

  // Category counts
  const categoryCounts = products.reduce((acc: Record<string, number>, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product from global inventory?")) {
      return;
    }
    setDeletingId(id);
    try {
      const res = await deleteProduct(id);
      if (res.success) {
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert(res.error || "Failed to delete product");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while deleting the product.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Navigation Tabs */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-800">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 cursor-pointer ${
            activeTab === "overview"
              ? "border-green-600 text-green-700 dark:text-green-400"
              : "border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
          }`}
        >
          System Overview
        </button>
        <button
          onClick={() => setActiveTab("inventory")}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 cursor-pointer ${
            activeTab === "inventory"
              ? "border-green-600 text-green-700 dark:text-green-400"
              : "border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
          }`}
        >
          Inventory Directory ({totalProducts})
        </button>
        <button
          onClick={() => setActiveTab("users")}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 cursor-pointer ${
            activeTab === "users"
              ? "border-green-600 text-green-700 dark:text-green-400"
              : "border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
          }`}
        >
          User Management ({totalUsers})
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Global Listings
              </span>
              <span className="text-3xl font-black text-green-700 dark:text-green-500 mt-2 block">
                {totalProducts}
              </span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Total store catalog products</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Registered Users
              </span>
              <span className="text-3xl font-black text-blue-600 dark:text-blue-400 mt-2 block">
                {totalUsers}
              </span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Total customers/sellers</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Average Rating
              </span>
              <span className="text-3xl font-black text-amber-500 mt-2 block">
                ★ {(Number(avgRating) || 0).toFixed(1)} / 5.0
              </span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Plant review average</span>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Most Expensive
              </span>
              <span className="text-3xl font-black text-zinc-800 dark:text-white mt-2 block">
                ${(Number(maxPrice) || 0).toFixed(2)}
              </span>
              <span className="text-[10px] text-zinc-400 mt-1 block">Highest priced rare item</span>
            </div>
          </div>

          {/* Category breakdown */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-100 dark:border-zinc-800/80 shadow-xl shadow-zinc-100/40 dark:shadow-none space-y-6">
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
              Inventory Distribution by Category
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(categoryCounts).map(([cat, count]) => (
                <div
                  key={cat}
                  className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between"
                >
                  <div>
                    <span className="text-sm font-bold text-zinc-900 dark:text-white">{cat}</span>
                    <p className="text-xs text-zinc-450 dark:text-zinc-500">Classification Category</p>
                  </div>
                  <span className="text-lg font-black text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/30 px-3 py-1.5 rounded-xl border border-green-100 dark:border-green-900/30">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "inventory" && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-100 dark:border-zinc-800/80 shadow-xl shadow-zinc-100/40 dark:shadow-none space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
              Global Inventory Directory ({totalProducts})
            </h3>
            
            <input
              type="text"
              placeholder="Search by title or category..."
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-950 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800/60 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  <th className="pb-4 font-semibold">Plant</th>
                  <th className="pb-4 font-semibold">Category</th>
                  <th className="pb-4 font-semibold">Price</th>
                  <th className="pb-4 font-semibold text-center">Rating</th>
                  <th className="pb-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="group hover:bg-zinc-50/50 dark:hover:bg-zinc-850/20">
                    <td className="py-4 flex items-center gap-4">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 dark:border-zinc-800/80 shrink-0">
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-sm font-bold text-zinc-900 dark:text-white block group-hover:text-green-700 dark:group-hover:text-green-400 transition">
                          {product.title}
                        </span>
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block font-mono">
                          ID: {product.id}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                      {product.category}
                    </td>
                    <td className="py-4 text-sm font-black text-green-700 dark:text-green-400">
                      ${(Number(product.price) || 0).toFixed(2)}
                    </td>
                    <td className="py-4 text-sm font-bold text-center text-amber-500">
                      ★ {(Number(product.rating) || 0).toFixed(1)}
                    </td>
                    <td className="py-4 text-right space-x-2">
                      <Link
                        href={`/shop/${product.id}`}
                        className="inline-flex rounded-lg bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-700/60 px-3 py-1.5 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 transition"
                      >
                        Inspect
                      </Link>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        disabled={deletingId === product.id}
                        className="inline-flex rounded-lg bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-900/30 border border-red-200/30 dark:border-red-900/50 px-3 py-1.5 text-[10px] font-bold text-red-600 dark:text-red-400 transition disabled:opacity-50 cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-12 text-zinc-400 dark:text-zinc-500">
                No matching plants found.
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-100 dark:border-zinc-800/80 shadow-xl shadow-zinc-100/40 dark:shadow-none space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
              User Management Directory ({totalUsers})
            </h3>
            
            <input
              type="text"
              placeholder="Search users..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-950 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 dark:border-zinc-800/60 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  <th className="pb-4 font-semibold">User</th>
                  <th className="pb-4 font-semibold">Email</th>
                  <th className="pb-4 font-semibold">Role</th>
                  <th className="pb-4 font-semibold text-right">User ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-850/20">
                    <td className="py-4 flex items-center gap-4">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-zinc-50 border border-zinc-150 shrink-0">
                        <Image
                          src={(u.image && (u.image.startsWith("http") || u.image.startsWith("/"))) ? u.image : "/avatar.jpg"}
                          alt={u.name || "User"}
                          width={40}
                          height={40}
                          className="object-cover"
                        />
                      </div>
                      <span className="text-sm font-bold text-zinc-900 dark:text-white block">
                        {u.name}
                      </span>
                    </td>
                    <td className="py-4 text-sm font-semibold text-zinc-650 dark:text-zinc-400">
                      {u.email}
                    </td>
                    <td className="py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                        u.role === "admin"
                          ? "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border-red-100 dark:border-red-900/30"
                          : "bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border-green-100 dark:border-green-900/30"
                      } capitalize`}>
                        {u.role || "member"}
                      </span>
                    </td>
                    <td className="py-4 text-xs font-mono text-zinc-400 dark:text-zinc-500 text-right">
                      {u.id}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredUsers.length === 0 && (
              <div className="text-center py-12 text-zinc-400 dark:text-zinc-500">
                No users found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
