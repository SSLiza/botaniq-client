const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface CartItem {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

interface CartApiItem {
  _id?: string;
  productId?: string;
  quantity?: number;
  product?: {
    id?: string;
    title?: string;
    price?: number;
    image?: string;
    category?: string;
  };
}

function mapCartApiItem(item: CartApiItem): CartItem {
  return {
    id: item.product?.id || item.productId || item._id || "",
    title: item.product?.title || "Plant",
    price: Number(item.product?.price || 0),
    image: item.product?.image || "",
    category: item.product?.category || "",
    quantity: Number(item.quantity || 1),
  };
}

export async function getCart(userId?: string): Promise<CartItem[]> {
  if (typeof window === "undefined") return [];
  if (!userId) return [];

  try {
    const res = await fetch(`${API_URL}/cart/${userId}`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data.map((item: CartApiItem) => mapCartApiItem(item)) : [];
  } catch {
    return [];
  }
}

export async function addToCart(userId: string, product: { id: string; title: string; price: number; image: string; category: string }) {
  if (typeof window === "undefined") return;

  try {
    await fetch(`${API_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        productId: product.id,
        quantity: 1,
      }),
    });

    window.dispatchEvent(new Event("cart-updated"));
  } catch {
    // Ignore client-side cart errors for now
  }
}

export async function updateCartQuantity(userId: string, id: string, quantity: number) {
  if (typeof window === "undefined") return;

  try {
    await fetch(`${API_URL}/cart/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: id, quantity }),
    });

    window.dispatchEvent(new Event("cart-updated"));
  } catch {
    // Ignore client-side cart errors for now
  }
}

export async function removeFromCart(userId: string, id: string) {
  if (typeof window === "undefined") return;

  try {
    await fetch(`${API_URL}/cart/${userId}/${id}`, {
      method: "DELETE",
    });
    window.dispatchEvent(new Event("cart-updated"));
  } catch {
    // Ignore client-side cart errors for now
  }
}

export async function clearCart(userId: string) {
  if (typeof window === "undefined") return;

  try {
    await fetch(`${API_URL}/cart/${userId}`, {
      method: "DELETE",
    });
    window.dispatchEvent(new Event("cart-updated"));
  } catch {
    // Ignore client-side cart errors for now
  }
}
