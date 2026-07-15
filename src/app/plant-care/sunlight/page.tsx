export default function SunlightPage() {
    return (
        <main className="min-h-screen bg-yellow-50">
            <section className="bg-yellow-600 text-white py-16">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl font-bold">☀️ Sunlight Requirements</h1>
                    <p className="mt-4">
                        Give your plants the right amount of light for healthy growth.
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 py-12">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <ul className="list-disc ml-6 space-y-4">
                        <li>Indoor plants prefer bright indirect sunlight.</li>
                        <li>Rotate pots weekly.</li>
                        <li>Avoid harsh afternoon sun.</li>
                        <li>Keep shade-loving plants away from direct light.</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}