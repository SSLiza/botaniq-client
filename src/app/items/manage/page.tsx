import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { getProducts } from "@/lib/actions/products";
import ManageItemsTable from "@/components/shared/ManageItemsTable";

export default async function ManageItemsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/signin?callbackUrl=/items/manage");
  }

  // Fetch all products (limit 100 to list all in management view)
  const { products } = await getProducts({ limit: 100 });

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-zinc-900 dark:text-white tracking-tight">
              Manage Inventory
            </h1>
            <p className="text-xs text-zinc-500">
              List of all active store items. Delete or view listings.
            </p>
          </div>
          <Link
            href="/items/add"
            className="rounded-lg bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white px-4 py-2 text-xs font-bold transition shrink-0"
          >
            Add New Plant
          </Link>
        </div>

        <ManageItemsTable initialProducts={products} />
      </div>
    </div>
  );
}
