<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FavoriteController extends Controller
{
    // Display the logged-in user's favorites
    public function index()
    {
        $favorites = auth()->user()
            ->favorites()
            ->latest()
            ->get();

        return Inertia::render('Favorites/Index', [
            'favorites' => $favorites,
        ]);
    }

    // Add an artwork to favorites
    public function store(Request $request)
    {
        $validated = $request->validate([
            'artwork_id' => ['required', 'integer'],
            'artwork_title' => ['required', 'string', 'max:255'],
            'artist_name' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'url'],
            'notes' => ['nullable', 'string'],
        ]);

        auth()->user()->favorites()->create($validated);

        return redirect()
            ->route('favorites.index')
            ->with('success', 'Artwork added to favorites.');
    }

    // Update a favorite
    public function update(Request $request, Favorite $favorite)
    {
        abort_unless($favorite->user_id === auth()->id(), 403);

        $validated = $request->validate([
            'artwork_title' => ['required', 'string', 'max:255'],
            'artist_name' => ['nullable', 'string', 'max:255'],
            'image' => ['nullable', 'url'],
            'notes' => ['nullable', 'string'],
        ]);

        $favorite->update($validated);

        return redirect()
            ->route('favorites.index')
            ->with('success', 'Favorite updated successfully.');
    }

    // Delete a favorite
    public function destroy(Favorite $favorite)
    {
        abort_unless($favorite->user_id === auth()->id(), 403);

        $favorite->delete();

        return redirect()
            ->route('favorites.index')
            ->with('success', 'Favorite removed successfully.');
    }
}
