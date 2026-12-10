<?php

namespace Database\Seeders;

use App\Models\TeamMember;
use Illuminate\Database\Seeder;

/**
 * The three Directors that used to be written in management.tsx
 * (added 2026-12-09), so the admin can now edit or remove them.
 * Employees are added by the admin at /admin/team.
 *
 * Safe to run on an existing database: a Director whose name is
 * already there is skipped.
 *
 *   php artisan db:seed --class=TeamMemberSeeder
 */
class TeamMemberSeeder extends Seeder
{
    public function run(): void
    {
        $bio = 'Serves on the board and helps guide the company and its projects.';

        $directors = [
            ['name' => 'Muhammad Munif Ammar', 'photo' => '/images/team/director-munif-ammar.jpg'],
            ['name' => 'Sanjida Tasmeem', 'photo' => '/images/team/director-sanjida-tasmeem.jpg'],
            ['name' => 'Dina Akter', 'photo' => '/images/team/director-dina-akter.jpg'],
        ];

        foreach ($directors as $order => $director) {
            if (TeamMember::where('name', $director['name'])->exists()) {
                continue;
            }

            $member = new TeamMember([
                'group' => 'director',
                'name' => $director['name'],
                'role' => 'Director',
                'bio' => $bio,
                'sort_order' => $order + 1,
            ]);
            // photo is not mass-assignable (uploads are handled by the controller)
            $member->photo = $director['photo'];
            $member->save();
        }
    }
}
