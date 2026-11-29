import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Building,
    Layers,
    LandPlot,
    MapPin,
    MessageCircle,
    Phone,
    Ruler,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { whatsappLink } from '@/lib/format';
import { useT } from '@/lib/i18n';
import { findProject, PROJECT_STATUSES } from '@/lib/projects';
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

    // Key facts shown as large tiles; only the ones this project has
    const facts = [
        { icon: MapPin, label: 'Location', value: project.location },
        { icon: LandPlot, label: 'Land area', value: project.landArea },
        { icon: Layers, label: 'Floors', value: project.floors },
        {
            icon: Ruler,
            label: 'Apartment size',
            value: project.apartmentSize,
        },
        { icon: Building, label: 'Project type', value: project.type },
    ].filter((fact) => fact.value);

    const message = t('Hello, I am interested in the {project} project.', {
        project: t(project.name),
    });

    return (
        <>
            <Head title={t(project.name)} />

            <section className="container-page py-10 lg:py-16">
                <Link
                    href={allProjects()}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft className="size-4" /> {t('All projects')}
                </Link>

                <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                    {/* Photo */}
                    <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                        <img
                            src={project.image}
                            alt={t(project.name)}
                            className="aspect-[4/3] w-full object-cover"
                        />
                        <span
                            className={cn(
                                'absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold shadow',
                                meta.badge,
                            )}
                        >
                            <StatusIcon className="size-4" />
                            {t('{status} project', {
                                status: t(meta.label),
                            })}
                        </span>
                    </div>

                    {/* Details */}
                    <div>
                        <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                            {t('Radient Housing project')}
                        </p>
                        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
                            {t(project.name)}
                        </h1>
                        <p className="mt-3 inline-flex items-center gap-1.5 text-muted-foreground">
                            <MapPin className="size-4 text-gold" />
                            {t(project.location)}
                        </p>

                        <dl className="mt-8 grid grid-cols-2 gap-3">
                            {facts.map(({ icon: Icon, label, value }) => (
                                <div
                                    key={label}
                                    className={cn(
                                        'rounded-2xl border bg-card p-4',
                                        // Long location text gets the full width
                                        label === 'Location' && 'col-span-2',
                                    )}
                                >
                                    <dt className="flex items-center gap-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                                        <Icon className="size-4 text-gold" />
                                        {t(label)}
                                    </dt>
                                    <dd className="mt-1.5 text-lg font-semibold">
                                        {t(value ?? '')}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        {/* Contact buttons */}
                        <div className="mt-8 rounded-2xl bg-secondary/60 p-5 dark:bg-card/60">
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

                {/* Longer description, when one has been written */}
                {(project.description?.length || project.summary) && (
                    <div className="mt-14 max-w-3xl">
                        <h2 className="text-2xl font-bold">
                            {t('About the project')}
                        </h2>
                        {project.summary && (
                            <p className="mt-4 leading-relaxed text-muted-foreground">
                                {t(project.summary)}
                            </p>
                        )}
                        {project.description?.map((paragraph, i) => (
                            <p
                                key={i}
                                className="mt-4 leading-relaxed text-muted-foreground"
                            >
                                {t(paragraph)}
                            </p>
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
