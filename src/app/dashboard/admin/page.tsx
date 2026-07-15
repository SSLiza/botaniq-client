import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { getProducts } from "@/lib/actions/products";
import AdminDashboardClient from "./AdminDashboardClient";

export default async function AdminDashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/signin?callbackUrl=/dashboard/admin");
  }

  const user = session.user as any;

  // Check if authorized (role === admin or email === admin@botaniq.com)
  const isAdmin =
    user.role === "admin" ||
    user.email === "admin@botaniq.com";

  if (!isAdmin) {
    redirect("/dashboard/user");
  }

  // Fetch all products
  const { products } = await getProducts({ limit: 100 });

  // Fetch all users from API
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  let users = [];
  try {
    const res = await fetch(`${API_URL}/users`, { cache: "no-store" });
    if (res.ok) {
      users = await res.json();
    } else {
      throw new Error("Failed to fetch users");
    }
  } catch {
    // Fallback: local session user as the single admin user
    users = [
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || "admin",
        image: user.image || undefined,
      },
    ];
  }

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-7xl space-y-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              Admin Control Center
            </h1>
            <p className="text-sm text-zinc-500">
              Global system logs, directory moderation, and user database control.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/user"
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            >
              User Dashboard
            </Link>
            <Link
              href="/items/add"
              className="rounded-xl bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white px-4 py-2.5 text-xs font-bold transition shadow-md shadow-green-700/10 shrink-0"
            >
              Add New Plant
            </Link>
          </div>
        </div>

        {/* Content client wrapper */}
        <AdminDashboardClient initialProducts={products} initialUsers={users} />

      </div>
    </div>
  );
}
