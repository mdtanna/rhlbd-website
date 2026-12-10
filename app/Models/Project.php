<?php

namespace App\Models;

use App\Enums\ProjectStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * One of Radient Housing's own projects (e.g. Friend's Park).
 * Shown on /projects, /projects/{slug} and in the home page "Our Projects"
 * section; managed by the admin at /admin/projects.
 *
 * Photos are stored as paths, the same way as property photos:
 *  - uploaded photos: "projects/abc.jpg" on the "public" disk (can be deleted)
 *  - built-in photos: "/images/projects/friends-park.webp" in /public
 *
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property ProjectStatus $status
 * @property string $type
 * @property string $location
 * @property string $image
 * @property string|null $summary
 * @property string|null $description
 * @property array<int, array{label: string, value: string}>|null $share_details
 * @property array<int, array{label: string, value: string}>|null $amenities
 * @property array<int, string>|null $materials
 * @property array<int, string>|null $utilities
 * @property array<int, array{title: string, image: string}>|null $floor_plans
 * @property array<int, string>|null $gallery
 * @property string|null $map_location
 * @property string|null $video_url
 * @property int $sort_order
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
#[Fillable([
    'name', 'status', 'type', 'location', 'summary', 'description',
    'land_area', 'floors', 'apartment_size', 'plot', 'nearby', 'orientation',
    'apartments', 'rooms', 'balconies', 'registration', 'construction_start',
    'handover', 'share_details', 'amenities', 'materials', 'strength',
    'utilities', 'map_location', 'video_url', 'sort_order',
])]
class Project extends Model
{
    /**
     * The simple text fields of the "Key facts" box, in form order.
     * Shared by the admin form, validation and the public page data.
     */
    public const FACT_FIELDS = [
        'land_area', 'floors', 'apartment_size', 'plot', 'nearby', 'orientation',
        'apartments', 'rooms', 'balconies', 'registration', 'construction_start', 'handover',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => ProjectStatus::class,
            'share_details' => 'array',
            'amenities' => 'array',
            'materials' => 'array',
            'utilities' => 'array',
            'floor_plans' => 'array',
            'gallery' => 'array',
            'sort_order' => 'integer',
        ];
    }

    /**
     * Use the slug in URLs: /projects/friends-park, /admin/projects/friends-park/edit
     */
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /**
     * Generate a unique slug from the name when none is given.
     */
    protected static function booted(): void
    {
        static::creating(function (Project $project) {
            $project->slug ??= static::uniqueSlug($project->name);
        });
    }

    /**
     * Build a URL-friendly slug that does not clash with an existing one.
     * "Friend's Park" -> "friends-park", "friends-park-2", ...
     */
    public static function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name) ?: 'project';
        $slug = $base;
        $counter = 2;

        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->whereKeyNot($ignoreId))->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    /**
     * Display order: by sort_order, then oldest first.
     *
     * @param  Builder<Project>  $query
     * @return Builder<Project>
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /**
     * Public URL of a stored photo path (see the class comment).
     */
    public static function photoUrl(string $path): string
    {
        if (Str::startsWith($path, ['http://', 'https://', '/'])) {
            return $path;
        }

        return Storage::disk('public')->url($path);
    }

    /**
     * Whether a photo path is an upload (and therefore can be deleted from disk).
     */
    public static function isUploadedPhoto(string $path): bool
    {
        return ! Str::startsWith($path, ['http://', 'https://', '/']);
    }

    /**
     * Every photo path this project uses: cover, gallery and floor plans.
     *
     * @return array<int, string>
     */
    public function photoPaths(): array
    {
        return [
            $this->image,
            ...($this->gallery ?? []),
            ...array_column($this->floor_plans ?? [], 'image'),
        ];
    }

    /**
     * Delete uploaded photo files that are no longer used.
     *
     * @param  array<int, string>  $paths
     */
    public static function deletePhotos(array $paths): void
    {
        foreach ($paths as $path) {
            if ($path && static::isUploadedPhoto($path)) {
                Storage::disk('public')->delete($path);
            }
        }
    }

    /**
     * The project in the shape the website's React pages expect
     * (the Project type in resources/js/lib/projects.ts).
     * Empty fields are left out, so the page simply hides those rows.
     *
     * @return array<string, mixed>
     */
    public function toPublicArray(): array
    {
        $data = [
            'name' => $this->name,
            'slug' => $this->slug,
            'status' => $this->status->value,
            'location' => $this->location,
            'type' => $this->type,
            'image' => static::photoUrl($this->image),
            'summary' => $this->summary,
            // Paragraphs are separated by an empty line in the admin form
            'description' => $this->paragraphs(),
            'landArea' => $this->land_area,
            'floors' => $this->floors,
            'apartmentSize' => $this->apartment_size,
            'plot' => $this->plot,
            'nearby' => $this->nearby,
            'orientation' => $this->orientation,
            'apartments' => $this->apartments,
            'rooms' => $this->rooms,
            'balconies' => $this->balconies,
            'registration' => $this->registration,
            'constructionStart' => $this->construction_start,
            'handover' => $this->handover,
            'shareDetails' => $this->share_details,
            'amenities' => $this->amenities,
            'materials' => $this->materials,
            'strength' => $this->strength,
            'utilities' => $this->utilities,
            'floorPlans' => array_map(
                fn (array $plan) => ['title' => $plan['title'], 'image' => static::photoUrl($plan['image'])],
                $this->floor_plans ?? [],
            ),
            'gallery' => array_map(fn (string $path) => static::photoUrl($path), $this->gallery ?? []),
            'mapLocation' => $this->map_location,
            'videoUrl' => $this->video_url,
        ];

        return array_filter($data, fn ($value) => $value !== null && $value !== '' && $value !== []);
    }

    /**
     * The description split into paragraphs.
     *
     * @return array<int, string>
     */
    private function paragraphs(): array
    {
        $parts = preg_split('/\R\s*\R/', trim((string) $this->description)) ?: [];

        return array_values(array_filter(array_map('trim', $parts)));
    }
}
