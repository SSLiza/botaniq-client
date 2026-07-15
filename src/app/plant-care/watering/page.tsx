export default function WateringPage() {
    return (
        <main className="min-h-screen bg-green-50">
            <section className="bg-green-700 text-white py-16">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl font-bold">💧 Watering Guide</h1>
                    <p className="mt-4 text-green-100">
                        Proper watering is the key to healthy and thriving plants.
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 py-12">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <h2 className="text-2xl font-semibold mb-6">Tips</h2>

                    <ul className="list-disc ml-6 space-y-4 text-gray-700">
                        <li>Check the top 1–2 inches of soil before watering.</li>
                        <li>Avoid overwatering to prevent root rot.</li>
                        <li>Use pots with drainage holes.</li>
                        <li>Reduce watering during winter.</li>
                        <li>Water early morning or evening.</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}