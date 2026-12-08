import { Head, Link } from '@inertiajs/react';
import { dashboard } from '@/routes';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-[#f8f5ef] p-6 text-[#29251f]">
                <div className="mx-auto max-w-5xl">
                    <h1 className="text-3xl font-bold">
                        Welcome to Art Explorer
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Discover artworks and save your favorite pieces.
                    </p>

                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        <div className="rounded-xl border bg-white p-6 shadow-sm">
                            <h2 className="text-xl font-semibold">
                                Explore Artworks
                            </h2>

                            <p className="mt-2 text-gray-600">
                                Browse landscape artworks from the Metropolitan
                                Museum of Art collection.
                            </p>

                            <Link
                                href="/artworks"
                                className="mt-4 inline-block rounded-lg bg-[#29251f] px-5 py-2 text-white hover:bg-[#494238]"
                            >
                                Explore Artworks
                            </Link>
                        </div>

                        <div className="rounded-xl border bg-white p-6 shadow-sm">
                            <h2 className="text-xl font-semibold">
                                My Favorites
                            </h2>

                            <p className="mt-2 text-gray-600">
                                View and manage the artworks you have saved.
                            </p>

                            <Link
                                href="/favorites"
                                className="mt-4 inline-block rounded-lg bg-[#29251f] px-5 py-2 text-white hover:bg-[#494238]"
                            >
                                View Favorites
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
