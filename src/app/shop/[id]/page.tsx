import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductById, getProducts } from "@/lib/actions/products";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  // Get related items (exclude current item)
  const { products: rawRelated } = await getProducts({
    category: product.category,
    limit: 5,
  });
  const related = rawRelated.filter((p) => p.id !== product.id).slice(0, 4);

  // Specifications
  const specs = [
    { label: "Watering Schedule", value: product.category === "Succulents" ? "Every 2-3 weeks (soak & dry)" : "Weekly (when top 2\" dry)" },
    { label: "Optimal Sunlight", value: product.category === "Succulents" || product.category === "Rare" ? "Bright Direct to Indirect" : "Bright Indirect to Partial Shade" },
    { label: "Temperature Range", value: "65°F - 85°F (18°C - 29°C)" },
    { label: "Pet Safe / Toxic", value: product.title?.includes("Lily") || product.title?.includes("Fig") ? "Toxic to pets (keep away)" : "Non-Toxic / Pet Friendly" },
    { label: "Growth Habit", value: product.title?.includes("Hanging") || product.title?.includes("Pothos") ? "Climbing vine / Trailing" : "Upright / Clumping" }
  ];

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
      <div className="mx-auto max-w-7xl space-y-16">

        {/* Breadcrumb navigation */}
        <nav className="text-xs font-semibold text-zinc-500">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <span className="mx-2">&gt;</span>
          <Link href="/shop" className="hover:text-green-600">Shop</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-zinc-800 dark:text-zinc-200">{product.title}</span>
        </nav>

        {/* Product Hero Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Main Image */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-zinc-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900">
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Details Overview */}
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-widest bg-green-50 dark:bg-green-950/40 border border-green-100 dark:border-green-900/30 px-3 py-1 rounded-full">
                {product.category} Category
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white tracking-tight">
                {product.title}
              </h1>
              <div className="flex items-center gap-4 text-sm pt-2">
                <span className="text-amber-500 font-bold flex items-center gap-0.5">
                  ★ {product.rating.toFixed(1)} / 5.0
                </span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
                <span className="text-zinc-500">Guaranteed Fresh Delivery</span>
              </div>
            </div>

            <div className="border-y border-zinc-200/60 dark:border-zinc-800/60 py-5 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-zinc-400">Total Price</span>
              <span className="text-3xl font-black text-green-700 dark:text-green-400">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {product.fullDescription}
            </p>

            <button className="w-full sm:w-auto px-8 py-3 rounded-full bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white text-sm font-bold shadow-lg shadow-green-700/20 cursor-pointer transition">
              Add to Basket
            </button>
          </div>
        </div>

        {/* Specifications Section */}
        <div className="bg-white dark:bg-zinc-900/40 rounded-3xl border border-zinc-100 dark:border-zinc-800/80 p-8 shadow-md space-y-6">
          <h2 className="text-xl font-black text-zinc-950 dark:text-white border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
            Botanical Specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {specs.map((spec) => (
              <div key={spec.label} className="flex justify-between py-2 border-b border-zinc-100/50 dark:border-zinc-800/50 text-sm">
                <span className="font-medium text-zinc-400">{spec.label}</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-black text-zinc-950 dark:text-white">
            Client Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800/80 p-6 rounded-2xl shadow-sm">
              <div className="flex justify-between mb-3 text-sm">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">Olivia K.</span>
                <span className="text-amber-500 font-bold">★★★★★</span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                &quot;Incredibly fast delivery and very professional packing. The plant is beautiful, healthy, and growing rapidly.&quot;
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800/80 p-6 rounded-2xl shadow-sm">
              <div className="flex justify-between mb-3 text-sm">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">Liam P.</span>
                <span className="text-amber-500 font-bold">★★★★★</span>
              </div>
              <p className="text-xs text-zinc-500 leading-relaxed">
                &quot;The soil was still perfectly damp when it arrived. Exceptional care in packaging. Will buy again!&quot;
              </p>
            </div>
          </div>
        </div>

        {/* Related Items Section */}
        {related.length > 0 && (
          <div className="space-y-8">
            <h2 className="text-xl font-black text-zinc-950 dark:text-white">
              Related Plants
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {related.map((plant) => (
                <div
                  key={plant.id}
                  className="group flex flex-col bg-white dark:bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800/80 shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                    <Image
                      src={plant.image}
                      alt={plant.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <h3 className="font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                        {plant.title}
                      </h3>
                      <p className="text-xs text-zinc-500 line-clamp-1">
                        {plant.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-3">
                      <span className="font-black text-green-700 dark:text-green-400">${plant.price.toFixed(2)}</span>
                      <Link
                        href={`/shop/${plant.id}`}
                        className="py-1.5 px-3 rounded bg-green-700 text-white text-[10px] font-bold"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
