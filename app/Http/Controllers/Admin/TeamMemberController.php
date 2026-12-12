<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\TeamMemberRequest;
use App\Models\TeamMember;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Admin panel: add, edit and delete the Directors and employees shown on
 * the Management page (/about/management). The Chairman and the top 3
 * positions are not here: they stay written in management.tsx.
 */
class TeamMemberController extends Controller
{
    /**
     * GET /admin/team: Directors and employees, each in display order.
     */
    public function index(): Response
    {
        $row = fn (TeamMember $member) => [
            'id' => $member->id,
            'name' => $member->name,
            'role' => $member->role,
            'photo_url' => $member->photoUrl(),
            'phone' => $member->phone,
            'email' => $member->email,
            'sort_order' => $member->sort_order,
        ];

        $members = TeamMember::ordered()->get();

        return Inertia::render('admin/team/index', [
            'directors' => $members->where('group', 'director')->values()->map($row),
            'employees' => $members->where('group', 'employee')->values()->map($row),
        ]);
    }

    /**
     * GET /admin/team/create  (?group=director or ?group=employee preselects the group)
     */
    public function create(Request $request): Response
    {
        $group = array_key_exists((string) $request->query('group'), TeamMember::GROUPS)
            ? (string) $request->query('group')
            : 'employee';

        return Inertia::render('admin/team/form', [
            'groups' => $this->groupOptions(),
            'group' => $group,
            // New people go to the end of their group by default
            'nextSortOrder' => (int) TeamMember::where('group', $group)->max('sort_order') + 1,
        ]);
    }

    /**
     * POST /admin/team
     */
    public function store(TeamMemberRequest $request): RedirectResponse
    {
        $member = new TeamMember($this->attributes($request));

        if ($request->hasFile('photo')) {
            $member->photo = $this->storePublicUpload($request->file('photo'), 'team');
        }

        $member->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => "{$member->name} added."]);

        return to_route('admin.team.index');
    }

    /**
     * GET /admin/team/{member}/edit
     */
    public function edit(TeamMember $member): Response
    {
        return Inertia::render('admin/team/form', [
            'groups' => $this->groupOptions(),
            'member' => [
                ...$member->only([
                    'id', 'group', 'name', 'role', 'bio', 'sort_order',
                    ...TeamMember::CONTACT_FIELDS,
                ]),
                'photo_url' => $member->photoUrl(),
            ],
        ]);
    }

    /**
     * PUT /admin/team/{member}
     */
    public function update(TeamMemberRequest $request, TeamMember $member): RedirectResponse
    {
        $oldPhoto = $member->photo;
        $member->fill($this->attributes($request));

        if ($request->hasFile('photo')) {
            $member->photo = $this->storePublicUpload($request->file('photo'), 'team');
        } elseif ($request->boolean('remove_photo')) {
            $member->photo = null;
        }

        $member->save();

        // The old photo file is no longer used
        if ($oldPhoto !== $member->photo) {
            TeamMember::deletePhoto($oldPhoto);
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => "{$member->name} updated."]);

        return to_route('admin.team.index');
    }

    /**
     * DELETE /admin/team/{member}: removes the person and their uploaded photo.
     */
    public function destroy(TeamMember $member): RedirectResponse
    {
        $member->delete();
        TeamMember::deletePhoto($member->photo);

        Inertia::flash('toast', ['type' => 'success', 'message' => "{$member->name} deleted."]);

        return to_route('admin.team.index');
    }

    /**
     * The form fields that map straight onto columns. Empty text becomes
     * null (so the website hides it); a missing display order becomes 0.
     *
     * @return array<string, mixed>
     */
    private function attributes(TeamMemberRequest $request): array
    {
        $data = $request->safe()->except(['photo', 'remove_photo']);

        foreach ($data as $key => $value) {
            if (is_string($value)) {
                $data[$key] = trim($value) === '' ? null : trim($value);
            }
        }
        $data['sort_order'] = (int) ($data['sort_order'] ?? 0);

        return $data;
    }

    /**
     * @return array<int, array{value: string, label: string}>
     */
    private function groupOptions(): array
    {
        return array_map(
            fn (string $value, string $label) => ['value' => $value, 'label' => $label],
            array_keys(TeamMember::GROUPS),
            TeamMember::GROUPS,
        );
    }
}
