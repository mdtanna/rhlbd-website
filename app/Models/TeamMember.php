<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;

/**
 * A Director or an employee shown on the Management page
 * (/about/management); managed by the admin at /admin/team.
 *
 * Photos are stored like project photos: an upload is "team/abc.jpg" on
 * the "public" disk (deleted when replaced), a built-in photo is a
 * "/images/team/..." path in /public (never deleted).
 *
 * @property int $id
 * @property string $group
 * @property string $name
 * @property string $role
 * @property string|null $photo
 * @property string|null $bio
 * @property string|null $phone
 * @property string|null $whatsapp
 * @property string|null $email
 * @property string|null $facebook_url
 * @property string|null $linkedin_url
 * @property string|null $instagram_url
 * @property int $sort_order
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
#[Fillable([
    'group', 'name', 'role', 'bio', 'phone', 'whatsapp', 'email',
    'facebook_url', 'linkedin_url', 'instagram_url', 'sort_order',
])]
class TeamMember extends Model
{
    /** The two groups, with the label the admin sees. */
    public const GROUPS = [
        'director' => 'Director (board)',
        'employee' => 'Employee (Our Team)',
    ];

    /** Contact fields, in form order. Shared by validation and the pages. */
    public const CONTACT_FIELDS = [
        'phone', 'whatsapp', 'email', 'facebook_url', 'linkedin_url', 'instagram_url',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return ['sort_order' => 'integer'];
    }

    /**
     * Display order: by sort_order, then oldest first.
     *
     * @param  Builder<TeamMember>  $query
     * @return Builder<TeamMember>
     */
    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('id');
    }

    /**
     * Public URL of the photo, or null when there is none.
     * (Same path rules as project photos, so it reuses Project::photoUrl.)
     */
    public function photoUrl(): ?string
    {
        return $this->photo ? Project::photoUrl($this->photo) : null;
    }

    /**
     * Delete the photo file, if it is an upload (built-in photos stay).
     */
    public static function deletePhoto(?string $path): void
    {
        Project::deletePhotos(array_filter([$path]));
    }

    /**
     * The person in the shape the Management page expects
     * (the TeamMember type in resources/js/pages/public/management.tsx).
     * Empty contact fields are left out, so their icons stay hidden.
     *
     * @return array<string, mixed>
     */
    public function toPublicArray(): array
    {
        $data = [
            'id' => $this->id,
            'name' => $this->name,
            'role' => $this->role,
            'photo' => $this->photoUrl(),
            'bio' => $this->bio,
            'phone' => $this->phone,
            'whatsapp' => $this->whatsapp,
            'email' => $this->email,
            'facebook' => $this->facebook_url,
            'linkedin' => $this->linkedin_url,
            'instagram' => $this->instagram_url,
        ];

        return array_filter($data, fn ($value) => $value !== null && $value !== '');
    }
}
