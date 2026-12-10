<?php

namespace Tests\Feature;

use App\Models\Area;
use App\Models\Category;
use App\Models\Project;
use App\Models\Property;
use App\Models\User;
use Database\Seeders\LookupSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

/**
 * Tests for the admin panel: access control, property and project management.
 */
class AdminPanelTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(LookupSeeder::class);
    }

    public function test_regular_users_cannot_open_the_admin_panel(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/admin')
            ->assertForbidden();
    }

    public function test_admins_are_redirected_from_dashboard_to_admin_panel(): void
    {
        $this->actingAs(User::factory()->admin()->create())
            ->get('/dashboard')
            ->assertRedirect('/admin');
    }

    public function test_every_admin_page_loads(): void
    {
        $this->actingAs(User::factory()->admin()->create());

        foreach (['/admin', '/admin/properties', '/admin/properties/create', '/admin/areas',
            '/admin/projects', '/admin/projects/create', '/admin/categories', '/admin/features', '/admin/inquiries', '/admin/messages', '/admin/subscribers'] as $url) {
            $this->get($url)->assertOk();
        }
    }

    public function test_admin_can_create_a_property_with_photos(): void
    {
        Storage::fake('public');
        $admin = User::factory()->admin()->create();

        $this->actingAs($admin)->post('/admin/properties', [
            'title' => 'Test Apartment',
            'category_id' => Category::first()->id,
            'area_id' => Area::first()->id,
            'listing_type' => 'rent',
            'status' => 'published',
            'is_featured' => true,
            'price' => 120000,
            'price_period' => 'month',
            'bedrooms' => 3,
            'bathrooms' => 2,
            'parking' => 1,
            'size_sqft' => 1800,
            'address' => 'Road 1, Gulshan',
            'description' => 'A lovely flat.',
            'nearby' => [['name' => 'School', 'distance' => '500 m']],
            'images' => [UploadedFile::fake()->image('room.jpg')],
        ])->assertRedirect('/admin/properties/test-apartment/edit');

        $property = Property::where('slug', 'test-apartment')->firstOrFail();
        $this->assertSame($admin->id, $property->user_id);
        $this->assertCount(1, $property->images);
        Storage::disk('public')->assertExists($property->images->first()->path);
    }

    public function test_negative_numbers_are_rejected(): void
    {
        $this->actingAs(User::factory()->admin()->create())
            ->post('/admin/properties', ['bedrooms' => -3, 'price' => -1])
            ->assertSessionHasErrors(['bedrooms', 'price']);
    }

    public function test_area_with_properties_cannot_be_deleted(): void
    {
        $area = Area::first();
        Property::create([
            'title' => 'Linked',
            'category_id' => Category::first()->id,
            'area_id' => $area->id,
            'listing_type' => 'rent',
            'price' => 1,
            'size_sqft' => 1,
            'address' => 'x',
            'description' => 'x',
        ]);

        $this->actingAs(User::factory()->admin()->create())->delete("/admin/areas/{$area->slug}");

        $this->assertModelExists($area);
    }

    public function test_admin_can_add_a_project_with_photos(): void
    {
        Storage::fake('public');

        $this->actingAs(User::factory()->admin()->create())
            ->get('/admin/projects/create')
            ->assertOk();

        $this->post('/admin/projects', [
            'name' => 'Green Valley',
            'status' => 'ongoing',
            'type' => 'Residential',
            'location' => 'Uttara, Dhaka',
            'floors' => 'G+9',
            'description' => "First paragraph.\n\nSecond paragraph.",
            'share_details' => [['label' => 'Price per share', 'value' => 'Tk 40 Lac']],
            'materials' => ['Imported stone chips', ' '],
            'cover' => UploadedFile::fake()->image('cover.jpg'),
            'new_gallery' => [UploadedFile::fake()->image('g1.jpg')],
            'floor_plans' => [['title' => 'Ground floor plan', 'file' => UploadedFile::fake()->image('plan.jpg')]],
        ])->assertRedirect('/admin/projects/green-valley/edit');

        $project = Project::where('slug', 'green-valley')->firstOrFail();
        $this->assertSame('ongoing', $project->status->value);
        $this->assertSame(['Imported stone chips'], $project->materials); // empty lines dropped
        $this->assertCount(1, $project->gallery);
        Storage::disk('public')->assertExists([$project->image, $project->gallery[0], $project->floor_plans[0]['image']]);

        // It shows on the website straight away, description split into paragraphs
        $this->get('/projects/green-valley')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('project.description', ['First paragraph.', 'Second paragraph.']));
    }

    public function test_a_new_project_needs_a_name_location_and_cover_photo(): void
    {
        $this->actingAs(User::factory()->admin()->create())
            ->post('/admin/projects', ['status' => 'not-a-status'])
            ->assertSessionHasErrors(['name', 'location', 'cover', 'status']);
    }

    public function test_admin_can_edit_a_project_and_removed_photos_are_deleted(): void
    {
        Storage::fake('public');
        $old = UploadedFile::fake()->image('old.jpg')->store('projects', 'public');
        $project = new Project(['name' => 'Lake View', 'status' => 'upcoming', 'type' => 'Residential', 'location' => 'Dhaka']);
        $project->forceFill(['image' => '/images/projects/friends-park.webp', 'gallery' => [$old]])->save();

        $this->actingAs(User::factory()->admin()->create())
            ->post("/admin/projects/{$project->slug}", [
                '_method' => 'put',
                'name' => 'Lake View Towers',
                'status' => 'completed',
                'type' => 'Residential',
                'location' => 'Gulshan, Dhaka',
                'gallery' => [], // the old photo was removed in the form
            ])
            ->assertRedirect('/admin/projects/lake-view-towers/edit');

        $project->refresh();
        $this->assertSame('lake-view-towers', $project->slug); // URL follows the new name
        $this->assertSame([], $project->gallery);
        Storage::disk('public')->assertMissing($old);
        // Built-in photos in /public are never deleted
        $this->assertSame('/images/projects/friends-park.webp', $project->image);
    }

    public function test_admin_can_delete_a_project(): void
    {
        Storage::fake('public');
        $cover = UploadedFile::fake()->image('cover.jpg')->store('projects', 'public');
        $project = new Project(['name' => 'Old Project', 'status' => 'completed', 'type' => 'Residential', 'location' => 'Dhaka']);
        $project->forceFill(['image' => $cover])->save();

        $this->actingAs(User::factory()->admin()->create())
            ->delete("/admin/projects/{$project->slug}")
            ->assertRedirect('/admin/projects');

        $this->assertModelMissing($project);
        Storage::disk('public')->assertMissing($cover);
    }

    public function test_regular_users_cannot_manage_projects(): void
    {
        $this->actingAs(User::factory()->create())
            ->get('/admin/projects')
            ->assertForbidden();
    }
}
