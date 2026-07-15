"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProduct } from "@/lib/actions/products";
import { toast } from "react-toastify";

interface AddItemFormProps {
  userId: string;
}

export default function AddItemForm({ userId }: AddItemFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Indoor");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (isNaN(Number(price)) || Number(price) <= 0) {
      setError("Please enter a valid price greater than 0");
      setLoading(false);
      return;
    }

    const res = await createProduct(
      {
        title,
        shortDescription: shortDesc,
        fullDescription: fullDesc,
        price: Number(price),
        category,
        image: image || "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80",
      },
      userId
    );

    setLoading(false);

if (res.success) {
  toast.success("🌱 Plant added successfully!");

  setTimeout(() => {
    router.push("/shop");
    router.refresh();
  }, 1200);
} else {
  toast.error(res.error || "Failed to create plant listing");
  setError(res.error || "Failed to create plant listing");
}
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-md bg-red-50 dark:bg-red-950/30 p-4 border border-red-200 dark:border-red-900/50">
          <p className="text-xs font-semibold text-red-800 dark:text-red-400">{error}</p>
        </div>
      )}

      <div>
        <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
          Plant Title
        </label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Fiddle Leaf Fig"
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="Indoor">Indoor Plants</option>
          <option value="Succulents">Succulents & Cacti</option>
          <option value="Rare">Rare Collection</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
          Price ($)
        </label>
        <input
          type="text"
          required
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="29.99"
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
          Short Description
        </label>
        <input
          type="text"
          required
          maxLength={100}
          value={shortDesc}
          onChange={(e) => setShortDesc(e.target.value)}
          placeholder="e.g. Durable indoor plant that filters toxins."
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
          Full Description
        </label>
        <textarea
          required
          rows={4}
          value={fullDesc}
          onChange={(e) => setFullDesc(e.target.value)}
          placeholder="Describe watering schedules, sunlight requirements, growth habits, and history..."
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1 uppercase tracking-wider">
          Image URL (Optional)
        </label>
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://images.unsplash.com/... (or leaves blank for default)"
          className="w-full px-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white font-bold text-sm rounded-lg cursor-pointer transition disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? "Adding Plant..." : "Publish Plant"}
      </button>
    </form>
  );
}
