import { CalendarClock, HardHat, PartyPopper } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { completed, ongoing, upcoming } from '@/routes/projects';

export type ProjectStatus = 'upcoming' | 'ongoing' | 'completed';

export type Project = {
    name: string;
    /**
     * Web address of the project page, e.g. "friends-park" → /projects/friends-park.
     * Leave it out and the card is not clickable (useful for placeholders).
     * Use only lowercase letters, numbers and dashes.
     */
    slug?: string;
    status: ProjectStatus;
    location: string;
    /** e.g. "Residential", "Commercial" */
    type: string;
    /** Path of a photo in public/images/ */
    image: string;
    summary?: string;
    /** Longer text shown on the project page (each item is one paragraph) */
    description?: string[];
    /** Optional key facts, shown as a small table on the card */
    landArea?: string;
    floors?: string;
    apartmentSize?: string;
};

/**
 * All Radient Housing projects. Used on the /projects page and in the
 * "Our Projects" section of the home page.
 *
 * PLACEHOLDERS: the Ongoing and Completed entries are examples; replace them
 * with real projects. Put each project photo in public/images/projects/ and
 * set "image" to its path. "status" decides which tab it appears under.
 */
export const PROJECTS: Project[] = [
    {
        name: "Friend's Park",
        slug: 'friends-park',
        status: 'upcoming',
        location: 'Block-N (Ext), Bashundhara R/A, Dhaka',
        type: 'Residential',
        image: '/images/hero-building.webp',
        landArea: '30 Katha',
        floors: 'B+G+15',
        apartmentSize: '2500 sft',
    },
    {
        name: 'Project name to be added',
        status: 'ongoing',
        location: 'Dhaka',
        type: 'Residential',
        image: '/images/properties/building-1.jpg',
        summary: 'Add a short description of this ongoing project here.',
    },
    {
        name: 'Project name to be added',
        status: 'completed',
        location: 'Dhaka',
        type: 'Residential',
        image: '/images/properties/building-2.jpg',
        summary: 'Add a short description of this completed project here.',
    },
];

/** Label, page link, badge colour and icon for each status. */
export const PROJECT_STATUSES: Record<
    ProjectStatus,
    { label: string; href: string; badge: string; icon: LucideIcon }
> = {
    upcoming: {
        label: 'Upcoming',
        href: upcoming.url(),
        badge: 'bg-sky-500 text-white',
        icon: CalendarClock,
    },
    ongoing: {
        label: 'Ongoing',
        href: ongoing.url(),
        badge: 'bg-gold text-gold-foreground',
        icon: HardHat,
    },
    completed: {
        label: 'Completed',
        href: completed.url(),
        badge: 'bg-emerald-600 text-white',
        icon: PartyPopper,
    },
};

/** Finds a project by its slug (used by the project page). */
export function findProject(slug: string): Project | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}
