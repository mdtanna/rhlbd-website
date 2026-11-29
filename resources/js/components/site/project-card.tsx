import { Link } from '@inertiajs/react';
import { ArrowRight, Building, MapPin } from 'lucide-react';
import { PROJECT_STATUSES } from '@/lib/projects';
import { useT } from '@/lib/i18n';
import type { Project } from '@/lib/projects';
import { cn } from '@/lib/utils';
import { show as projectPage } from '@/routes/projects';

/**
 * One project as a card: photo with a status badge, name, location, type
 * and key facts. Used on the Projects page and on the home page.
 * When the project has a slug, the whole card links to its own page.
 * Pass the width classes (e.g. "sm:w-[calc(50%-0.75rem)]") via className.
 */
export function ProjectCard({
    project,
    className,
}: {
    project: Project;
    className?: string;
}) {
    const meta = PROJECT_STATUSES[project.status];
    const Icon = meta.icon;
    const { t } = useT();

    return (
        <article
            className={cn(
                'group relative overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-1 hover:shadow-lg',
                project.slug && 'hover:border-gold/60',
                className,
            )}
        >
            <div className="relative aspect-[4/3] overflow-hidden">
                <img
                    src={project.image}
                    alt={t(project.name)}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                    className={cn(
                        'absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow',
                        meta.badge,
                    )}
                >
                    <Icon className="size-3.5" />
                    {t(meta.label)}
                </span>
            </div>
            <div className="p-6">
                <h3 className="text-lg font-semibold">
                    {project.slug ? (
                        // The ::after layer stretches this link over the whole card
                        <Link
                            href={projectPage(project.slug)}
                            prefetch
                            className="transition-colors group-hover:text-gold-foreground after:absolute after:inset-0 dark:group-hover:text-gold"
                        >
                            {t(project.name)}
                        </Link>
                    ) : (
                        t(project.name)
                    )}
                </h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                        <MapPin className="size-4 text-gold" />
                        {t(project.location)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Building className="size-4 text-gold" />
                        {t(project.type)}
                    </span>
                </div>
                {project.summary && (
                    <p className="mt-3 text-sm text-muted-foreground">
                        {t(project.summary)}
                    </p>
                )}
                <ProjectFacts project={project} />
                {project.slug && (
                    <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-gold">
                        {t('View details')}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </p>
                )}
            </div>
        </article>
    );
}

/** Land area / floors / apartment size, shown only for the facts a project has. */
function ProjectFacts({ project }: { project: Project }) {
    const facts = [
        { label: 'Land area', value: project.landArea },
        { label: 'Floors', value: project.floors },
        { label: 'Apartment size', value: project.apartmentSize },
    ].filter((fact) => fact.value);
    const { t } = useT();

    if (facts.length === 0) {
        return null;
    }

    return (
        <dl className="mt-4 grid grid-cols-3 gap-2 border-t pt-4 text-center">
            {facts.map((fact) => (
                <div
                    key={fact.label}
                    className="rounded-lg bg-secondary/60 px-2 py-2.5"
                >
                    <dt className="text-[11px] tracking-wide text-muted-foreground uppercase">
                        {t(fact.label)}
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold">
                        {t(fact.value ?? '')}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
