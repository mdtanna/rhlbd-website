<?php

namespace App\Http\Controllers;

use App\Models\TeamMember;
use Inertia\Inertia;
use Inertia\Response;

/**
 * The Management page (/about/management). The Chairman and the top 3
 * positions are written in the React page; the Directors and employees
 * added in the admin (/admin/team) come from the database.
 */
class ManagementController extends Controller
{
    public function __invoke(): Response
    {
        $members = TeamMember::ordered()->get();

        return Inertia::render('public/management', [
            'directors' => $members->where('group', 'director')->values()->map->toPublicArray(),
            'employees' => $members->where('group', 'employee')->values()->map->toPublicArray(),
        ]);
    }
}
