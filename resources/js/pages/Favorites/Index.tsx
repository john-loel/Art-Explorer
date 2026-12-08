import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

type Favorite = {
    id: number;
    artwork_id: number;
    artwork_title: string;
    artist_name: string | null;
    image: string | null;
    notes: string | null;
};

type Props = {
    favorites: Favorite[];
};

export default function Index({ favorites }: Props) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [notes, setNotes] = useState('');

    function deleteFavorite(id: number) {
        if (confirm('Are you sure you want to remove this favorite?')) {
            router.delete(`/favorites/${id}`);
        }
    }

    function updateFavorite(favorite: Favorite) {
        router.put(`/favorites/${favorite.id}`, {
            artwork_title: favorite.artwork_title,
            artist_name: favorite.artist_name || '',
            image: favorite.image || '',
            notes: notes,
        });

        setEditingId(null);
    }

    function logout() {
        router.post('/logout');
    }

    return (
        <>
            <Head title="My Favorites" />

            <div className="min-h-screen bg-[#f8f5ef] px-6 py-10 text-[#29251f]">
                <div className="mx-auto max-w-7xl">
                    <header className="mb-10 flex items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold">
                                My Favorite Artworks
                            </h1>
                            <p className="mt-2 text-[#71695f]">
                                View and manage the artworks you have saved.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={logout}
                            className="rounded-full bg-[#29251f] px-6 py-3 text-sm font-medium text-white hover:bg-[#514638]"
                        >
                            Log Out
                        </button>
                    </header>

                    {favorites.length === 0 ? (
                        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
                            <h2 className="text-xl font-semibold">
                                No favorites yet
                            </h2>
                            <p className="mt-3 text-[#71695f]">
                                Explore the collection and save artworks you would like to keep.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {favorites.map((favorite) => (
                                <article
                                    key={favorite.id}
                                    className="overflow-hidden rounded-xl bg-white shadow-md"
                                >
                                    {favorite.image && (
                                        <img
                                            src={favorite.image}
                                            alt={favorite.artwork_title}
                                            className="h-64 w-full object-cover"
                                        />
                                    )}

                                    <div className="p-6">
                                        <h2 className="font-semibold">
                                            {favorite.artwork_title}
                                        </h2>

                                        <p className="mt-2 text-sm text-[#71695f]">
                                            {favorite.artist_name || 'Unknown artist'}
                                        </p>

                                        {editingId === favorite.id ? (
                                            <div className="mt-4">
                                                <label className="block text-sm font-medium">
                                                    Personal Notes
                                                </label>
                                                <textarea
                                                    value={notes}
                                                    onChange={(event) => setNotes(event.target.value)}
                                                    className="mt-2 w-full rounded-lg border p-3"
                                                    rows={3}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => updateFavorite(favorite)}
                                                    className="mt-3 rounded-full bg-[#29251f] px-5 py-2 text-sm text-white"
                                                >
                                                    Save Changes
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <p className="mt-4 text-sm text-[#71695f]">
                                                    {favorite.notes || 'No notes added.'}
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditingId(favorite.id);
                                                        setNotes(favorite.notes || '');
                                                    }}
                                                    className="mt-4 rounded-full bg-[#29251f] px-5 py-2 text-sm text-white"
                                                >
                                                    Edit Notes
                                                </button>
                                            </>
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => deleteFavorite(favorite.id)}
                                            className="ml-2 mt-4 rounded-full bg-red-700 px-5 py-2 text-sm font-medium text-white hover:bg-red-800"
                                        >
                                            Remove Favorite
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
