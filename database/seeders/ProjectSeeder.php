<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Seeder;

/**
 * The projects that used to be written in resources/js/lib/projects.ts
 * before the admin could manage them (2026-12-10).
 *
 * Friend's Park holds the client's real details. The Ongoing and Completed
 * entries are placeholders: the admin can edit or delete them at /admin/projects.
 *
 * Safe to run more than once: projects are matched by their slug.
 * Locally: php artisan db:seed --class=ProjectSeeder
 */
class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        foreach ($this->projects() as $order => $data) {
            $project = Project::firstOrNew(['slug' => $data['slug']]);
            // image / floor_plans / gallery are not mass-assignable (the admin
            // form handles uploads itself), so they are set with forceFill
            $project->forceFill([...$data, 'sort_order' => $order + 1])->save();
        }
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function projects(): array
    {
        return [
            [
                'name' => "Friend's Park",
                'slug' => 'friends-park',
                'status' => 'upcoming',
                'type' => 'Residential',
                'location' => 'Block-N (Ext), Road 69, Bashundhara R/A, Dhaka',
                'image' => '/images/projects/friends-park.webp',
                'plot' => '77, 78, 79, 108, 109, 110',
                'nearby' => 'Near Bashundhara Medical College & Stadium',
                'land_area' => '30 Katha',
                'floors' => 'B+G+13 (15 storied)',
                'apartments' => '78',
                'apartment_size' => '2500 sft (approx.)',
                'rooms' => '4 Bedrooms, 1 Dining room, 1 Living room, 1 Kitchen, 4 Verandas, 4 Toilets',
                'registration' => '10 January 2027 (tentative)',
                'construction_start' => 'June 2027 (tentative)',
                'handover' => 'December 2031 (tentative)',
                'share_details' => [
                    ['label' => 'Total shares', 'value' => '78'],
                    ['label' => 'Price per share', 'value' => 'Tk 50,00,000 (50 Lac)'],
                    ['label' => 'Booking money per share', 'value' => 'Tk 5,00,000 (5 Lac)'],
                    ['label' => 'Final amount before registration', 'value' => 'Tk 45,00,000 (45 Lac)'],
                    ['label' => 'Construction cost per share', 'value' => 'Tk 55–60 Lac (approx.)'],
                    ['label' => 'Land area per share', 'value' => '276.92 sft'],
                    ['label' => 'Car parking per share', 'value' => '1'],
                ],
                'amenities' => [
                    ['label' => 'Main door', 'value' => 'Wooden, imported best quality standard wood'],
                    ['label' => 'Other doors', 'value' => "Flush door / shareholder's choice"],
                    ['label' => 'Bathroom doors', 'value' => "Plastic door / shareholder's choice"],
                    ['label' => 'Windows', 'value' => 'Clear glass aluminium with mosquito net'],
                    ['label' => 'Grill', 'value' => "Square & flat MS bar combination / shareholder's choice"],
                    ['label' => 'Bathroom fittings', 'value' => "All Bangladeshi made, best quality / shareholder's choice"],
                    ['label' => 'Kitchen fittings', 'value' => "All Bangladeshi made, best quality / shareholder's choice"],
                    ['label' => 'Floor tiles', 'value' => 'Bangladeshi best quality / RAK or equivalent'],
                    ['label' => 'Stairs', 'value' => 'Best quality Bangladeshi tiles with MS railing'],
                    ['label' => 'Elevator & lobby', 'value' => 'Floor tiles, wall granite'],
                    ['label' => 'Painting & polishing', 'value' => 'Outside fair face; inside plastic paint or equivalent'],
                    ['label' => 'Elevator', 'value' => 'Mitsubishi or equivalent'],
                    ['label' => 'Generator', 'value' => 'Best quality, Germany made, required capacity (Perkins or equivalent)'],
                    ['label' => 'Substation', 'value' => 'Standard quality, as per design requirements'],
                    ['label' => 'Water pump', 'value' => 'Best quality Bangladeshi pump'],
                    ['label' => 'Ground floor', 'value' => 'Heavy duty parking tiles'],
                    ['label' => 'Roof top', 'value' => 'Modern facilities with a roof top garden'],
                    ['label' => 'Other facilities', 'value' => 'As per standards'],
                ],
                'materials' => [
                    'Imported stone chips',
                    '1st class machine made bricks',
                    'Sylhet & white sand',
                    '500W rebar',
                    'Best quality cement (Scan / Holcim / Crown)',
                ],
                'strength' => 'As per design requirements',
                'utilities' => [
                    'Electricity supply',
                    'Gas supply if possible / cylinder provision',
                    'Water supply',
                ],
                'floor_plans' => [
                    ['title' => '1st – 13th floor plan', 'image' => '/images/projects/friends-park/floor-plan-typical.jpg'],
                    ['title' => 'Ground floor plan', 'image' => '/images/projects/friends-park/floor-plan-ground.jpg'],
                    ['title' => 'Basement floor plan', 'image' => '/images/projects/friends-park/floor-plan-basement.jpg'],
                ],
                // The project's address; replace it with exact coordinates when known
                'map_location' => 'Road 69, Block N, Bashundhara R/A, Dhaka',
            ],
            [
                'name' => 'Project name to be added',
                'slug' => 'ongoing-project-placeholder',
                'status' => 'ongoing',
                'type' => 'Residential',
                'location' => 'Dhaka',
                'image' => '/images/properties/building-1.jpg',
                'summary' => 'Add a short description of this ongoing project here.',
            ],
            [
                'name' => 'Project name to be added',
                'slug' => 'completed-project-placeholder',
                'status' => 'completed',
                'type' => 'Residential',
                'location' => 'Dhaka',
                'image' => '/images/properties/building-2.jpg',
                'summary' => 'Add a short description of this completed project here.',
            ],
        ];
    }
}
