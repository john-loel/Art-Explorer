import { Head, Link, router } from '@inertiajs/react';

type Artwork = {
    id: number;
    title: string;
    artist: string;
    image: string;
};

type Props = {
    artworks: Artwork[];
    currentPage: number;
    hasMore: boolean;
};

export default function Index({
    artworks,
    currentPage,
    hasMore,
}: Props) {
    return (
        <>
            <Head title="Art Explorer" />

            <div className="min-h-screen bg-[#f8f5ef] text-[#29251f]">

                <header className="bg-[#29251f] px-6 py-20 text-center text-white">
                    <div className="mx-auto max-w-4xl">
                        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#d6b98c]">
                            Discover Art. Explore Stories.
                        </p>

                        <h1 className="text-4xl font-bold md:text-6xl">
                            Art Explorer
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#e5ddd1]">
                            Take a journey through the beauty of landscape
                            art and discover remarkable works from The
                            Metropolitan Museum of Art.
                        </p>

                        <a
                            href="#section-one"
                            className="mt-8 inline-block rounded-full bg-[#d6b98c] px-8 py-3 font-semibold text-[#29251f] transition hover:bg-[#ead4ae]"
                        >
                            Begin Exploring
                        </a>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-6 py-16">

                    <section id="section-one" className="mb-16">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#a17b4b]">
                            Section 01
                        </p>

                        <h2 className="text-3xl font-bold">
                            The Beauty of Nature
                        </h2>

                        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#71695f]">
                            Landscape art captures the beauty and character
                            of the natural world. Through paintings, artists
                            bring mountains, rivers, forests, and open skies
                            to life, allowing viewers to experience nature
                            through different artistic perspectives.
                        </p>

                        <p className="mt-4 max-w-3xl leading-relaxed text-[#71695f]">
                            Every landscape tells a story. Some express
                            peace and beauty, while others show the power
                            and changing moods of nature.
                        </p>
                    </section>

                    <div className="mb-16 border-l-4 border-[#d6b98c] py-2 pl-6">
                        <p className="italic text-[#71695f]">
                            As we appreciate the beauty of nature, we can
                            also discover how different artists interpret
                            the world around them.
                        </p>
                    </div>

                    <section id="section-two" className="mb-16">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#a17b4b]">
                            Section 02
                        </p>

                        <h2 className="text-3xl font-bold">
                            Landscapes Across Cultures
                        </h2>

                        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#71695f]">
                            Artists from different backgrounds and periods
                            have represented landscapes in their own
                            unique ways. Their choices of colors,
                            composition, and artistic techniques help
                            communicate different experiences of nature.
                        </p>

                        <p className="mt-4 max-w-3xl leading-relaxed text-[#71695f]">
                            By exploring these artworks, we can appreciate
                            the variety of artistic expressions and the
                            different ways people connect with their
                            surroundings.
                        </p>
                    </section>

                    <div className="mb-16 border-l-4 border-[#d6b98c] py-2 pl-6">
                        <p className="italic text-[#71695f]">
                            Now that we have explored the meaning and
                            variety of landscape art, let us take a closer
                            look at artworks from the museum collection.
                        </p>
                    </div>

                    <section id="section-three">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#a17b4b]">
                            Section 03
                        </p>

                        <h2 className="text-3xl font-bold">
                            Explore the Collection
                        </h2>

                        <p className="mb-8 mt-5 max-w-3xl text-lg leading-relaxed text-[#71695f]">
                            Discover landscape artworks from The
                            Metropolitan Museum of Art. Each artwork offers
                            a different view of the natural world and the
                            creativity of its artist.
                        </p>

                        {artworks.length === 0 ? (
                            <p className="rounded-xl bg-white p-6 text-[#71695f] shadow-sm">
                                No artworks are available right now.
                                Please try again later.
                            </p>
                        ) : (
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {artworks.map((artwork) => (
                                    <article
                                        key={artwork.id}
                                        className="overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <img
                                            src={artwork.image}
                                            alt={artwork.title}
                                            loading="lazy"
                                            className="h-64 w-full object-cover"
                                        />

                                        <div className="p-5">
                                            <h3 className="font-semibold">
                                                {artwork.title || 'Untitled'}
                                            </h3>

                                            <p className="mt-2 text-sm text-[#71695f]">
                                                {artwork.artist || 'Unknown artist'}
                                            </p>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    router.post('/favorites', {
                                                        artwork_id: artwork.id,
                                                        artwork_title: artwork.title || 'Untitled',
                                                        artist_name: artwork.artist || '',
                                                        image: artwork.image,
                                                    })
                                                }
                                                className="mt-4 rounded-full bg-[#29251f] px-5 py-2 text-sm font-medium text-white hover:bg-[#514638]"
                                            >
                                                Save to Favorites
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}

                        <div className="mt-10 flex items-center justify-between">
                            {currentPage > 1 ? (
                                <Link
                                    href={`/artworks?page=${currentPage - 1}`}
                                    preserveScroll
                                    className="rounded-full bg-[#29251f] px-6 py-3 text-sm font-medium text-white hover:bg-[#514638]"
                                >
                                    Previous
                                </Link>
                            ) : (
                                <span className="rounded-full bg-gray-300 px-6 py-3 text-sm text-gray-600">
                                    Previous
                                </span>
                            )}

                            <span className="font-medium">
                                Page {currentPage}
                            </span>

                            {hasMore ? (
                                <Link
                                    href={`/artworks?page=${currentPage + 1}`}
                                    preserveScroll
                                    className="rounded-full bg-[#29251f] px-6 py-3 text-sm font-medium text-white hover:bg-[#514638]"
                                >
                                    Next
                                </Link>
                            ) : (
                                <span className="rounded-full bg-gray-300 px-6 py-3 text-sm text-gray-600">
                                    Next
                                </span>
                            )}
                        </div>
                    </section>

                </main>

                <footer className="bg-[#29251f] px-6 py-8 text-center text-sm text-[#e5ddd1]">
                    Art Explorer | Powered by The Metropolitan Museum of Art Collection API
                </footer>

            </div>
        </>
    );
}
