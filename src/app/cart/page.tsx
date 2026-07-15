"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCart, updateCartQuantity, removeFromCart, clearCart, CartItem } from "@/lib/cart";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const { data: session } = authClient.useSession();

  useEffect(() => {
    const loadCart = async () => {
      if (!session?.user?.id) {
        setCart([]);
        setMounted(true);
        return;
      }

      const items = await getCart(session.user.id);
      setCart(items);
      setMounted(true);
    };

    loadCart();

    const handleUpdate = async () => {
      if (!session?.user?.id) return;
      const items = await getCart(session.user.id);
      setCart(items);
    };

    window.addEventListener("cart-updated", handleUpdate);
    return () => window.removeEventListener("cart-updated", handleUpdate);
  }, [session?.user?.id]);

  if (!mounted) {
    return (
      <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="h-8 w-48 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {[1, 2].map((item) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
                  <div className="h-20 w-20 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-4 w-32 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-4 w-20 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-64 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      </div>
    );
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal > 50 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + delivery;

  const handleQtyChange = async (id: string, currentQty: number, change: number) => {
    if (!session?.user?.id) return;

    const newQty = currentQty + change;
    if (newQty <= 0) {
      await removeFromCart(session.user.id, id);
      toast.info("Item removed from basket");
    } else {
      await updateCartQuantity(session.user.id, id, newQty);
      toast.success("Basket updated");
    }
  };

  const handleRemove = async (id: string, title: string) => {
    if (!session?.user?.id) return;

    await removeFromCart(session.user.id, id);
    toast.info(`Removed ${title} from basket`);
  };

  const handleClear = async () => {
    if (!session?.user?.id) return;

    if (confirm("Are you sure you want to empty your basket?")) {
      await clearCart(session.user.id);
      toast.info("Basket cleared");
    }
  };

  const handleCheckout = async () => {
    if (!session?.user?.id) return;

    toast.success("🎉 Checkout simulation successful! Thank you for growing with Botaniq.");
    await clearCart(session.user.id);
  };

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-7xl space-y-10">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              Your Basket
            </h1>
            <p className="text-sm text-zinc-500">
              {cart.length === 0 ? "No plants in your basket yet" : `${cart.length} unique items selected`}
            </p>
          </div>
          {cart.length > 0 && (
            <button
              onClick={handleClear}
              className="text-xs font-bold text-red-600 hover:text-red-500 dark:text-red-400 cursor-pointer"
            >
              Empty Basket
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-zinc-900/50 rounded-3xl border border-zinc-150 dark:border-zinc-800/80 p-8 shadow-sm text-center space-y-6 max-w-xl mx-auto">
            <div className="w-20 h-20 bg-green-50 dark:bg-green-950/30 rounded-full flex items-center justify-center text-green-700 dark:text-green-400">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253" />
              </svg>
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Your basket is waiting</h2>
              <p className="text-sm text-zinc-500 max-w-sm">
                Add indoor plants, rare collections, and succulents to bring life to your living space.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white px-6 py-3 text-sm font-bold transition shadow-md shadow-green-700/10"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          /* Cart Grid */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

            {/* Left List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-zinc-900/50 p-4 rounded-2xl border border-zinc-150 dark:border-zinc-800/80 shadow-sm"
                >
                  {/* Image */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 dark:border-zinc-800/80 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-grow text-center sm:text-left space-y-1">
                    <span className="text-[10px] font-bold text-green-700 dark:text-green-400 uppercase tracking-wider bg-green-50 dark:bg-green-950/30 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-semibold">
                      ${(Number(item.price) || 0).toFixed(2)} each
                    </p>
                  </div>

                  {/* Quantity and Actions */}
                  <div className="flex items-center gap-6 shrink-0">
                    {/* Qty controller */}
                    <div className="flex items-center gap-3 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 rounded-xl px-2 py-1">
                      <button
                        onClick={() => handleQtyChange(item.id, item.quantity, -1)}
                        className="p-1 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                        </svg>
                      </button>
                      <span className="text-xs font-bold text-zinc-850 dark:text-zinc-100 min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQtyChange(item.id, item.quantity, 1)}
                        className="p-1 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      </button>
                    </div>

                    {/* Price total */}
                    <span className="text-sm font-black text-green-700 dark:text-green-400 min-w-16 text-right">
                      ${(Number(item.price) * (Number(item.quantity) || 1)).toFixed(2)}
                    </span>

                    {/* Remove */}
                    <button
                      onClick={() => handleRemove(item.id, item.title)}
                      className="p-2 text-red-100 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Summary */}
            <div className="bg-white dark:bg-zinc-900/50 p-6 rounded-3xl border border-zinc-150 dark:border-zinc-800/80 shadow-md space-y-6">
              <h2 className="text-lg font-bold text-zinc-950 dark:text-white">Order Summary</h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Subtotal</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">${(Number(subtotal) || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Delivery</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                    {delivery === 0 ? "FREE" : `$${(Number(delivery) || 0).toFixed(2)}`}
                  </span>
                </div>
                {delivery > 0 && (
                  <p className="text-[10px] text-zinc-400">
                    Tip: Add ${(50 - (Number(subtotal) || 0)).toFixed(2)} more for FREE delivery!
                  </p>
                )}
                <div className="border-t border-zinc-150 dark:border-zinc-800/80 pt-4 flex justify-between font-bold text-base">
                  <span className="text-zinc-900 dark:text-white">Total</span>
                  <span className="text-green-700 dark:text-green-400">${(Number(total) || 0).toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3 rounded-2xl bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white text-sm font-bold shadow-md shadow-green-700/10 cursor-pointer transition active:scale-95 duration-100"
              >
                Proceed to Checkout
              </button>

              <Link
                href="/shop"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 text-xs font-bold transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                </svg>
                Continue Shopping
              </Link>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
