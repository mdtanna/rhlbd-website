<?php

namespace Tests\Feature;

use App\Enums\ListingType;
use App\Enums\PropertyStatus;
use App\Models\Inquiry;
use App\Models\Property;
use App\Models\Subscriber;
use App\Models\User;
use Database\Seeders\LookupSeeder;
use Database\Seeders\ProjectSeeder;
use Database\Seeders\PropertySeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

/**
 * Tests for the public website: home, listings, filters, detail page and forms.
 */
class PublicSiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Load the demo areas, categories, listings and projects
        $this->seed([LookupSeeder::class, PropertySeeder::class, ProjectSeeder::class]);
    }

    public function test_home_page_shows_for_sale_properties(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/home')
                ->missing('featured')
                ->missing('latest')
                ->has('forSale.data')
                ->where('forSale.data', fn ($items) => collect($items)->every(
                    fn ($item) => $item['listing_type'] === 'sale'
                ))
                ->has('categories')
                // "Our Projects": the first three projects in display order
                ->has('projects', 3)
                ->where('projects.0.slug', 'friends-park')
                ->where('stats.properties', Property::published()->where('listing_type', ListingType::Sale)->count()));
    }

    public function test_about_drop_down_pages_load(): void
    {
        $this->get('/about/our-story')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('public/our-story'));

        $this->get('/about/management')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('public/management'));
    }

    public function test_projects_pages_load_with_the_right_status(): void
    {
        $this->get('/projects')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/projects')
                ->where('status', null)
                ->has('projects', 3));

        // Each tab only gets the projects with that status
        foreach (['upcoming', 'ongoing', 'completed'] as $status) {
            $this->get("/projects/{$status}")
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('public/projects')
                    ->where('status', $status)
                    ->has('projects', 1)
                    ->where('projects.0.status', $status));
        }
    }

    public function test_project_page_shows_the_project_from_the_database(): void
    {
        $this->get('/projects/friends-park')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/project-show')
                ->where('project.name', "Friend's Park")
                ->where('project.floors', 'B+G+13 (15 storied)')
                ->has('project.shareDetails', 7)
                ->has('project.floorPlans', 3)
                // Empty fields are left out, so the page hides them
                ->missing('project.videoUrl'));

        // The status tabs still win over the {project} route
        $this->get('/projects/upcoming')
            ->assertInertia(fn (Assert $page) => $page->component('public/projects'));

        // Unknown projects get the 404 page
        $this->get('/projects/no-such-project')
            ->assertNotFound()
            ->assertInertia(fn (Assert $page) => $page->component('public/not-found'));
    }

    public function test_service_page_receives_its_slug(): void
    {
        $this->get('/services/architectural-engineering')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/service-show')
                ->where('slug', 'architectural-engineering'));

        $this->get('/services/construction-consulting')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/service-show')
                ->where('slug', 'construction-consulting'));

        $this->get('/services/home-interior-design')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/service-show')
                ->where('slug', 'home-interior-design'));

        $this->get('/services/construction-material-supply')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/service-show')
                ->where('slug', 'construction-material-supply'));
    }

    public function test_language_switch_remembers_bangla(): void
    {
        // English by default
        $this->get('/')->assertInertia(fn (Assert $page) => $page->where('locale', 'en'));

        // Choosing Bangla stores the cookie and goes back to the previous page
        $this->from('/contact')
            ->get('/language/bn')
            ->assertRedirect('/contact')
            ->assertCookie('locale', 'bn', encrypted: false);

        // With the cookie, pages are served in Bangla
        $this->withUnencryptedCookie('locale', 'bn')
            ->get('/')
            ->assertSee('lang="bn"', false)
            ->assertInertia(fn (Assert $page) => $page->where('locale', 'bn'));

        // Unknown languages are not accepted
        $this->get('/language/fr')->assertNotFound();
    }

    public function test_unknown_pages_show_the_404_page(): void
    {
        // An address that matches no route at all
        $this->get('/this-page-does-not-exist')
            ->assertNotFound()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/not-found')
                // The fallback route runs the web middleware, so the footer data is there
                ->has('site')
                ->has('locale'));

        // A route that exists, but the record does not
        $this->get('/properties/no-such-property')
            ->assertNotFound()
            ->assertInertia(fn (Assert $page) => $page->component('public/not-found'));

        // JSON requests still get a plain JSON error
        $this->getJson('/this-page-does-not-exist')
            ->assertNotFound()
            ->assertJsonStructure(['message']);
    }

    public function test_business_product_pages_load(): void
    {
        $slugs = [
            'joint-venture-land-development',
            'land-buy-sell',
            'land-share-sell',
            'secondary-flat-buy-sell',
        ];

        foreach ($slugs as $slug) {
            $this->get("/business/{$slug}")
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('public/service-show')
                    ->where('slug', $slug)
                    ->where('group', 'business'));
        }
    }

    public function test_listings_only_show_properties_for_sale(): void
    {
        // Even when asking for rentals, only sale listings come back
        $this->get('/properties?type=rent')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('heading', 'Properties for sale')
                ->where('filters.type', 'sale')
                ->where('properties.data', fn ($items) => count($items) > 0 && collect($items)->every(
                    fn ($item) => $item['listing_type'] === 'sale'
                )));
    }

    public function test_listing_can_be_filtered_by_type_and_bedrooms(): void
    {
        $this->get('/properties?type=sale&bedrooms=4')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/properties/index')
                ->where('properties.data', fn ($items) => collect($items)->every(
                    fn ($item) => $item['listing_type'] === 'sale' && $item['bedrooms'] >= 4
                )));
    }

    public function test_invalid_filters_are_ignored_instead_of_erroring(): void
    {
        $this->get('/properties?type=banana&bedrooms=-5&sort=nope')->assertOk();
    }

    public function test_area_page_only_shows_that_area(): void
    {
        $this->get('/areas/gulshan')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('lockedFilters', ['area', 'type'])
                ->where('properties.data', fn ($items) => collect($items)->every(
                    fn ($item) => $item['area']['slug'] === 'gulshan' && $item['listing_type'] === 'sale'
                )));
    }

    public function test_property_page_shows_details_and_counts_a_view(): void
    {
        $property = Property::published()->first();
        $views = $property->views;

        $this->get("/properties/{$property->slug}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/properties/show')
                ->where('property.data.id', $property->id)
                ->has('property.data.images'));

        $this->assertSame($views + 1, $property->fresh()->views);
    }

    public function test_draft_properties_are_hidden_from_visitors(): void
    {
        $property = Property::first();
        $property->update(['status' => PropertyStatus::Draft]);

        $this->get("/properties/{$property->slug}")->assertNotFound();
    }

    public function test_visitor_can_send_an_inquiry(): void
    {
        $property = Property::first();

        $this->post('/inquiries', [
            'property_id' => $property->id,
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'phone' => '01700000000',
            'message' => 'Is it still available?',
        ])->assertRedirect();

        $this->assertDatabaseHas(Inquiry::class, ['property_id' => $property->id, 'name' => 'Jane Doe']);
    }

    public function test_bots_filling_the_honeypot_are_rejected(): void
    {
        $this->post('/inquiries', [
            'property_id' => Property::first()->id,
            'name' => 'Bot',
            'email' => 'bot@example.com',
            'phone' => '000',
            'message' => 'spam',
            'website' => 'http://spam.example',
        ])->assertSessionHasErrors('website');

        $this->assertDatabaseCount(Inquiry::class, 0);
    }

    public function test_newsletter_subscription_does_not_create_duplicates(): void
    {
        $this->post('/subscribe', ['email' => 'A@Example.com']);
        $this->post('/subscribe', ['email' => 'a@example.com']);

        $this->assertSame(1, Subscriber::count());
    }

    public function test_saved_page_shows_only_published_properties_in_saved_order(): void
    {
        [$first, $second, $hidden] = Property::take(3)->get();
        $hidden->update(['status' => PropertyStatus::Pending]);

        $this->get("/saved?ids={$second->id},{$hidden->id},{$first->id}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('public/saved')
                ->has('properties.data', 2)
                ->where('properties.data.0.id', $second->id)
                ->where('properties.data.1.id', $first->id));
    }

    public function test_pending_properties_are_hidden_from_visitors_but_visible_to_their_owner(): void
    {
        $owner = User::factory()->create();
        $property = Property::first();
        $property->user_id = $owner->id;
        $property->status = PropertyStatus::Pending;
        $property->save();

        $this->get("/properties/{$property->slug}")->assertNotFound();
        $this->actingAs(User::factory()->create())->get("/properties/{$property->slug}")->assertNotFound();
        $this->actingAs($owner)->get("/properties/{$property->slug}")->assertOk();
    }
}
