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
        location: 'Block-N (Ext), Road 69, Bashundhara R/A, Dhaka',
        type: 'Residential',
        image: '/images/projects/friends-park.webp',
        plot: '77, 78, 79, 108, 109, 110',
        nearby: 'Near Bashundhara Medical College & Stadium',
        landArea: '30 Katha',
        floors: 'B+G+13 (15 storied)',
        apartments: '78',
        apartmentSize: '2500 sft (approx.)',
        rooms: '4 Bedrooms, 1 Dining room, 1 Living room, 1 Kitchen, 4 Verandas, 4 Toilets',
        registration: '10 January 2027 (tentative)',
        constructionStart: 'June 2027 (tentative)',
        handover: 'December 2031 (tentative)',
        shareDetails: [
            { label: 'Total shares', value: '78' },
            { label: 'Price per share', value: 'Tk 50,00,000 (50 Lac)' },
            {
                label: 'Booking money per share',
                value: 'Tk 5,00,000 (5 Lac)',
            },
            {
                label: 'Final amount before registration',
                value: 'Tk 45,00,000 (45 Lac)',
            },
            {
                label: 'Construction cost per share',
                value: 'Tk 55–60 Lac (approx.)',
            },
            { label: 'Land area per share', value: '276.92 sft' },
            { label: 'Car parking per share', value: '1' },
        ],
        amenities: [
            {
                label: 'Main door',
                value: 'Wooden, imported best quality standard wood',
            },
            {
                label: 'Other doors',
                value: "Flush door / shareholder's choice",
            },
            {
                label: 'Bathroom doors',
                value: "Plastic door / shareholder's choice",
            },
            {
                label: 'Windows',
                value: 'Clear glass aluminium with mosquito net',
            },
            {
                label: 'Grill',
                value: "Square & flat MS bar combination / shareholder's choice",
            },
            {
                label: 'Bathroom fittings',
                value: "All Bangladeshi made, best quality / shareholder's choice",
            },
            {
                label: 'Kitchen fittings',
                value: "All Bangladeshi made, best quality / shareholder's choice",
            },
            {
                label: 'Floor tiles',
                value: 'Bangladeshi best quality / RAK or equivalent',
            },
            {
                label: 'Stairs',
                value: 'Best quality Bangladeshi tiles with MS railing',
            },
            { label: 'Elevator & lobby', value: 'Floor tiles, wall granite' },
            {
                label: 'Painting & polishing',
                value: 'Outside fair face; inside plastic paint or equivalent',
            },
            { label: 'Elevator', value: 'Mitsubishi or equivalent' },
            {
                label: 'Generator',
                value: 'Best quality, Germany made, required capacity (Perkins or equivalent)',
            },
            {
                label: 'Substation',
                value: 'Standard quality, as per design requirements',
            },
            { label: 'Water pump', value: 'Best quality Bangladeshi pump' },
            { label: 'Ground floor', value: 'Heavy duty parking tiles' },
            {
                label: 'Roof top',
                value: 'Modern facilities with a roof top garden',
            },
            { label: 'Other facilities', value: 'As per standards' },
        ],
        materials: [
            'Imported stone chips',
            '1st class machine made bricks',
            'Sylhet & white sand',
            '500W rebar',
            'Best quality cement (Scan / Holcim / Crown)',
        ],
        strength: 'As per design requirements',
        utilities: [
            'Electricity supply',
            'Gas supply if possible / cylinder provision',
            'Water supply',
        ],
        floorPlans: [
            {
                title: '1st – 13th floor plan',
                image: '/images/projects/friends-park/floor-plan-typical.jpg',
            },
            {
                title: 'Ground floor plan',
                image: '/images/projects/friends-park/floor-plan-ground.jpg',
            },
            {
                title: 'Basement floor plan',
                image: '/images/projects/friends-park/floor-plan-basement.jpg',
            },
        ],
        // The project's address; replace it with exact coordinates when known
        mapLocation: 'Road 69, Block N, Bashundhara R/A, Dhaka',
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
