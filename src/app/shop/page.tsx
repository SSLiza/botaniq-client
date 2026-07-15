import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/lib/actions/products";
import ShopFilters from "@/components/shared/ShopFilters";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams;
  const search = typeof params.search === "string" ? params.search : "";
  const category = typeof params.category === "string" ? params.category : "All";
  const sort = typeof params.sort === "string" ? params.sort : "default";
  const page = typeof params.page === "string" ? Number(params.page) : 1;

  const { products, pagination } = await getProducts({
    search,
    category,
    sort,
    page,
    limit: 8,
  });

  // Generate pagination URLs
  const getPageUrl = (pageNumber: number) => {
    const queryParams = new URLSearchParams();
    if (search) queryParams.set("search", search);
    if (category !== "All") queryParams.set("category", category);
    if (sort !== "default") queryParams.set("sort", sort);
    queryParams.set("page", pageNumber.toString());
    return `/shop?${queryParams.toString()}`;
  };

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-widest">
            Botanical Catalog
          </span>
          <h1 className="text-3xl font-black text-zinc-950 dark:text-white tracking-tight sm:text-4xl">
            Explore Plants
          </h1>
          <p className="text-sm text-zinc-500 max-w-xl">
            Browse our carefully hand-raised species. Filter by category, adjust pricing sort styles, and locate the ideal plant companion.
          </p>
        </div>

        {/* Filters */}
        <ShopFilters
          currentSearch={search}
          currentCategory={category}
          currentSort={sort}
        />

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((plant) => (
              <div
                key={plant.id}
                className="group flex flex-col bg-white dark:bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800/80 shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Fixed aspect ratio container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                  <Image
                    src={plant.image}
                    alt={plant.title}
                    fill
                    sizes="(max-w-72) 100vw, 300px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-zinc-800 dark:text-zinc-200 border border-zinc-100 dark:border-zinc-800">
                    {plant.category}
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                        {plant.title}
                      </h3>
                      <span className="text-xs text-amber-500 font-bold flex items-center gap-0.5">
                        ★ {plant.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {plant.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-semibold text-zinc-400">Price</span>
                      <span className="text-lg font-black text-green-700 dark:text-green-400">
                        ${plant.price.toFixed(2)}
                      </span>
                    </div>

                    <Link
                      href={`/shop/${plant.id}`}
                      className="block w-full text-center py-2 px-4 rounded-lg bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white text-xs font-bold transition cursor-pointer"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-zinc-900/50 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 p-16 text-center space-y-3">
            <span className="text-4xl block">🔍</span>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">No plants found</h3>
            <p className="text-xs text-zinc-500 max-w-xs mx-auto">
              We couldn&apos;t locate any plants matching your current filter keywords. Try resetting your search parameters.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-2 bg-green-700 hover:bg-green-800 text-white font-medium text-xs px-5 py-2.5 rounded-lg transition"
            >
              Reset Filters
            </Link>
          </div>
        )}

        {/* Pagination Section */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-6">
            {/* Prev Button */}
            {pagination.currentPage > 1 ? (
              <Link
                href={getPageUrl(pagination.currentPage - 1)}
                className="px-4 py-2 text-xs font-bold border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition"
              >
                &larr; Previous
              </Link>
            ) : (
              <button
                disabled
                className="px-4 py-2 text-xs font-bold border border-zinc-200 dark:border-zinc-800 text-zinc-400 rounded-lg opacity-50 cursor-not-allowed"
              >
                &larr; Previous
              </button>
            )}

            {/* Page numbers */}
            {Array.from({ length: pagination.totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              const isCurrent = pageNum === pagination.currentPage;
              return (
                <Link
                  key={pageNum}
                  href={getPageUrl(pageNum)}
                  className={`px-3 py-2 text-xs font-bold rounded-lg border transition ${isCurrent
                    ? "bg-green-700 border-green-700 text-white dark:bg-green-600 dark:border-green-600"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                    }`}
                >
                  {pageNum}
                </Link>
              );
            })}

            {/* Next Button */}
            {pagination.currentPage < pagination.totalPages ? (
              <Link
                href={getPageUrl(pagination.currentPage + 1)}
                className="px-4 py-2 text-xs font-bold border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition"
              >
                Next &rarr;
              </Link>
            ) : (
              <button
                disabled
                className="px-4 py-2 text-xs font-bold border border-zinc-200 dark:border-zinc-800 text-zinc-400 rounded-lg opacity-50 cursor-not-allowed"
              >
                Next &rarr;
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
