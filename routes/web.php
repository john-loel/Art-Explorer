<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ArtworkController;
use App\Http\Controllers\FavoriteController;

Route::inertia('/', 'welcome')->name('home');

Route::get('/artworks', [ArtworkController::class, 'index'])
    ->name('artworks.index');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::resource('favorites', FavoriteController::class)
        ->only(['index', 'store', 'update', 'destroy']);
});

require __DIR__.'/settings.php';
