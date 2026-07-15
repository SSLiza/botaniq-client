"use client";

import { addToCart } from "@/lib/cart";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";

interface AddToBasketButtonProps {
  product: {
    id: string;
    title: string;
    price: number;
    image: string;
    category: string;
  };
}

export default function AddToBasketButton({ product }: AddToBasketButtonProps) {
  const { data: session } = authClient.useSession();

  const handleAdd = async () => {
    if (!session?.user?.id) {
      toast.error("Please log in to add items to your basket.");
      return;
    }

    await addToCart(session.user.id, product);
    toast.success(`🌿 ${product.title} added to your basket!`);
  };

  return (
    <button
      onClick={handleAdd}
      className="w-full sm:w-auto px-8 py-3 rounded-full bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white text-sm font-bold shadow-lg shadow-green-700/20 cursor-pointer transition-all active:scale-95 duration-100"
    >
      Add to Basket
    </button>
  );
}
