export default function SoilFertilizerPage() {
    return (
        <main className="min-h-screen bg-green-50">
            <section className="bg-emerald-700 text-white py-16">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl font-bold">🌱 Soil & Fertilizer</h1>
                    <p className="mt-4">
                        Healthy soil provides nutrients for strong plants.
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 py-12">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <ul className="list-disc ml-6 space-y-4">
                        <li>Use well-draining potting mix.</li>
                        <li>Fertilize every 4–6 weeks.</li>
                        <li>Don't over-fertilize.</li>
                        <li>Replace soil every 1–2 years.</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}