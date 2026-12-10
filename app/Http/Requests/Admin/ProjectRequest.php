<?php

namespace App\Http\Requests\Admin;

use App\Enums\ProjectStatus;
use App\Models\Project;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Validation for the admin "Add / Edit project" form (/admin/projects).
 * Only admins reach this (the "admin" middleware guards the route).
 */
class ProjectRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $photo = ['image', 'mimes:jpg,jpeg,png,webp', 'max:5120']; // 5 MB
        $isCreate = $this->route('project') === null;

        $factRules = array_fill_keys(Project::FACT_FIELDS, ['nullable', 'string', 'max:255']);

        return [
            // Basic information
            'name' => ['required', 'string', 'max:150'],
            'status' => ['required', Rule::enum(ProjectStatus::class)],
            'type' => ['required', 'string', 'max:60'],
            'location' => ['required', 'string', 'max:255'],
            'summary' => ['nullable', 'string', 'max:500'],
            'description' => ['nullable', 'string', 'max:10000'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:9999'],

            // Key facts (plain text, written as the client gives them)
            ...$factRules,

            // Label + value rows
            'share_details' => ['nullable', 'array', 'max:30'],
            'share_details.*.label' => ['required', 'string', 'max:100'],
            'share_details.*.value' => ['required', 'string', 'max:255'],
            'amenities' => ['nullable', 'array', 'max:50'],
            'amenities.*.label' => ['required', 'string', 'max:100'],
            'amenities.*.value' => ['required', 'string', 'max:255'],

            // Simple lists (one item per line in the form)
            'materials' => ['nullable', 'array', 'max:30'],
            'materials.*' => ['nullable', 'string', 'max:255'],
            'strength' => ['nullable', 'string', 'max:255'],
            'utilities' => ['nullable', 'array', 'max:30'],
            'utilities.*' => ['nullable', 'string', 'max:255'],

            // Location and video
            'map_location' => ['nullable', 'string', 'max:255'],
            'video_url' => ['nullable', 'url', 'max:255'],

            // Photos. The cover is required for a new project.
            'cover' => [$isCreate ? 'required' : 'nullable', ...$photo],
            'gallery' => ['nullable', 'array'],          // existing photos to keep
            'gallery.*' => ['string'],
            'new_gallery' => ['nullable', 'array', 'max:30'],
            'new_gallery.*' => $photo,
            'floor_plans' => ['nullable', 'array', 'max:20'],
            'floor_plans.*.title' => ['required', 'string', 'max:100'],
            'floor_plans.*.image' => ['nullable', 'string'], // existing drawing to keep
            'floor_plans.*.file' => ['nullable', ...$photo],  // or a new upload
        ];
    }

    /**
     * Friendlier names in error messages.
     *
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'cover' => 'cover photo',
            'new_gallery.*' => 'gallery photo',
            'floor_plans.*.title' => 'floor plan title',
            'floor_plans.*.file' => 'floor plan drawing',
            'share_details.*.label' => 'share detail label',
            'share_details.*.value' => 'share detail value',
            'amenities.*.label' => 'amenity',
            'amenities.*.value' => 'amenity details',
            'video_url' => 'video link',
            'sort_order' => 'display order',
        ];
    }
}
