export default function PestControlPage() {
    return (
        <main className="min-h-screen bg-red-50">
            <section className="bg-red-600 text-white py-16">
                <div className="max-w-5xl mx-auto px-6">
                    <h1 className="text-4xl font-bold">🐞 Pest Control</h1>
                    <p className="mt-4">
                        Protect your plants from insects and diseases naturally.
                    </p>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 py-12">
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <ul className="list-disc ml-6 space-y-4">
                        <li>Inspect leaves regularly.</li>
                        <li>Use neem oil.</li>
                        <li>Remove damaged leaves.</li>
                        <li>Always keep your plants clean.</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}