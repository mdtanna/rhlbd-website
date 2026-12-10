<?php

namespace App\Http\Controllers;

use App\Enums\ListingType;
use App\Http\Resources\PropertyCardResource;
use App\Models\Area;
use App\Models\Category;
use App\Models\Project;
use App\Models\Property;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The public home page.
 */
class HomeController extends Controller
{
    public function __invoke(): Response
    {
        // Relations every property card needs (avoids N+1 queries)
        $cardRelations = ['coverImage', 'area', 'category'];

        return Inertia::render('public/home', [
            // "For Sale" section (after "Our Projects"): newest sale listings
            'forSale' => PropertyCardResource::collection(
                Property::published()->where('listing_type', ListingType::Sale)->with($cardRelations)->latest()->take(6)->get()
            ),
            // "Our Projects" section: the first three projects in display order
            'projects' => Project::ordered()->take(3)->get()->map->toPublicArray(),
            'categories' => Category::query()
                ->withCount(['properties' => fn ($q) => $q->published()->where('listing_type', ListingType::Sale)])
                ->orderBy('sort_order')
                ->get(['id', 'name', 'slug', 'icon']),
            'popularAreas' => Area::query()
                ->where('is_popular', true)
                ->withCount(['properties' => fn ($q) => $q->published()->where('listing_type', ListingType::Sale)])
                ->orderByDesc('properties_count')
                ->take(6)
                ->get(['id', 'name', 'slug', 'city', 'image']),
            'areas' => Area::orderBy('name')->get(['name', 'slug']),
            'stats' => [
                'properties' => Property::published()->where('listing_type', ListingType::Sale)->count(),
                'areas' => Area::count(),
                'categories' => Category::count(),
            ],
        ]);
    }
}
