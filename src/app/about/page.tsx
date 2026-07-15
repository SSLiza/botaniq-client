import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      title: "Botanical Excellence",
      desc: "Every plant we dispatch is raised by professional botanists, fully inspected for root health, and shipped at peak hydration."
    },
    {
      title: "Ecological Care",
      desc: "Our soil mixes are 100% organic, and all of our shipping packages use biodegradable structures to protect the environment."
    },
    {
      title: "Community Growth",
      desc: "We provide open-source plant care guides, diagnostics assistance, and host local gardening events to support hobbyists."
    }
  ];

  return (
    <div className="flex-1 bg-zinc-50 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8 py-16 transition-colors duration-200">
      <div className="mx-auto max-w-4xl space-y-16">
        
        {/* Banner header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-widest bg-green-50 dark:bg-green-950/40 border border-green-100 dark:border-green-900/30 px-3 py-1 rounded-full">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-tight leading-tight">
            Cultivating Life in <span className="text-green-700 dark:text-green-400">Urban Spaces</span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-500 max-w-xl mx-auto leading-relaxed">
            Botaniq began with a simple belief: everyone deserves a green sanctuary. We design simple, accessible avenues to adopt healthy plants.
          </p>
        </div>

        {/* Brand values grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val) => (
            <div
              key={val.title}
              className="bg-white dark:bg-zinc-900/40 border border-zinc-100 dark:border-zinc-800/80 p-6 rounded-2xl shadow-sm space-y-2"
            >
              <h3 className="font-bold text-zinc-900 dark:text-zinc-50">{val.title}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>

        {/* Narrative layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-150 dark:bg-zinc-900 shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80"
              alt="Botanist at greenhouse"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-zinc-955 dark:text-white tracking-tight">
              Grown With Scientific Care
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Unlike generic nurseries that source plants from industrial farms, all Botaniq species are raised locally in climate-controlled greenhouse bays located in Portland, Oregon.
            </p>
            <p className="text-sm text-zinc-500 leading-relaxed">
              We monitor temperature variables, adjust soil microbes, and track growth speed to guarantee that when a plant arrives at your doorstep, it is ready to thrive.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-block bg-green-700 hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700 text-white font-medium text-xs px-6 py-2.5 rounded-lg transition"
              >
                Browse Our Plants
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
