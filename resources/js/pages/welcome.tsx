import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Art Explorer" />

            <div className="min-h-screen bg-[#f8f5ef] text-[#29251f]">
                <header className="flex items-center justify-between px-6 py-5 md:px-12">
                    <h1 className="text-2xl font-bold tracking-wide">
                        Art Explorer
                    </h1>

                    <nav className="flex items-center gap-4">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="rounded-full bg-[#29251f] px-5 py-2 text-sm text-white hover:bg-[#514638]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="text-sm font-medium hover:underline"
                                >
                                    Log in
                                </Link>

                                <Link
                                    href={register()}
                                    className="rounded-full bg-[#29251f] px-5 py-2 text-sm text-white hover:bg-[#514638]"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <main>
                    <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12 md:py-24">
                        <div>
                            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#9b7653]">
                                Discover Art. Explore History.
                            </p>

                            <h2 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
                                Discover the
                                <span className="block text-[#a16e45]">
                                    World's Art
                                </span>
                            </h2>

                            <p className="mb-8 max-w-lg text-lg leading-relaxed text-[#71695f]">
                                Explore remarkable artworks, discover talented
                                artists, and experience the stories behind
                                masterpieces from around the world.
                            </p>

                            <a
                                href="#discover"
                                className="inline-block rounded-full bg-[#29251f] px-8 py-3 font-medium text-white transition hover:bg-[#514638]"
                            >
                                Explore Artworks
                            </a>
                        </div>

                        <div className="overflow-hidden rounded-2xl shadow-xl">
                            <img
                                src="https://images.metmuseum.org/CRDImages/dp/web-large/DP801186.jpg"
                                alt="Classical artwork from The Metropolitan Museum of Art"
                                className="h-[420px] w-full object-cover"
                            />
                        </div>
                    </section>

                    <section
                        id="discover"
                        className="bg-white px-6 py-20 md:px-12"
                    >
                        <div className="mx-auto max-w-7xl text-center">
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#9b7653]">
                                Your Art Journey Starts Here
                            </p>

                            <h2 className="mb-5 text-3xl font-bold md:text-4xl">
                                Explore the World of Art
                            </h2>

                            <p className="mx-auto max-w-2xl leading-relaxed text-[#71695f]">
                                From ancient civilizations to modern
                                masterpieces, discover the beauty, creativity,
                                and history of art through one collection.
                            </p>

                            <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
                                <div className="rounded-xl bg-[#f8f5ef] p-7">
                                    <span className="text-3xl">🖼️</span>
                                    <h3 className="mt-4 text-xl font-semibold">
                                        Famous Artworks
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#71695f]">
                                        Discover remarkable works from
                                        different periods and cultures.
                                    </p>
                                </div>

                                <div className="rounded-xl bg-[#f8f5ef] p-7">
                                    <span className="text-3xl">🎨</span>
                                    <h3 className="mt-4 text-xl font-semibold">
                                        Artists and Creators
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#71695f]">
                                        Learn about the artists behind
                                        extraordinary masterpieces.
                                    </p>
                                </div>

                                <div className="rounded-xl bg-[#f8f5ef] p-7">
                                    <span className="text-3xl">🏛️</span>
                                    <h3 className="mt-4 text-xl font-semibold">
                                        Art History
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#71695f]">
                                        Explore the stories and history
                                        preserved through art.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="px-6 py-8 text-center text-sm text-[#71695f]">
                    Art Explorer · Discover the World's Art
                </footer>
            </div>
        </>
    );
}
