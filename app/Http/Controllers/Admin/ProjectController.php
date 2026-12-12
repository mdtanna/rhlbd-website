<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ProjectStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProjectRequest;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Admin panel: add, edit and delete Radient Housing's own projects
 * (the "Our Projects" section and the /projects pages).
 */
class ProjectController extends Controller
{
    /**
     * GET /admin/projects: all projects in display order.
     */
    public function index(): Response
    {
        return Inertia::render('admin/projects/index', [
            'projects' => Project::ordered()->get()->map(fn (Project $project) => [
                'id' => $project->id,
                'slug' => $project->slug,
                'name' => $project->name,
                'status' => $project->status->value,
                'type' => $project->type,
                'location' => $project->location,
                'cover_url' => Project::photoUrl($project->image),
                'sort_order' => $project->sort_order,
            ]),
        ]);
    }

    /**
     * GET /admin/projects/create
     */
    public function create(): Response
    {
        return Inertia::render('admin/projects/form', [
            'statuses' => $this->statusOptions(),
            // New projects go to the end of the list by default
            'nextSortOrder' => (int) Project::max('sort_order') + 1,
        ]);
    }

    /**
     * POST /admin/projects
     */
    public function store(ProjectRequest $request): RedirectResponse
    {
        $project = new Project($this->attributes($request));
        $project->image = $this->storePublicUpload($request->file('cover'), 'projects');
        $project->gallery = $this->storeFiles($request->file('new_gallery', []));
        $project->floor_plans = $this->floorPlans($request, []);
        $project->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Project added.']);

        return to_route('admin.projects.edit', $project);
    }

    /**
     * GET /admin/projects/{project}/edit
     */
    public function edit(Project $project): Response
    {
        return Inertia::render('admin/projects/form', [
            'statuses' => $this->statusOptions(),
            'project' => [
                ...$project->only([
                    'id', 'slug', 'name', 'type', 'location', 'summary', 'description',
                    'strength', 'map_location', 'video_url', 'sort_order',
                    ...Project::FACT_FIELDS,
                ]),
                'status' => $project->status->value,
                'share_details' => $project->share_details ?? [],
                'amenities' => $project->amenities ?? [],
                'materials' => $project->materials ?? [],
                'utilities' => $project->utilities ?? [],
                'cover_url' => Project::photoUrl($project->image),
                // Photos are identified by their stored path; the form sends
                // back the paths it keeps
                'gallery' => array_map(fn (string $path) => [
                    'path' => $path,
                    'url' => Project::photoUrl($path),
                ], $project->gallery ?? []),
                'floor_plans' => array_map(fn (array $plan) => [
                    'title' => $plan['title'],
                    'image' => $plan['image'],
                    'url' => Project::photoUrl($plan['image']),
                ], $project->floor_plans ?? []),
            ],
        ]);
    }

    /**
     * PUT /admin/projects/{project}
     */
    public function update(ProjectRequest $request, Project $project): RedirectResponse
    {
        $oldPhotos = $project->photoPaths();

        $project->fill($this->attributes($request));

        // Keep the URL in sync when the name changes
        if ($project->isDirty('name')) {
            $project->slug = Project::uniqueSlug($project->name, $project->id);
        }

        if ($request->hasFile('cover')) {
            $project->image = $this->storePublicUpload($request->file('cover'), 'projects');
        }

        // Gallery: the photos the admin kept (only ones this project already
        // had, so nobody can point at other files) + new uploads
        $kept = array_values(array_intersect($request->input('gallery', []), $project->gallery ?? []));
        $project->gallery = [...$kept, ...$this->storeFiles($request->file('new_gallery', []))];

        $project->floor_plans = $this->floorPlans($request, $oldPhotos);
        $project->save();

        // Remove uploaded files that are no longer used anywhere
        Project::deletePhotos(array_diff($oldPhotos, $project->photoPaths()));

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Project updated.']);

        return to_route('admin.projects.edit', $project);
    }

    /**
     * DELETE /admin/projects/{project}: removes the project and its uploaded photos.
     */
    public function destroy(Project $project): RedirectResponse
    {
        $photos = $project->photoPaths();
        $project->delete();
        Project::deletePhotos($photos);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Project deleted.']);

        return to_route('admin.projects.index');
    }

    /**
     * The plain fields of the form that map straight onto columns.
     * Empty list rows are dropped; a missing display order becomes 0.
     *
     * @return array<string, mixed>
     */
    private function attributes(ProjectRequest $request): array
    {
        $data = $request->safe()->except(['cover', 'gallery', 'new_gallery', 'floor_plans']);

        foreach (['materials', 'utilities'] as $list) {
            $data[$list] = array_values(array_filter(array_map(fn ($item) => trim((string) $item), $data[$list] ?? [])));
        }
        foreach (['share_details', 'amenities'] as $rows) {
            $data[$rows] = array_values($data[$rows] ?? []);
        }
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

        return $data;
    }

    /**
     * Floor plans in the order the admin put them: each row either uploads a
     * new drawing or keeps one the project already had.
     *
     * @param  array<int, string>  $existingPhotos  paths the project already uses
     * @return array<int, array{title: string, image: string}>
     */
    private function floorPlans(ProjectRequest $request, array $existingPhotos): array
    {
        $plans = [];

        foreach ($request->input('floor_plans', []) as $index => $row) {
            $file = $request->file("floor_plans.{$index}.file");
            $image = $file instanceof UploadedFile
                ? $this->storePublicUpload($file, 'projects')
                : ($row['image'] ?? null);

            // Skip rows without a drawing, or pointing at a file this project doesn't own
            if (! $image || (! $file && ! in_array($image, $existingPhotos, true))) {
                continue;
            }

            $plans[] = ['title' => $row['title'], 'image' => $image];
        }

        return $plans;
    }

    /**
     * Save uploaded photos to storage/app/public/projects.
     *
     * @param  array<int, UploadedFile>  $files
     * @return array<int, string>
     */
    private function storeFiles(array $files): array
    {
        return array_map(fn (UploadedFile $file) => $this->storePublicUpload($file, 'projects'), $files);
    }

    /**
     * @return array<int, array{value: string, label: string}>
     */
    private function statusOptions(): array
    {
        return array_map(fn (ProjectStatus $status) => [
            'value' => $status->value,
            'label' => $status->label(),
        ], ProjectStatus::cases());
    }
}
