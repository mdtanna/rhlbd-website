import { CalendarClock, HardHat, PartyPopper } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { completed, ongoing, upcoming } from '@/routes/projects';

export type ProjectStatus = 'upcoming' | 'ongoing' | 'completed';

/**
 * One project as the website shows it. The projects are stored in the
 * database and managed by the admin at /admin/projects; the server sends
 * them in this shape (App\Models\Project::toPublicArray), leaving out
 * empty fields so the pages simply hide those rows and sections.
 */
export type Project = {
    name: string;
    /**
     * Web address of the project page, e.g. "friends-park" → /projects/friends-park.
     * Made automatically from the name.
     */
    slug?: string;
    status: ProjectStatus;
    location: string;
    /** e.g. "Residential", "Commercial" */
    type: string;
    /** Web address of the cover photo */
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
    /** Plot number(s), e.g. "77, 78, 79" */
    plot?: string;
    /** A well-known place nearby, e.g. "Near Bashundhara Medical College" */
    nearby?: string;
    /** Which way the building faces, e.g. "North & East" */
    orientation?: string;
    /** e.g. "60" */
    apartments?: string;
    /** e.g. "4 Bed, 4 Bath" */
    rooms?: string;
    /** e.g. "3" */
    balconies?: string;
    /** e.g. "January 2027 (tentative)" */
    registration?: string;
    /** e.g. "June 2027 (tentative)" */
    constructionStart?: string;
    /** e.g. "December 2028" */
    handover?: string;
    /**
     * Share / payment figures, shown in their own "Share & payment details"
     * box. Each row is a label and a value, written exactly as the client
     * gave them (labels and values get Bangla entries in lang/bn.ts).
     */
    shareDetails?: { label: string; value: string }[];
    /**
     * "General features & amenities": what each part of the building gets
     * (doors, fittings, tiles, lift ...). Label + value, as given by the client.
     */
    amenities?: { label: string; value: string }[];
    /** "Construction materials" list, e.g. "1st class machine made bricks" */
    materials?: string[];
    /** Structural strength note shown under the materials list */
    strength?: string;
    /** "Utilities" list, e.g. "Water supply" */
    utilities?: string[];
    /**
     * Floor plan drawings for the "Floor plans" section. The first one is
     * shown full width (the typical floor), the rest side by side.
     */
    floorPlans?: { title: string; image: string }[];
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
