export default function RepottingPage() {
    return (
        <main className="min-h-screen bg-green-50">
            <section className="bg-lime-700 text-white py-16">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl font-bold">🪴 Repotting Guide</h1>
                    <p className="mt-4">
                        Repotting gives plants more room to grow healthy roots.
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 py-12">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <ul className="list-disc ml-6 space-y-4">
                        <li>Repot every 1–2 years.</li>
                        <li>Choose a slightly larger pot.</li>
                        <li>Water after repotting.</li>
                        <li>Repot during spring when possible.</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}