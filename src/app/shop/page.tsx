import Link from "next/link";
import { getProducts } from "@/lib/actions/products";
import ShopFilters from "@/components/shared/ShopFilters";
import ShopGrid from "@/components/shop/ShopGrid";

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

  const { pagination } = await getProducts({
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

        <ShopGrid search={search} category={category} sort={sort} page={page} />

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
