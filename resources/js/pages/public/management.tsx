import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Minus, Plus, UserRound } from 'lucide-react';
import { useState } from 'react';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';
import { ourStory } from '@/routes';
import { show as contact } from '@/routes/contact';

/**
 * The Chairman gets a large profile at the top of the page (photo on one
 * side, name, role and his message on the other), like many company
 * "Board of Directors" pages. The message is the client's own text
 * (2026-12-09); each paragraph is a separate string so it can be translated.
 */
const CHAIRMAN = {
    name: 'MD. Sharif Hossain',
    role: 'Chairman',
    photo: '/images/team/chairman.webp',
    message: [
        'At Radient Housing Limited, our vision is to redefine the standards of real estate development in Bangladesh by delivering projects that combine modern design, quality construction, and lasting value. We believe that a home is more than just a structure—it is a place where dreams are built and futures are shaped.',
        'Our commitment to excellence, transparency, and customer satisfaction drives every aspect of our work. With a focus on innovation and sustainability, we aim to create developments that not only meet the needs of today but also stand strong for generations to come.',
        'We sincerely thank our valued clients and partners for their trust and continued support as we move forward with confidence and ambition.',
    ],
};

/**
 * The rest of the board, shown as cards under the Chairman, in display order.
 *
 * To add a person: copy an entry, put their photo in public/images/team/
 * and set "photo" to its path. Without a photo an icon is shown.
 */
const TEAM: { name: string; role: string; photo?: string; bio: string }[] = [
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
    // The Chairman's message starts folded (first paragraph, a few lines)
    // so the page isn't a wall of text; "Show more" opens all of it.
    const [messageOpen, setMessageOpen] = useState(false);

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

                {/* ───────── Chairman profile ───────── */}
                <div className="mb-16 grid items-center gap-10 lg:mb-20 lg:grid-cols-2 lg:gap-16">
                    <img
                        src={CHAIRMAN.photo}
                        alt={t(CHAIRMAN.name)}
                        className="aspect-[4/5] w-full max-w-md justify-self-center rounded-3xl object-cover object-top shadow-2xl lg:max-w-none"
                    />
                    <div>
                        <h2 className="text-2xl font-bold tracking-wide uppercase sm:text-3xl">
                            {t(CHAIRMAN.name)}
                        </h2>
                        <p className="mt-3 text-lg tracking-wide text-gold uppercase">
                            {t(CHAIRMAN.role)}
                        </p>
                        <div
                            id="chairman-message"
                            className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
                        >
                            {(messageOpen
                                ? CHAIRMAN.message
                                : CHAIRMAN.message.slice(0, 1)
                            ).map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className={
                                        messageOpen ? undefined : 'line-clamp-4'
                                    }
                                >
                                    {t(paragraph)}
                                </p>
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={() => setMessageOpen((open) => !open)}
                            aria-expanded={messageOpen}
                            aria-controls="chairman-message"
                            className="mt-6 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-semibold tracking-wide uppercase transition hover:text-gold"
                        >
                            {messageOpen ? t('Show less') : t('Show more')}
                            {messageOpen ? (
                                <Minus className="size-4" />
                            ) : (
                                <Plus className="size-4" />
                            )}
                        </button>
                    </div>
                </div>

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
