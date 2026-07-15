import Link from "next/link";
import {
    Droplets,
    Sun,
    Sprout,
    Scissors,
    Bug,
    Flower2,
    ArrowRight,
} from "lucide-react";

const careGuides = [
    {
        title: "Watering Guide",
        description:
            "Learn how often to water different types of plants and avoid overwatering.",
        href: "/plant-care/watering",
        icon: Droplets,
    },
    {
        title: "Sunlight Requirements",
        description:
            "Understand the ideal light conditions for indoor and outdoor plants.",
        href: "/plant-care/sunlight",
        icon: Sun,
    },
    {
        title: "Soil & Fertilizer",
        description:
            "Discover the best soil mix and fertilizer schedule for healthy growth.",
        href: "/plant-care/soil-fertilizer",
        icon: Sprout,
    },
    {
        title: "Repotting & Pruning",
        description:
            "Know when to repot your plants and how to prune them correctly.",
        href: "/plant-care/repotting",
        icon: Scissors,
    },
    {
        title: "Pest Control",
        description:
            "Protect your plants from common insects and diseases naturally.",
        href: "/plant-care/pest-control",
        icon: Bug,
    },
    {
        title: "Seasonal Care Tips",
        description:
            "Keep your plants thriving throughout every season of the year.",
        href: "/plant-care/seasonal-care",
        icon: Flower2,
    },
];

export default function PlantCarePage() {
    return (
        <main className="bg-green-50 min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-green-700 to-emerald-600 text-white">
                <div className="max-w-7xl mx-auto px-6 py-20 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold">
                        Plant Care Guide 🌿
                    </h1>

                    <p className="mt-6 max-w-2xl mx-auto text-lg text-green-100">
                        Everything you need to know to keep your plants healthy,
                        beautiful, and thriving all year round.
                    </p>
                </div>
            </section>

            {/* Care Guides */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {careGuides.map((guide) => {
                        const Icon = guide.icon;

                        return (
                            <Link
                                key={guide.title}
                                href={guide.href}
                                className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-green-100"
                            >
                                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                                    <Icon className="w-7 h-7 text-green-700" />
                                </div>

                                <h2 className="mt-5 text-xl font-semibold text-gray-800">
                                    {guide.title}
                                </h2>

                                <p className="mt-3 text-gray-600 leading-relaxed">
                                    {guide.description}
                                </p>

                                <div className="mt-6 flex items-center text-green-700 font-medium group-hover:translate-x-1 transition">
                                    Learn More
                                    <ArrowRight className="ml-2 w-4 h-4" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Tips Section */}
            <section className="bg-white py-16">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="rounded-3xl bg-green-700 text-white p-10 text-center">
                        <h2 className="text-3xl font-bold">
                            Quick Plant Care Tips 🌱
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8 mt-10">
                            <div>
                                <h3 className="font-semibold text-xl">💧 Water Wisely</h3>
                                <p className="mt-2 text-green-100">
                                    Always check the soil before watering. Most plants prefer
                                    slightly dry soil over constantly wet roots.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-semibold text-xl">☀️ Give Proper Light</h3>
                                <p className="mt-2 text-green-100">
                                    Place your plants where they receive the amount of sunlight
                                    recommended for their species.
                                </p>
                            </div>

                            <div>
                                <h3 className="font-semibold text-xl">🌿 Feed Regularly</h3>
                                <p className="mt-2 text-green-100">
                                    Fertilize during the growing season to encourage lush,
                                    healthy growth.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}