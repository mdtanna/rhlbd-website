import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    BedDouble,
    Building,
    Building2,
    BrickWall,
    CalendarCheck,
    CircleCheck,
    Compass,
    Plug,
    FileText,
    Hammer,
    Hash,
    Landmark,
    Layers,
    LandPlot,
    MapPin,
    Maximize2,
    MessageCircle,
    Phone,
    Ruler,
    Sun,
    Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { whatsappLink } from '@/lib/format';
import { useT } from '@/lib/i18n';
import { findProject, PROJECT_STATUSES, youtubeEmbedUrl } from '@/lib/projects';
import { cn } from '@/lib/utils';
import { show as contact } from '@/routes/contact';
import { index as allProjects } from '@/routes/projects';

type Props = {
    /** From the URL, e.g. "friends-park" for /projects/friends-park */
    slug: string;
};

/**
 * One project's own page ( /projects/{slug} ).
 * The project details come from resources/js/lib/projects.ts.
 *
 * Sections, top to bottom: banner (type, status, name, address), main photo
 * with the Project Details list and contact buttons, About, Gallery,
 * Location map and Project Video. A section only appears when the project
 * has information for it, so nothing empty or made up is shown.
 */
export default function ProjectShow({ slug }: Props) {
    const { site } = usePage().props;
    const project = findProject(slug);
    const { t } = useT();

    // Unknown slug (e.g. a mistyped link): show a friendly message instead of a broken page
    if (!project) {
        return (
            <>
                <Head title={t('Project not found')} />
                <section className="container-page py-24 text-center">
                    <h1 className="text-3xl font-bold">
                        {t('Project not found')}
                    </h1>
                    <p className="mt-3 text-muted-foreground">
                        {t('This project does not exist or has been removed.')}
                    </p>
                    <Button asChild className="mt-6 rounded-full">
                        <Link href={allProjects()}>
                            {t('See all projects')}
                        </Link>
                    </Button>
                </section>
            </>
        );
    }

    const meta = PROJECT_STATUSES[project.status];
    const StatusIcon = meta.icon;

    // Rows of the "Project details" list; only the ones this project has
    const details = [
        { icon: Hash, label: 'Plot no.', value: project.plot },
        { icon: Landmark, label: 'Nearby', value: project.nearby },
        { icon: LandPlot, label: 'Land area', value: project.landArea },
        { icon: Compass, label: 'Orientation', value: project.orientation },
        { icon: Layers, label: 'Floors', value: project.floors },
        {
            icon: Building2,
            label: 'Number of apartments',
            value: project.apartments,
        },
        {
            icon: Ruler,
            label: 'Apartment size',
            value: project.apartmentSize,
        },
        { icon: BedDouble, label: 'Room details', value: project.rooms },
        { icon: Sun, label: 'Balconies', value: project.balconies },
        {
            icon: FileText,
            label: 'Registration',
            value: project.registration,
        },
        {
            icon: Hammer,
            label: 'Construction start',
            value: project.constructionStart,
        },
        { icon: CalendarCheck, label: 'Handover', value: project.handover },
        { icon: Building, label: 'Project type', value: project.type },
    ].filter((detail) => detail.value);

    const message = t('Hello, I am interested in the {project} project.', {
        project: t(project.name),
    });

    const videoEmbed = project.videoUrl
        ? youtubeEmbedUrl(project.videoUrl)
        : null;

    return (
        <>
            <Head title={t(project.name)} />

            {/* ───────────── Banner: type, status, name and address ───────────── */}
            <section className="relative overflow-hidden bg-[#0b1530] text-white">
                {/* The project photo, blurred and dimmed, as a backdrop */}
                <img
                    src={project.image}
                    alt=""
                    className="absolute inset-0 size-full scale-110 object-cover opacity-30 blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0b1530] via-[#0b1530]/85 to-[#0b1530]/40" />

                <div className="relative container-page py-12 lg:py-16">
                    <Link
                        href={allProjects()}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white"
                    >
                        <ArrowLeft className="size-4" /> {t('All projects')}
                    </Link>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider uppercase ring-1 ring-white/20">
                            {t(project.type)}
                        </span>
                        <span
                            className={cn(
                                'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
                                meta.badge,
                            )}
                        >
                            <StatusIcon className="size-3.5" />
                            {t(meta.label)}
                        </span>
                    </div>

                    <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                        {t(project.name)}
                    </h1>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-white/80">
                        <MapPin className="size-4 text-gold" />
                        {t(project.location)}
                    </p>
                </div>
            </section>

            <div className="container-page space-y-16 py-12 lg:space-y-20 lg:py-16">
                {/* ───────────── Main photo + Project details ───────────── */}
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                    {/*
                      Main photo, shown whole (its own shape, nothing cropped).
                      On large screens it stays in view while the details scroll.
                    */}
                    <div className="overflow-hidden rounded-3xl shadow-2xl lg:sticky lg:top-28">
                        <img
                            src={project.image}
                            alt={t(project.name)}
                            className="block h-auto w-full"
                        />
                    </div>

                    <div>
                        <div className="rounded-3xl border bg-card p-6">
                            <h2 className="text-2xl font-bold">
                                {t('Project details')}
                            </h2>
                            <dl className="mt-4 divide-y">
                                {details.map(({ icon: Icon, label, value }) => (
                                    <div
                                        key={label}
                                        className="flex items-center justify-between gap-4 py-3"
                                    >
                                        {/* Labels stay on one line; long values wrap instead */}
                                        <dt className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-muted-foreground">
                                            <Icon className="size-4 text-gold" />
                                            {t(label)}
                                        </dt>
                                        <dd className="text-right font-semibold">
                                            {t(value ?? '')}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        {/* Share & payment figures, when the project has them */}
                        {project.shareDetails &&
                            project.shareDetails.length > 0 && (
                                <div className="mt-6 rounded-3xl border border-gold/40 bg-gold/5 p-6">
                                    <h2 className="flex items-center gap-2 text-2xl font-bold">
                                        <Wallet className="size-5 text-gold" />
                                        {t('Share & payment details')}
                                    </h2>
                                    <dl className="mt-4 divide-y divide-gold/20">
                                        {project.shareDetails.map(
                                            ({ label, value }) => (
                                                <div
                                                    key={label}
                                                    className="flex items-center justify-between gap-4 py-3"
                                                >
                                                    <dt className="text-muted-foreground">
                                                        {t(label)}
                                                    </dt>
                                                    <dd className="text-right font-semibold">
                                                        {t(value)}
                                                    </dd>
                                                </div>
                                            ),
                                        )}
                                    </dl>
                                </div>
                            )}

                        {/* Contact buttons */}
                        <div className="mt-6 rounded-3xl bg-secondary/60 p-6 dark:bg-card/60">
                            <p className="font-semibold">
                                {t('Interested in {project}?', {
                                    project: t(project.name),
                                })}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {t(
                                    'Talk to our team about prices, floor plans and booking.',
                                )}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                <Button asChild className="rounded-full">
                                    <a href={`tel:${site.phone}`}>
                                        <Phone className="size-4" />{' '}
                                        {t('Call us')}
                                    </a>
                                </Button>
                                <Button
                                    asChild
                                    className="rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b]"
                                >
                                    <a
                                        href={whatsappLink(
                                            site.whatsapp,
                                            message,
                                        )}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <MessageCircle className="size-4" />{' '}
                                        {t('WhatsApp')}
                                    </a>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    className="rounded-full"
                                >
                                    <Link href={contact()}>
                                        {t('Send a message')}
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ───────────── About (when a description has been written) ───────────── */}
                {(project.description?.length || project.summary) && (
                    <PageSection title={t('About the project')}>
                        <div className="max-w-3xl">
                            {project.summary && (
                                <p className="leading-relaxed text-muted-foreground">
                                    {t(project.summary)}
                                </p>
                            )}
                            {project.description?.map((paragraph, i) => (
                                <p
                                    key={i}
                                    className="mt-4 leading-relaxed text-muted-foreground first:mt-0"
                                >
                                    {t(paragraph)}
                                </p>
                            ))}
                        </div>
                    </PageSection>
                )}

                {/* ───────────── General features & amenities ───────────── */}
                {project.amenities && project.amenities.length > 0 && (
                    <PageSection
                        title={t('General features & amenities')}
                        note={t('(Optional)')}
                    >
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {project.amenities.map(({ label, value }) => (
                                <div
                                    key={label}
                                    className="flex gap-3 rounded-2xl border bg-card p-4"
                                >
                                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-gold" />
                                    <div>
                                        <p className="font-semibold">
                                            {t(label)}
                                        </p>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {t(value)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </PageSection>
                )}

                {/* ───────────── Construction materials + Utilities ───────────── */}
                {(project.materials?.length || project.utilities?.length) && (
                    <div className="grid gap-6 lg:grid-cols-2">
                        {project.materials && project.materials.length > 0 && (
                            <ListCard
                                icon={BrickWall}
                                title={t('Construction materials')}
                                items={project.materials.map((item) => t(item))}
                                footer={
                                    project.strength &&
                                    t('Strength: {value}', {
                                        value: t(project.strength),
                                    })
                                }
                            />
                        )}
                        {project.utilities && project.utilities.length > 0 && (
                            <ListCard
                                icon={Plug}
                                title={t('Utilities')}
                                items={project.utilities.map((item) => t(item))}
                            />
                        )}
                    </div>
                )}

                {/* ───────────── Floor plans ───────────── */}
                {project.floorPlans && project.floorPlans.length > 0 && (
                    <PageSection
                        title={t('Floor plans')}
                        note={t('(Click a plan to see it full size)')}
                    >
                        <div className="grid gap-6 md:grid-cols-2">
                            {project.floorPlans.map((plan, i) => (
                                // The first plan (typical floor) gets the full width
                                <a
                                    key={plan.image}
                                    href={plan.image}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={cn(
                                        'group overflow-hidden rounded-3xl border bg-card transition hover:shadow-lg',
                                        i === 0 && 'md:col-span-2',
                                    )}
                                >
                                    <img
                                        src={plan.image}
                                        alt={t(plan.title)}
                                        loading="lazy"
                                        className="block h-auto w-full bg-white"
                                    />
                                    <p className="flex items-center justify-between gap-2 border-t px-5 py-3 font-semibold">
                                        {t(plan.title)}
                                        <Maximize2 className="size-4 text-muted-foreground transition group-hover:text-gold" />
                                    </p>
                                </a>
                            ))}
                        </div>
                    </PageSection>
                )}

                {/* ───────────── Gallery (when extra photos have been added) ───────────── */}
                {project.gallery && project.gallery.length > 0 && (
                    <PageSection title={t('Gallery')}>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {project.gallery.map((photo) => (
                                // Each photo opens full size in a new tab
                                <a
                                    key={photo}
                                    href={photo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group overflow-hidden rounded-2xl"
                                >
                                    <img
                                        src={photo}
                                        alt={t(project.name)}
                                        loading="lazy"
                                        className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </a>
                            ))}
                        </div>
                    </PageSection>
                )}

                {/* ───────────── Location map ───────────── */}
                {project.mapLocation && (
                    <PageSection title={t('Project location')}>
                        <iframe
                            title={t('Map of {project}', {
                                project: t(project.name),
                            })}
                            // Google's simple embed: no API key needed
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(project.mapLocation)}&z=15&output=embed`}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="h-[420px] w-full rounded-3xl border"
                        />
                    </PageSection>
                )}

                {/* ───────────── Project video (YouTube) ───────────── */}
                {videoEmbed && (
                    <PageSection title={t('Project video')}>
                        <iframe
                            title={t('Video of {project}', {
                                project: t(project.name),
                            })}
                            src={videoEmbed}
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="aspect-video w-full rounded-3xl border"
                        />
                    </PageSection>
                )}
            </div>
        </>
    );
}

/**
 * A titled block on the project page (About, Amenities, Gallery, Location,
 * Video). "note" is a small grey word after the title, e.g. "(Optional)".
 */
function PageSection({
    title,
    note,
    children,
}: {
    title: string;
    note?: string;
    children: ReactNode;
}) {
    return (
        <section>
            <h2 className="mb-6 text-2xl font-bold md:text-3xl">
                {title}
                {note && (
                    <span className="ml-2 text-base font-medium text-muted-foreground">
                        {note}
                    </span>
                )}
            </h2>
            {children}
        </section>
    );
}

/**
 * A card with an icon, a title and a ticked list
 * (used for Construction materials and Utilities).
 */
function ListCard({
    icon: Icon,
    title,
    items,
    footer,
}: {
    icon: LucideIcon;
    title: string;
    items: string[];
    /** Optional extra line under the list, e.g. "Strength: …" */
    footer?: string | false;
}) {
    return (
        <section className="rounded-3xl border bg-card p-6">
            <h2 className="flex items-center gap-2 text-2xl font-bold">
                <Icon className="size-5 text-gold" />
                {title}
            </h2>
            <ul className="mt-4 space-y-2.5">
                {items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-gold" />
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
            {footer && (
                <p className="mt-4 border-t pt-4 text-sm text-muted-foreground">
                    {footer}
                </p>
            )}
        </section>
    );
}
