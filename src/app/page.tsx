import Link from "next/link";
import Image from "next/image";
import { getDashboardStats } from "@/lib/actions/products";
import { getRecentReviews } from "@/lib/actions/reviews";
import StatsSection from "@/components/shared/StatsSection";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { totalProducts, categoryDistribution, salesTrend } = await getDashboardStats();
  const reviews = await getRecentReviews(2);

  const categories = [
    {
      name: "Indoor Plants",
      count: "5 Species",
      image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80",
      description: "Air-purifying leafy friends for rooms and offices.",
      href: "/shop?category=Indoor"
    },
    {
      name: "Succulents & Cacti",
      count: "2 Species",
      image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=600&q=80",
      description: "Sun-loving plants that thrive with minimal water.",
      href: "/shop?category=Succulents"
    },
    {
      name: "Rare Collection",
      count: "1 Species",
      image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=600&q=80",
      description: "Striking variegations and unique foliage patterns.",
      href: "/shop?category=Rare"
    }
  ];

  const features = [
    {
      title: "Air Purifying",
      desc: "Carefully curated species that naturally filter toxins and improve air quality in your home.",
      icon: (
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="h-6 w-6 text-green-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18" />
        </svg>
      )
    },
    {
      title: "Sustainable Packaging",
      desc: "Biodegradable pots and recycled shipping packaging to minimize ecological footprint.",
      icon: (
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="h-6 w-6 text-green-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      title: "Expert Plant Advice",
      desc: "Every plant includes detailed care logs, email assistance, and diagnostic support.",
      icon: (
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="h-6 w-6 text-green-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.364l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    }
  ];

  const blogs = [
    {
      title: "How to Keep Your Monstera Fenestrated & Happy",
      excerpt: "Understanding split patterns, watering schedules, and bright indirect light setups.",
      image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80",
      date: "July 10, 2026"
    },
    {
      title: "Succeeding with Cacti & Rosette Succulents",
      excerpt: "Demystifying the 'soak and dry' watering style and optimal organic soils.",
      image: "https://images.unsplash.com/photo-1519098901909-b1553a1190af?auto=format&fit=crop&w=400&q=80",
      date: "June 28, 2026"
    },
    {
      title: "The Ultimate Guide to Plant Re-potting",
      excerpt: "When to scale up pots, choosing organic soils, and avoiding root shock.",
      image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=400&q=80",
      date: "May 15, 2026"
    }
  ];

  const faqs = [
    {
      question: "How long does standard delivery take?",
      answer: "We dispatch orders within 48 hours. Shipping takes 2-4 business days depending on location. Plants are watered prior to departure and protected in thermal sleeves."
    },
    {
      question: "What is your plant guarantee?",
      answer: "We offer a 30-day guarantee. If your plant arrives damaged or dies within 30 days, we will ship a replacement or refund you immediately."
    },
    {
      question: "How do I know when to water my plant?",
      answer: "The care details on our product pages specify optimal conditions. As a rule of thumb, insert a finger 2 inches into the soil; if dry, water thoroughly."
    }
  ];

  return (
    <div className="flex flex-col bg-zinc-50 dark:bg-zinc-950 transition-colors duration-200">
      
      {/* 1. Hero Section */}
      <section className="relative h-[65vh] flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 dark:from-zinc-900 dark:to-zinc-950 overflow-hidden border-b border-zinc-100 dark:border-zinc-800">
        <div className="absolute inset-0 opacity-10 dark:opacity-5">
          <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-green-500 blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-emerald-500 blur-3xl"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-950 dark:text-green-300">
            🌱 Organic & Hand-Raised Plants
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white max-w-3xl mx-auto leading-[1.1]">
            Grow Your Own <span className="text-green-700 dark:text-green-400">Green Sanctuary</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Discover a curated collection of indoor foliage, succulents, and rare plant varieties delivered securely to your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="rounded-full bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white font-medium px-8 py-3 text-sm transition shadow-lg shadow-green-700/20"
            >
              Explore Shop
            </Link>
            <Link
              href="/about"
              className="rounded-full bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-850 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 font-medium px-8 py-3 text-sm transition"
            >
              Our Mission
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Categories Grid */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Shop by Category</h2>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">Explore targeted foliage species suited for your environmental options.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group relative flex flex-col justify-end h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-zinc-100 dark:border-zinc-800/80 transition"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-90 group-hover:brightness-[0.85]"
              />
              <div className="relative p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white space-y-1">
                <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">{cat.count}</span>
                <h3 className="text-xl font-bold">{cat.name}</h3>
                <p className="text-xs text-zinc-300 line-clamp-2">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Features List */}
      <section className="py-20 bg-zinc-100/50 dark:bg-zinc-900/30 border-y border-zinc-100 dark:border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feat) => (
            <div key={feat.title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200/50 dark:border-zinc-800">
                {feat.icon}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-zinc-955 dark:text-zinc-100">{feat.title}</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Statistics Section (with Recharts graphs) */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Growth & Metrics</h2>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">Tracking botanical variety, client orders, and sales performance trends.</p>
        </div>
        <StatsSection
          totalProducts={totalProducts}
          categoryDistribution={categoryDistribution}
          salesTrend={salesTrend}
        />
      </section>

      {/* 5. Customer Testimonials */}
      <section className="py-20 bg-zinc-100/50 dark:bg-zinc-900/30 border-y border-zinc-100 dark:border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Botanist Feedbacks</h2>
            <p className="text-sm text-zinc-500 max-w-md mx-auto">See what our premium customer circle says about plant condition and delivery care.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white dark:bg-zinc-900/50 p-8 rounded-2xl border border-zinc-100 dark:border-zinc-800/80 shadow-md"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="h-14 w-14 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center text-green-700 font-bold">
                          {review.userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{review.userName}</p>
                          <p className="text-xs text-zinc-400 dark:text-zinc-500">{new Date(review.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-amber-500 font-bold text-sm flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, index) => (
                        <span key={index}>★</span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-5 text-sm italic text-zinc-600 dark:text-zinc-400">&quot;{review.comment}&quot;</p>
                </div>
              ))
            ) : (
              <div className="md:col-span-2 rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-700/80 bg-white dark:bg-zinc-900/40 p-10 text-center text-zinc-500 dark:text-zinc-400">
                No reviews are available yet. Once customers leave feedback, this section will update with real testimonials from the database.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Botanical Blogs / Articles */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Care Logs & Articles</h2>
          <p className="text-sm text-zinc-500 max-w-md mx-auto">Fresh entries from our plant care experts to help your green sanctuary thrive.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.title}
              className="group flex flex-col bg-white dark:bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800/80 shadow-md hover:shadow-xl transition"
            >
              <div className="relative h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-900/50">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs text-zinc-400">{blog.date}</span>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 group-hover:text-green-700 dark:group-hover:text-green-400 transition">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{blog.excerpt}</p>
                </div>
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 text-xs font-bold text-green-700 dark:text-green-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article <span>&rarr;</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. FAQ Accordion */}
      <section className="py-20 bg-zinc-100/50 dark:bg-zinc-900/30 border-y border-zinc-100 dark:border-zinc-900">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center space-y-2 mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-sm text-zinc-500">Quick answers to common questions about botanical deliveries.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/80 rounded-xl p-5 [&_summary::-webkit-details-marker]:hidden cursor-pointer transition shadow-sm"
              >
                <summary className="flex items-center justify-between font-semibold text-sm sm:text-base text-zinc-900 dark:text-zinc-50 select-none">
                  {faq.question}
                  <span className="text-zinc-400 dark:text-zinc-500 group-open:rotate-180 transition-transform duration-200">
                    &darr;
                  </span>
                </summary>
                <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter CTA */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-green-800/10 dark:bg-zinc-900/50 p-12 rounded-3xl border border-green-700/10 dark:border-zinc-800/80 max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">Join the Botaniq Club</h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Subscribe to receive care checklists, early notifications on rare restocks, and a 10% discount on your first order.
          </p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm text-zinc-900 dark:text-white"
            />
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}
