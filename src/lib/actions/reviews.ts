"use server";

import { getDb } from "@/lib/db";
import { Filter, Document } from "mongodb";

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

function normalizeReview(review: Partial<Review> & Record<string, unknown>): Review {
  return {
    id: String(review.id || review._id || ""),
    productId: String(review.productId || ""),
    userId: String(review.userId || ""),
    userName: String(review.userName || "Anonymous"),
    rating: Number(review.rating) || 0,
    comment: String(review.comment || ""),
    createdAt: String(review.createdAt || new Date().toISOString()),
  };
}

export async function getRecentReviews(limit = 2): Promise<Review[]> {
  try {
    const database = await getDb();
    if (!database) return [];

    const collection = database.collection<Review>("reviews");
    const rawReviews = await collection
      .find({})
      .sort({ createdAt: -1 })
      .limit(limit)
      .toArray();

    return rawReviews.map((review) => normalizeReview(review));
  } catch (error) {
    console.error("Failed to load recent reviews:", error);
    return [];
  }
}
