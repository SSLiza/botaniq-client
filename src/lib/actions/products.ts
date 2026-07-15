"use server";

import { getDb } from "@/lib/db";
import { ObjectId } from "mongodb";

export interface Product {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  rating: number;
  category: string;
  image: string;
  createdAt: string;
  userId: string;
}

export interface GetProductsParams {
  search?: string;
  category?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function normalizeProduct(p: Partial<Product> & Record<string, unknown>): Product {
  return {
    id: String(p.id || p._id || ""),
    title: String(p.title || ""),
    shortDescription: String(p.shortDescription || ""),
    fullDescription: String(p.fullDescription || ""),
    price: Number(p.price) || 0,
    rating: Number(p.rating) || 0,
    category: String(p.category || ""),
    image: String(p.image || ""),
    createdAt: String(p.createdAt || new Date().toISOString()),
    userId: String(p.userId || ""),
  };
}

async function fetchFromApi(endpoint: string, options: RequestInit = {}) {
  const url = `${API_URL}${endpoint}`;
  console.log(url)
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.warn(`⚠️ Failed to fetch from API (${url}). Falling back to local database.`, err);
    throw err;
  }
}

export async function getProducts({
  search = "",
  category = "All",
  sort = "default",
  page = 1,
  limit = 8,
}: GetProductsParams = {}): Promise<{
  products: Product[];
  pagination: {
    totalCount: number;
    totalPages: number;
    currentPage: number;
  };
}> {
  try {
    const params = new URLSearchParams({
      search,
      category,
      sort,
      page: String(page),
      limit: String(limit),
    });
    const res = await fetchFromApi(`/products?${params.toString()}`);
    const rawProducts: Array<Partial<Product> & Record<string, unknown>> =
      res?.products ?? (Array.isArray(res) ? res : res?.data ?? []);

    const products = rawProducts.map((p: Partial<Product> & Record<string, unknown>) => normalizeProduct(p));

    return {
      products,
      pagination: res?.pagination || {
        totalCount: products.length,
        totalPages: 1,
        currentPage: page,
      },
    };
  } catch {
    try {
      const database = await getDb();
      if (!database) {
        return {
          products: [],
          pagination: { totalCount: 0, totalPages: 1, currentPage: page },
        };
      }

      const collection = database.collection<Product>("products");
      const query: Record<string, unknown> = {};

      if (search.trim()) {
        query.$or = [
          { title: { $regex: search, $options: "i" } },
          { shortDescription: { $regex: search, $options: "i" } },
        ];
      }

      if (category && category !== "All") {
        query.category = category;
      }

      // Determine sorting
      let sortQuery: Record<string, 1 | -1> = {
        createdAt: -1,
      };
      if (sort === "price-asc") {
        sortQuery = { price: 1 };
      } else if (sort === "price-desc") {
        sortQuery = { price: -1 };
      } else if (sort === "rating") {
        sortQuery = { rating: -1 };
      }

      const totalCount = await collection.countDocuments(query);
      const offset = (page - 1) * limit;

      const rawProducts = await collection
        .find(query)
        .sort(sortQuery)
        .skip(offset)
        .limit(limit)
        .toArray();

      const products: Product[] = rawProducts.map((p: Partial<Product> & Record<string, unknown>) => normalizeProduct(p));

      return {
        products,
        pagination: {
          totalCount,
          totalPages: Math.ceil(totalCount / limit) || 1,
          currentPage: page,
        },
      };
    } catch (dbError) {
      console.error("Failed to query products locally:", dbError);
      return {
        products: [],
        pagination: { totalCount: 0, totalPages: 1, currentPage: 1 },
      };
    }
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const res = await fetchFromApi(`/products/${id}`);
    const p = res?.data || res;
    if (!p || typeof p !== "object") return null;
    return normalizeProduct(p);
  } catch {
    try {
      const database = await getDb();
      if (!database) {
        return null;
      }

      const collection = database.collection<Product>("products");

      const filter = ObjectId.isValid(id)
        ? {
          $or: [
            { id },
            { _id: new ObjectId(id) },
          ],
        }
        : {
          id,
        };

      const p = await collection.findOne(filter);
      if (!p) return null;
      return normalizeProduct(p);
    } catch (dbError) {
      console.error("Failed to fetch product by id locally:", dbError);
      return null;
    }
  }
}

