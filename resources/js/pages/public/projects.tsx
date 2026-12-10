import { Head, Link } from '@inertiajs/react';
import { ProjectCard } from '@/components/site/project-card';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { PROJECT_STATUSES } from '@/lib/projects';
import type { Project, ProjectStatus } from '@/lib/projects';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { show as contact } from '@/routes/contact';
import { index as allProjects } from '@/routes/projects';

type Props = {
    /** Which tab is open; null = all projects */
    status: ProjectStatus | null;
    /** The projects for this tab, in display order (from the database) */
    projects: Project[];
};

/**
 * "Projects" page ( /projects, /projects/upcoming, /projects/ongoing, /projects/completed ).
 * The projects come from the database (admin → Projects); the server
 * already filters them by the open tab.
 */
export default function Projects({ status, projects }: Props) {
    const current = status ? PROJECT_STATUSES[status] : null;
    const { t } = useT();
    // e.g. "Upcoming projects" / "আসন্ন প্রকল্প"
    const heading = current
        ? t('{status} projects', { status: t(current.label) })
        : null;

    const tabs = [
        { label: 'All Projects', href: allProjects.url(), active: !status },
        ...(Object.keys(PROJECT_STATUSES) as ProjectStatus[]).map((key) => ({
            label: PROJECT_STATUSES[key].label,
            href: PROJECT_STATUSES[key].href,
            active: status === key,
        })),
    ];

    return (
        <>
            <Head title={heading ?? t('Projects')} />

            <section className="container-page py-16 lg:py-24">
                <SectionHeading
                    eyebrow={t('Our projects')}
                    title={heading ?? t('Our Projects')}
                    description={t(
                        'Residential and commercial developments by Radient Housing Limited across Dhaka.',
                    )}
                    align="center"
                />

                {/* Status tabs */}
                <nav className="mb-10 flex flex-wrap justify-center gap-2">
                    {tabs.map((tab) => (
                        <Link
                            key={tab.label}
                            href={tab.href}
                            prefetch
                            preserveScroll
                            className={cn(
                                'rounded-full border px-5 py-2 text-sm font-medium transition-colors',
                                tab.active
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'bg-card hover:border-gold/60 hover:text-foreground',
                            )}
                        >
                            {t(tab.label)}
                        </Link>
                    ))}
                </nav>

                {projects.length > 0 ? (
                    // flex-wrap + justify-center keeps a shorter last row centred
                    <div className="flex flex-wrap justify-center gap-6">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.slug}
                                project={project}
                                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed p-12 text-center text-muted-foreground">
                        {t('No projects to show here yet.')}
                    </div>
                )}

                <div className="mt-14 text-center">
                    <p className="text-muted-foreground">
                        {t('Interested in one of our projects?')}
                    </p>
                    <Button asChild size="lg" className="mt-4 rounded-full">
                        <Link href={contact()}>{t('Contact us')}</Link>
                    </Button>
                </div>
            </section>
        </>
    );
}
