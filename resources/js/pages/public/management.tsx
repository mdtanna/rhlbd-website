import { Head, Link } from '@inertiajs/react';
import { ArrowRight, UserRound } from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';
import { ourStory } from '@/routes';
import { show as contact } from '@/routes/contact';

/**
 * The management team, in display order.
 *
 * To add a person: copy an entry, put their photo in public/images/team/
 * and set "photo" to its path. Without a photo an icon is shown.
 */
const TEAM: { name: string; role: string; photo?: string; bio: string }[] = [
    {
        // New Chairman (2026-12-09). No photo yet: the old chairman.jpg
        // shows the previous Chairman, so the card shows a placeholder icon.
        name: 'MD. Sharif Hossain',
        role: 'Chairman',
        bio: 'Sets the long-term direction of Radient Housing Limited.',
    },
    {
        name: 'Md. Ashaduzzaman',
        role: 'Vice Chairman',
        photo: '/images/team/vice-chairman.jpg',
        bio: 'Supports the Chairman in guiding the company and its growth.',
    },
    {
        name: 'MD Polash',
        role: 'Managing Director',
        photo: '/images/team/managing-director.webp',
        bio: 'Leads the company day to day and oversees every project.',
    },
    {
        name: 'Md Mezbah Uddin Bhuiyan',
        role: 'Deputy Managing Director',
        photo: '/images/team/deputy-managing-director.jpg',
        bio: 'Works with the Managing Director to run operations and projects.',
    },
    // Directors added 2026-12-09. A Director without a photo shows a
    // placeholder icon; the bio is a general line until the client gives one.
    {
        name: 'Muhammad Munif Ammar',
        role: 'Director',
        photo: '/images/team/director-munif-ammar.jpg',
        bio: 'Serves on the board and helps guide the company and its projects.',
    },
    {
        name: 'Sanjida Tasmeem',
        role: 'Director',
        photo: '/images/team/director-sanjida-tasmeem.jpg',
        bio: 'Serves on the board and helps guide the company and its projects.',
    },
    {
        name: 'Dina Akter',
        role: 'Director',
        photo: '/images/team/director-dina-akter.jpg',
        bio: 'Serves on the board and helps guide the company and its projects.',
    },
];

/**
 * "Management" page ( /about/management ), in the About drop-down menu.
 */
export default function Management() {
    const { t } = useT();

    return (
        <>
            <Head title={t('Management')} />

            <section className="container-page py-16 lg:py-24">
                <SectionHeading
                    eyebrow={t('Management')}
                    title={t('Board of Directors')}
                    description={t(
                        'An experienced leadership team that brings together property, engineering and customer service.',
                    )}
                    align="center"
                />

                {/* flex-wrap + justify-center keeps a shorter last row centred */}
                <div className="flex flex-wrap justify-center gap-6">
                    {TEAM.map((member) => (
                        <div
                            // Several people share the role "Director",
                            // so the name is the unique key.
                            key={member.name}
                            className="group w-full overflow-hidden rounded-2xl border bg-card text-center transition hover:-translate-y-1 hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
                        >
                            <div className="flex aspect-[4/5] items-center justify-center bg-gradient-to-b from-sky-100 to-secondary dark:from-[#0b1530] dark:to-card">
                                {member.photo ? (
                                    <img
                                        src={member.photo}
                                        alt={t(member.name)}
                                        loading="lazy"
                                        className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <UserRound className="size-20 text-sky-700/40 dark:text-sky-200/40" />
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-semibold">
                                    {t(member.name)}
                                </h3>
                                <p className="mt-1 text-sm font-semibold text-gold">
                                    {t(member.role)}
                                </p>
                                <p className="mt-3 text-sm text-muted-foreground">
                                    {t(member.bio)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-14 flex flex-wrap justify-center gap-3">
                    <Button asChild size="lg" className="rounded-full">
                        <Link href={ourStory()}>
                            {t('Read our story')}{' '}
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="rounded-full"
                    >
                        <Link href={contact()}>{t('Contact us')}</Link>
                    </Button>
                </div>
            </section>
        </>
    );
}
