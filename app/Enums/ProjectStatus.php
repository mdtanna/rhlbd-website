<?php

namespace App\Enums;

/**
 * Where a Radient Housing project is in its life: decides which tab of the
 * Projects page (Upcoming / Ongoing / Completed) it appears under.
 */
enum ProjectStatus: string
{
    case Upcoming = 'upcoming';
    case Ongoing = 'ongoing';
    case Completed = 'completed';

    /**
     * Human-friendly label shown in the admin panel.
     */
    public function label(): string
    {
        return match ($this) {
            self::Upcoming => 'Upcoming',
            self::Ongoing => 'Ongoing',
            self::Completed => 'Completed',
        };
    }
}
