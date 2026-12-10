<?php

namespace App\Http\Controllers;

use App\Enums\ProjectStatus;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The public Projects pages. The projects themselves are managed by the
 * admin at /admin/projects.
 */
class ProjectController extends Controller
{
    /**
     * /projects and /projects/{upcoming|ongoing|completed}: one page with
     * status tabs. $status comes from the route (null = all projects).
     */
    public function index(?string $status = null): Response
    {
        $projects = Project::query()
            ->when($status, fn ($q) => $q->where('status', ProjectStatus::from($status)))
            ->ordered()
            ->get();

        return Inertia::render('public/projects', [
            'status' => $status,
            'projects' => $projects->map->toPublicArray(),
        ]);
    }

    /**
     * /projects/{slug}: one project's own page. Unknown slugs get the 404 page.
     */
    public function show(Project $project): Response
    {
        return Inertia::render('public/project-show', [
            'project' => $project->toPublicArray(),
        ]);
    }
}
