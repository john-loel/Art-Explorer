<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Throwable;

class ArtworkController extends Controller
{
    public function index(Request $request)
    {
        $page = max(1, (int) $request->query('page', 1));
        $limit = 20;
        $offset = ($page - 1) * $limit;

        try {
            $cacheKey = "met_landscape_page_{$page}";

            $cacheHit = Cache::has($cacheKey);

            Log::info('Artwork cache status', [
                'cache_key' => $cacheKey,
                'cache_hit' => $cacheHit,
            ]);

            $result = Cache::remember(
                $cacheKey,
                3600,
                function () use ($limit, $offset) {
                    $response = Http::timeout(15)
                        ->retry(2, 500)
                        ->get(
                            'https://collectionapi.metmuseum.org/public/collection/v1.1/search',
                            [
                                'hasImages' => 'true',
                                'q' => 'landscape',
                                'limit' => $limit,
                                'offset' => $offset,
                            ]
                        );

                    $response->throw();

                    $objectIDs = $response->json('objectIDs') ?? [];
                    $total = $response->json('total') ?? 0;
                    $artworks = [];

                    foreach ($objectIDs as $id) {
                        try {
                            $artworkResponse = Http::timeout(15)
                                ->retry(2, 500)
                                ->get(
                                    "https://collectionapi.metmuseum.org/public/collection/v1/objects/{$id}"
                                );

                            if (!$artworkResponse->successful()) {
                                continue;
                            }

                            $artwork = $artworkResponse->json();

                            if (!empty($artwork['primaryImageSmall'])) {
                                $artworks[] = [
                                    'id' => $artwork['objectID'],
                                    'title' => $artwork['title'] ?? 'Untitled',
                                    'artist' => $artwork['artistDisplayName'] ?? '',
                                    'image' => $artwork['primaryImageSmall'],
                                ];
                            }
                        } catch (Throwable $e) {
                            Log::warning('Unable to retrieve an artwork.', [
                                'object_id' => $id,
                                'error' => $e->getMessage(),
                            ]);

                            continue;
                        }

                        if (count($artworks) >= 9) {
                            break;
                        }
                    }

                    return [
                        'artworks' => $artworks,
                        'total' => $total,
                    ];
                }
            );
        } catch (Throwable $e) {
            Log::error('Met Museum API request failed.', [
                'error' => $e->getMessage(),
            ]);

            $result = [
                'artworks' => [],
                'total' => 0,
            ];
        }

        return Inertia::render('Artworks/Index', [
            'artworks' => $result['artworks'],
            'currentPage' => $page,
            'hasMore' => $offset + $limit < $result['total'],
        ]);
    }
}
