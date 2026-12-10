<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\InquiryController;
use App\Http\Controllers\ManagementController;
use App\Http\Controllers\Owner\PropertyController as OwnerPropertyController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\PropertyController;
use App\Http\Controllers\SubscriberController;
use App\Http\Middleware\SetLocale;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public website
|--------------------------------------------------------------------------
| Pages anyone can open without logging in.
| The React page for each route lives in resources/js/pages/public/...
*/

Route::get('/', HomeController::class)->name('home');

// Language switch in the top menu: remembers the choice for a year, then
// returns to the page the visitor was on.
Route::get('/language/{locale}', function (string $locale) {
    return back()->withCookie(cookie()->forever('locale', $locale));
})->whereIn('locale', SetLocale::SUPPORTED)->name('language.switch');

// Listings & search
Route::get('/properties', [PropertyController::class, 'index'])->name('properties.index');
Route::get('/properties/{property}', [PropertyController::class, 'show'])->name('properties.show');
Route::get('/areas/{area}', [PropertyController::class, 'byArea'])->name('areas.show');
Route::get('/categories/{category}', [PropertyController::class, 'byCategory'])->name('categories.show');

// Static pages
Route::inertia('/about', 'public/about')->name('about');
// Projects (one page, filtered by status). The projects are stored in the
// database and managed by the admin at /admin/projects.
Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
Route::get('/projects/upcoming', [ProjectController::class, 'index'])->defaults('status', 'upcoming')->name('projects.upcoming');
Route::get('/projects/ongoing', [ProjectController::class, 'index'])->defaults('status', 'ongoing')->name('projects.ongoing');
Route::get('/projects/completed', [ProjectController::class, 'index'])->defaults('status', 'completed')->name('projects.completed');
// One project's own page, e.g. /projects/friends-park (unknown slugs → 404 page)
Route::get('/projects/{project}', [ProjectController::class, 'show'])->name('projects.show');

// One service's own page, e.g. /services/architectural-engineering
// ("slug" matches the service's slug in resources/js/lib/services.ts)
Route::get('/services/{slug}', fn (string $slug) => inertia('public/service-show', ['slug' => $slug]))
    ->where('slug', '[a-z0-9-]+')
    ->name('services.show');

// One business product's page, e.g. /business/land-buy-sell ("Our Business
// Products" on the home page; data in resources/js/lib/business.ts).
// It reuses the service page layout.
Route::get('/business/{slug}', fn (string $slug) => inertia('public/service-show', ['slug' => $slug, 'group' => 'business']))
    ->where('slug', '[a-z0-9-]+')
    ->name('business.show');

// Pages in the "About" drop-down menu
Route::inertia('/about/our-story', 'public/our-story')->name('our-story');
// Directors and employees on this page are managed at /admin/team
Route::get('/about/management', ManagementController::class)->name('management');
Route::get('/contact', [ContactController::class, 'show'])->name('contact.show');

// Forms (rate-limited to 5 submissions per minute per visitor to stop spam)
Route::middleware('throttle:5,1')->group(function () {
    Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
    Route::post('/inquiries', [InquiryController::class, 'store'])->name('inquiries.store');
    Route::post('/subscribe', [SubscriberController::class, 'store'])->name('subscribers.store');
});

// Favourites saved in the visitor's browser (no login needed)
Route::get('/saved', [PropertyController::class, 'saved'])->name('properties.saved');

/*
|--------------------------------------------------------------------------
| "Post your property"
|--------------------------------------------------------------------------
| Visitors who are not logged in are asked to create an owner account
| first; after signing up they land straight on the form.
*/

// Information page for property owners ("Are you a property owner?")
Route::inertia('/for-owners', 'public/owners')->name('owners');

Route::get('/post-property', function (Request $request) {
    if (! $request->user()) {
        // Remember where to go after registering / logging in
        redirect()->setIntendedUrl(route('owner.properties.create'));

        // ?login=1 → the owner already has an account
        return $request->boolean('login') ? to_route('login') : to_route('register');
    }

    return $request->user()->isAdmin()
        ? to_route('admin.properties.create')
        : to_route('owner.properties.create');
})->name('post-property');

/*
|--------------------------------------------------------------------------
| Logged-in users (the admin and property owners)
|--------------------------------------------------------------------------
| Login / register / password reset routes are registered by Laravel Fortify
| (see app/Providers/FortifyServiceProvider.php and config/fortify.php).
*/

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');

    // Property owners: their own listings (every change is reviewed by the admin)
    Route::middleware('owner')->name('owner.')->group(function () {
        Route::resource('my-properties', OwnerPropertyController::class)
            ->except('show')
            ->parameters(['my-properties' => 'property'])
            ->names('properties');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/admin.php';

// Any other address: show the "404 Page not found" page. Going through a
// route (instead of letting Laravel fail before any route) means the web
// middleware runs, so the page gets the language, menu and footer data.
Route::fallback(fn () => abort(404));
