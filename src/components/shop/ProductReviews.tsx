"use client";

import { useEffect, useMemo, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface ProductReviewsProps {
  productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const { data: session } = authClient.useSession();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  }, [reviews]);

  const fetchReviews = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/products/${productId}/reviews`, {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to load reviews");
      }

      const payload = await res.json();
      setReviews(Array.isArray(payload.reviews) ? payload.reviews : []);
    } catch (err) {
      console.error(err);
      setError("Unable to load reviews right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!session?.user?.id) {
      toast.error("Please log in to leave a review.");
      return;
    }

    if (!comment.trim()) {
      toast.error("Write a review before submitting.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/products/${productId}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: session.user.id,
          userName: session.user.name || "Anonymous",
          rating,
          comment: comment.trim(),
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message || "Failed to submit review");
      }

      setComment("");
      setRating(5);
      toast.success("Review submitted successfully!");
      await fetchReviews();
    } catch (err) {
      console.error(err);
      toast.error("Could not submit your review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8">
        <div className="bg-white dark:bg-zinc-900/40 rounded-3xl border border-zinc-100 dark:border-zinc-800/80 p-8 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-black text-zinc-950 dark:text-white">Client Reviews</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Read what buyers are saying and add your own experience.
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-400">Average Rating</p>
              <p className="text-3xl font-black text-amber-500">{averageRating ? (Number(averageRating) || 0).toFixed(1) : "0.0"}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{reviews.length} review{reviews.length === 1 ? "" : "s"}</p>
            </div>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-700 p-8 text-center text-zinc-400">
              Loading reviews...
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50 dark:bg-red-950/30 p-6 text-sm text-red-700">
              {error}
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-700/80 p-8 text-center text-zinc-500 dark:text-zinc-400">
              No reviews yet. Be the first to share your experience.
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="rounded-3xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950 p-5">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{review.userName}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{new Date(review.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-amber-500 font-bold text-sm">
                      {Array.from({ length: review.rating }).map((_, index) => (
                        <span key={index}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-zinc-900/40 rounded-3xl border border-zinc-100 dark:border-zinc-800/80 p-8 shadow-md">
          <h3 className="text-lg font-black text-zinc-950 dark:text-white mb-4">Leave a review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="rating" className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Rating
              </label>
              <div className="mt-2 flex items-center gap-2">
                {Array.from({ length: 5 }).map((_, index) => {
                  const value = index + 1;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border text-lg transition ${
                        value <= rating
                          ? "bg-amber-500 text-white border-amber-500"
                          : "bg-zinc-100 text-zinc-500 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-700"
                      }`}
                    >
                      ★
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="comment" className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                Review
              </label>
              <textarea
                id="comment"
                rows={5}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                className="mt-2 w-full rounded-3xl border border-zinc-200 bg-white dark:bg-zinc-950 text-sm text-zinc-900 dark:text-zinc-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                placeholder="Share what you liked about this plant..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 px-6 py-3 text-sm font-bold text-white transition disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>

            {!session?.user?.id && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                You must be logged in to submit a review.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