export async function createProduct(
  data: Omit<Product, "id" | "createdAt" | "rating" | "userId">,
  userId: string
): Promise<{ success: boolean; error?: string; product?: Product }> {
  try {
    const result = await fetchFromApi("/products", {
      method: "POST",
      body: JSON.stringify({ ...data, userId }),
    });
    return {
      success: true,
      product: result.product || result.data || result,
    };
  } catch {
    try {
      const id = "prod_" + Math.random().toString(36).substring(2, 11);
      const createdAt = new Date().toISOString();
      const rating = 4.5 + Math.random() * 0.5; // Random rating between 4.5 and 5.0 for new plants

      const newProduct: Product = {
        id,
        title: data.title,
        shortDescription: data.shortDescription,
        fullDescription: data.fullDescription,
        price: Number(data.price),
        rating,
        category: data.category,
        image: data.image || "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80",
        createdAt,
        userId,
      };

      const database = await getDb();
      if (!database) {
        return { success: false, error: "Database unavailable" };
      }

      const collection = database.collection<Product>("products");

      await collection.insertOne(newProduct);

      return {
        success: true,
        product: newProduct,
      };
    } catch (dbError) {
      const errMsg = dbError instanceof Error ? dbError.message : "Failed to create product";
      console.error("Failed to create product locally:", dbError);
      return { success: false, error: errMsg };
    }
  }
}

export async function deleteProduct(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    return await fetchFromApi(`/products/${id}`, {
      method: "DELETE",
    });
  } catch {
    try {
      const database = await getDb();
      if (!database) {
        return { success: false, error: "Database unavailable" };
      }

      const collection = database.collection<Product>("products");
      const filter = ObjectId.isValid(id)
        ? {
          $or: [
            { id },
            { _id: new ObjectId(id) },
          ],
        }
        : {
          id,
        };

      await collection.deleteOne(filter);
      return { success: true };
    } catch (dbError) {
      const errMsg = dbError instanceof Error ? dbError.message : "Failed to delete product";
      console.error("Failed to delete product locally:", dbError);
      return { success: false, error: errMsg };
    }
  }
}

export async function getDashboardStats(): Promise<{
  totalProducts: number;
  categoryDistribution: { name: string; value: number }[];
  salesTrend: { month: string; sales: number; orders: number }[];
}> {
  try {
    return await fetchFromApi("/dashboard-stats");
  } catch {
    try {
      const database = await getDb();
      if (!database) {
        return {
          totalProducts: 0,
          categoryDistribution: [],
          salesTrend: [],
        };
      }

      const collection = database.collection("products");

      // 1. Total counts
      const totalProducts = await collection.countDocuments();

      // 2. Category aggregates
      const categoryDistributionRaw: Array<{ _id: string; value: number }> = await collection
        .aggregate([
          { $group: { _id: "$category", value: { $sum: 1 } } },
        ])
        .toArray();
      const categoryDistribution = categoryDistributionRaw.map((row) => ({
        name: String(row._id),
        value: Number(row.value),
      }));

      // 3. Sales statistics trend (mocked for chart presentation)
      const salesTrend = [
        { month: "Jan", sales: 120, orders: 40 },
        { month: "Feb", sales: 210, orders: 55 },
        { month: "Mar", sales: 180, orders: 48 },
        { month: "Apr", sales: 340, orders: 85 },
        { month: "May", sales: 310, orders: 78 },
        { month: "Jun", sales: 480, orders: 120 },
        { month: "Jul", sales: 520, orders: 135 },
      ];

      return {
        totalProducts,
        categoryDistribution,
        salesTrend,
      };
    } catch (dbError) {
      console.error("Failed to fetch dashboard stats locally:", dbError);
      return {
        totalProducts: 0,
        categoryDistribution: [],
        salesTrend: [],
      };
    }
  }
}
