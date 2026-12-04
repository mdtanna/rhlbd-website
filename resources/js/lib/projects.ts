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

    /*
     * Extra details for the project's own page. Every one is optional:
     * a row or section only appears once it has a value.
     */
    /** Which way the building faces, e.g. "North & East" */
    orientation?: string;
    /** e.g. "60" */
    apartments?: string;
    /** e.g. "4 Bed, 4 Bath" */
    rooms?: string;
    /** e.g. "3" */
    balconies?: string;
    /** e.g. "December 2028" */
    handover?: string;
    /** More photos for the Gallery section (paths in public/images/) */
    gallery?: string[];
    /**
     * Shown as a Google Map. An address or "latitude,longitude",
     * e.g. "23.8156,90.4316". Coordinates give the most exact pin.
     */
    mapLocation?: string;
    /** A YouTube link for the Project Video section */
    videoUrl?: string;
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
        image: '/images/projects/friends-park.webp',
        landArea: '30 Katha',
        floors: 'B+G+15',
        apartmentSize: '2500 sft',
        // The project's address; replace it with exact coordinates when known
        mapLocation: 'Block N, Bashundhara R/A, Dhaka',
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

/**
 * Turns a normal YouTube link (watch?v=…, youtu.be/…, shorts/…) into the
 * address used to play it inside the page. Returns null for other links.
 */
export function youtubeEmbedUrl(url: string): string | null {
    const match = url.match(
        /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
    );

    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

/** Finds a project by its slug (used by the project page). */
export function findProject(slug: string): Project | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}
