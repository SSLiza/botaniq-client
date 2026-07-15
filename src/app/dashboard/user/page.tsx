import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { getProducts } from "@/lib/actions/products";

export default async function UserDashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/auth/signin?callbackUrl=/dashboard/user");
  }

  const user = session.user as any;

  // Fetch products and filter those added by this user
  const { products } = await getProducts({ limit: 100 });
  const userProducts = products.filter((p) => p.userId === user.id);

  // Stats calculation
  const totalListed = userProducts.length;
  const avgPrice =
    totalListed > 0
      ? userProducts.reduce((sum, p) => sum + p.price, 0) / totalListed
      : 0;
  const highestRating =
    totalListed > 0
      ? Math.max(...userProducts.map((p) => p.rating))
      : 0;

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-7xl space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              My Dashboard
            </h1>
            <p className="text-sm text-zinc-500">
              Manage your personal listings, profile information, and activity.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Link
              href="/items/manage"
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            >
              Manage Inventory
            </Link>
            <Link
              href="/items/add"
              className="rounded-xl bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white px-4 py-2.5 text-xs font-bold transition shadow-md shadow-green-700/10"
            >
              Add New Plant
            </Link>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Profile Card */}
          <div className="lg:col-span-1 bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-100 dark:border-zinc-800/80 shadow-xl shadow-zinc-100/40 dark:shadow-none flex flex-col items-center text-center space-y-6">
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-green-50 dark:border-zinc-800/50 shadow-inner">
              <Image
                src={(user.image && (user.image.startsWith("http") || user.image.startsWith("/"))) ? user.image : "/avatar.jpg"}
                alt={user.name || "User"}
                width={128}
                height={128}
                priority
                className="object-cover"
              />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                {user.name}
              </h2>
              <span className="inline-flex items-center rounded-full bg-green-50 dark:bg-green-950/30 px-2.5 py-0.5 text-xs font-bold text-green-700 dark:text-green-400 capitalize border border-green-100 dark:border-green-900/30">
                {user.role || "Member"}
              </span>
            </div>

            <div className="w-full border-t border-zinc-100 dark:border-zinc-800/60 pt-6 text-left space-y-4">
              <div>
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                  Email Address
                </span>
                <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 block truncate">
                  {user.email}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block">
                  Account ID
                </span>
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 block font-mono truncate">
                  {user.id}
                </span>
              </div>
            </div>
          </div>

          {/* Stats & Products List */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Stats Summary Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md">
                <div className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  Total Listed
                </div>
                <div className="text-3xl font-black text-green-700 dark:text-green-500 mt-2">
                  {totalListed}
                </div>
                <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">
                  Active plants in directory
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md">
                <div className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  Average Price
                </div>
                <div className="text-3xl font-black text-zinc-800 dark:text-white mt-2">
                  ${(Number(avgPrice) || 0).toFixed(2)}
                </div>
                <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">
                  Per active listing
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md">
                <div className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
                  Top Rated
                </div>
                <div className="text-3xl font-black text-amber-500 mt-2 flex items-baseline gap-1">
                  ★ {totalListed > 0 ? (Number(highestRating) || 0).toFixed(1) : "N/A"}
                </div>
                <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">
                  Highest rated item
                </div>
              </div>
            </div>

            {/* My Listings Section */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 sm:p-8 border border-zinc-100 dark:border-zinc-800/80 shadow-xl shadow-zinc-100/40 dark:shadow-none space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                  My Active Listings ({totalListed})
                </h3>
                {totalListed > 0 && (
                  <Link
                    href="/items/manage"
                    className="text-xs font-semibold text-green-700 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 transition"
                  >
                    View All
                  </Link>
                )}
              </div>

              {totalListed === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 dark:text-zinc-500">
                    🌱
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                      No listed products yet
                    </p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500">
                      Start publishing botanical specimens to fill your inventory.
                    </p>
                  </div>
                  <Link
                    href="/items/add"
                    className="inline-flex rounded-lg bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white px-4 py-2 text-xs font-bold transition"
                  >
                    Add Your First Plant
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800/60 max-h-[380px] overflow-y-auto pr-1">
                  {userProducts.slice(0, 5).map((product) => (
                    <div
                      key={product.id}
                      className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-800/80 shrink-0">
                          <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-green-700 dark:group-hover:text-green-400 transition truncate max-w-[200px] sm:max-w-xs">
                            {product.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                            <span>{product.category}</span>
                            <span>•</span>
                            <span className="text-amber-500 flex items-center gap-0.5">
                              ★ {(Number(product.rating) || 0).toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="text-sm font-black text-green-700 dark:text-green-400">
                          ${(Number(product.price) || 0).toFixed(2)}
                        </span>
                        <Link
                          href={`/shop/${product.id}`}
                          className="rounded-lg bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-850 dark:hover:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-800/80 px-3 py-1.5 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 transition"
                        >
                          View Listing
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
