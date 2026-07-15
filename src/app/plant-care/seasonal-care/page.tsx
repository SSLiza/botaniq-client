export default function SeasonalCarePage() {
    return (
        <main className="min-h-screen bg-blue-50">
            <section className="bg-blue-700 text-white py-16">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl font-bold">🍂 Seasonal Care</h1>
                    <p className="mt-4">
                        Adjust your plant care routine with changing seasons.
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 py-12">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <ul className="list-disc ml-6 space-y-4">
                        <li>Water less during winter.</li>
                        <li>Increase humidity in dry weather.</li>
                        <li>Fertilize during spring and summer.</li>
                        <li>Move sensitive plants indoors before frost.</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}