import { Head, Link, usePage } from '@inertiajs/react';
import { Fragment } from 'react';
import type { CSSProperties } from 'react';
import {
    ArrowRight,
    BadgeCheck,
    Building2,
    HardHat,
    Headset,
    Layers,
    MessageCircle,
    Phone,
    ShieldCheck,
    Wallet,
} from 'lucide-react';
import { HeroSearch } from '@/components/site/hero-search';
import { ProjectCard } from '@/components/site/project-card';
import { PropertyCard } from '@/components/site/property-card';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { BUSINESS_PRODUCTS } from '@/lib/business';
import { whatsappLink } from '@/lib/format';
import { useT } from '@/lib/i18n';
import type { Project } from '@/lib/projects';
import { SERVICES } from '@/lib/services';
import { cn } from '@/lib/utils';
import { owners } from '@/routes';
import { show as businessPage } from '@/routes/business';
import { show as areaPage } from '@/routes/areas';
import { show as contact } from '@/routes/contact';
import { index as projectsIndex } from '@/routes/projects';
import { index as properties } from '@/routes/properties';
import { show as servicePage } from '@/routes/services';
import type {
    Area,
    Category,
    PropertyCard as PropertyCardType,
    ResourceList,
} from '@/types';

type Props = {
    /** Newest properties for sale ("For Sale" section) */
    forSale: ResourceList<PropertyCardType>;
    /** "Our Projects" section: the first three projects (admin → Projects) */
    projects: Project[];
    categories: Category[];
    popularAreas: Area[];
    areas: { name: string; slug: string }[];
    stats: { properties: number; areas: number; categories: number };
};

/**
 * Photo shown on the right of the home page cover.
 * To use your own photo: put it in public/images/ and change this path.
 */
const HERO_IMAGE = '/images/hero-tower.webp';

/**
 * Official registrations shown in the "Registered Accountable" section
 * (logos in public/images/memberships/).
 */
const MEMBERSHIPS = [
    {
        status: 'Enlisted',
        name: 'RAJUK',
        fullName: 'Capital Development Authority',
        logo: '/images/memberships/rajuk.webp',
    },
    {
        status: 'Member',
        name: 'REHAB',
        fullName: 'Real Estate & Housing Association',
        logo: '/images/memberships/rehab.webp',
    },
];

/**
 * Reasons shown in the "Why choose us" section.
 * Written for a developer that builds and sells flats / shares
 * (drafted by Claude: confirm the wording with the client).
 */
const BENEFITS = [
    {
        icon: BadgeCheck,
        title: 'RAJUK enlisted & REHAB member',
        text: 'Officially registered, so every project follows approved plans and the rules.',
    },
    {
        icon: HardHat,
        title: 'Quality construction',
        text: 'Tested, branded materials and close engineering supervision at every stage.',
    },
    {
        icon: ShieldCheck,
        title: 'Clear land documents',
        text: 'Land titles and approvals are checked before a project starts, so your investment is safe.',
    },
    {
        icon: Wallet,
        title: 'Flexible share payments',
        text: 'Pay for your flat or share in easy instalments that fit your budget.',
    },
    {
        icon: Layers,
        title: 'Everything in one place',
        text: 'Architecture, construction, interior design and material supply from one team.',
    },
    {
        icon: Headset,
        title: 'Support after handover',
        text: 'We stay with you after you get your keys, by phone or WhatsApp.',
    },
];

/**
 * Public home page ( / ).
 * Data comes from app/Http/Controllers/HomeController.php
 */
export default function Home({
    forSale,
    projects,
    categories,
    popularAreas,
    areas,
    stats,
}: Props) {
    const { site } = usePage().props;
    const { t, num, locale } = useT();

    // First headline line, split into words so they can rise in one by one
    const headlineWords = t('Your dream home,').split(' ');

    return (
        <>
            <Head title={t('Flats, land shares & projects in Dhaka')} />

            {/* ───────────────────────── Hero ───────────────────────── */}
            {/*
              Misty cover: a pale sky with the building rising out of a sea of
              soft clouds. The photo fills the right side, its edges fade into
              the sky, and layers of fog cover its lower part.
            */}
            <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-gradient-to-b from-sky-100 via-slate-50 to-background dark:from-[#0b1530] dark:via-[#0b1530] dark:to-background">
                {/*
                  Cover photo. It is cropped to show the upper part of the
                  building; an oval mask fades every edge into the pale sky.
                  On small screens it sits faintly behind the text.
                */}
                <img
                    src={HERO_IMAGE}
                    alt=""
                    style={{
                        maskImage:
                            'radial-gradient(ellipse 62% 78% at 58% 38%, black 42%, transparent 80%)',
                        WebkitMaskImage:
                            'radial-gradient(ellipse 62% 78% at 58% 38%, black 42%, transparent 80%)',
                    }}
                    className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_20%] opacity-30 sm:opacity-40 lg:w-[62%] lg:opacity-100 dark:lg:opacity-70"
                    fetchPriority="high"
                />

                {/* Light haze so the photo's deep blue sky turns soft and misty */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/20 to-transparent dark:hidden" />

                {/* Sea of clouds: white fog rising from the bottom over the photo */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-background via-background/85 to-transparent" />

                {/* Soft blurred cloud puffs (white and light blue) inside the fog */}
                <div className="pointer-events-none absolute right-[8%] bottom-[22%] h-40 w-[45%] rounded-full bg-white/90 blur-3xl dark:bg-white/5" />
                <div className="pointer-events-none absolute right-[2%] -bottom-6 h-44 w-[48%] rounded-full bg-sky-300/45 blur-3xl dark:bg-sky-800/30" />
                <div className="pointer-events-none absolute -bottom-10 left-[6%] h-40 w-[42%] rounded-full bg-sky-200/50 blur-3xl dark:bg-sky-900/30" />

                {/* Slowly drifting cloud banks along the bottom */}
                <img
                    src="/images/cloud.svg"
                    alt=""
                    className="cloud pointer-events-none absolute -bottom-16 -left-[10%] w-[55%] animate-[cloud-drift_40s_ease-in-out_infinite_alternate] dark:opacity-15"
                />
                <img
                    src="/images/cloud.svg"
                    alt=""
                    className="cloud pointer-events-none absolute -bottom-24 left-[25%] w-[60%] animate-[cloud-drift_55s_ease-in-out_infinite_alternate-reverse] dark:opacity-15"
                />
                <img
                    src="/images/cloud.svg"
                    alt=""
                    className="cloud pointer-events-none absolute -right-[12%] -bottom-12 w-[50%] animate-[cloud-drift_45s_ease-in-out_infinite_alternate] [animation-delay:-20s] dark:opacity-15"
                />

                <div className="relative container-page pt-28 pb-16">
                    <div className="max-w-3xl animate-in duration-700 fade-in slide-in-from-bottom-6">
                        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-sky-100/80 px-4 py-1.5 text-sm font-medium text-sky-700 ring-1 ring-sky-300/70 backdrop-blur dark:bg-white/10 dark:text-sky-200 dark:ring-white/20">
                            <span className="size-2 rounded-full bg-gold" />
                            {t('RAJUK enlisted · REHAB member')}
                        </p>
                        <h1
                            className={cn(
                                'text-4xl font-extrabold tracking-tight text-[#0b1530] uppercase sm:text-5xl lg:text-6xl dark:text-white',
                                // Bangla letters are taller: give them more line height
                                locale === 'bn'
                                    ? 'leading-[1.35] lg:text-5xl'
                                    : 'leading-[1.1]',
                            )}
                        >
                            {/*
                              Animation (classes in resources/css/app.css):
                              the words of the first line rise in one by one,
                              then the blue line rises and its colour slowly
                              shimmers. The blue line moves as one piece: its
                              gradient is clipped to the text, which can vanish
                              if the words inside move on their own.
                            */}
                            {headlineWords.map((word, index) => (
                                <Fragment key={index}>
                                    <span
                                        className="headline-rise"
                                        style={
                                            { '--i': index } as CSSProperties
                                        }
                                    >
                                        {word}
                                    </span>{' '}
                                </Fragment>
                            ))}
                            <span
                                className="headline-shimmer block bg-gradient-to-r from-sky-700 via-cyan-400 to-sky-700 bg-clip-text text-transparent dark:from-sky-300 dark:via-cyan-100 dark:to-sky-300"
                                style={
                                    {
                                        '--i': headlineWords.length,
                                    } as CSSProperties
                                }
                            >
                                {t('built with trust.')}
                            </span>
                        </h1>
                        <p className="mt-6 max-w-xl text-lg text-foreground/75">
                            {t(
                                'Quality flats, land shares and joint venture projects in Bashundhara R/A and across Dhaka, built with care from land to keys.',
                            )}
                        </p>
                    </div>

                    <div className="mt-10 animate-in delay-150 duration-700 fill-mode-both fade-in slide-in-from-bottom-6">
                        <HeroSearch areas={areas} categories={categories} />
                    </div>

                    {/* Quick stats */}
                    <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6">
                        <Stat
                            value={`${num(stats.properties)}+`}
                            label={t('Properties')}
                        />
                        <Stat
                            value={num(stats.areas)}
                            label={t('Areas covered')}
                        />
                        <Stat
                            value={num(SERVICES.length)}
                            label={t('Services')}
                        />
                    </dl>
                </div>
            </section>

            {/* ───────────────────────── Our business products ───────────────────────── */}
            {/* Right under the cover; data in resources/js/lib/business.ts */}
            <section className="container-page pt-20">
                <SectionHeading
                    eyebrow={t('What we offer')}
                    title={t('Our Business Products')}
                    description={t(
                        'Land and flat solutions for owners, buyers and investors in and around Dhaka.',
                    )}
                    align="center"
                />
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {BUSINESS_PRODUCTS.map(
                        ({ icon: Icon, title, summary, slug }) => (
                            <Link
                                key={title}
                                href={businessPage(slug ?? '')}
                                prefetch
                                className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl"
                            >
                                {/* Gold line along the top that grows on hover */}
                                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                                <span className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-colors group-hover:bg-gold group-hover:text-gold-foreground dark:bg-white/10">
                                    <Icon className="size-7" />
                                </span>
                                <h3 className="mt-5 text-lg leading-snug font-bold">
                                    {t(title)}
                                </h3>
                                {summary && (
                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                                        {t(summary)}
                                    </p>
                                )}
                                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-gold">
                                    {t('Learn more')}
                                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                                </span>
                            </Link>
                        ),
                    )}
                </div>
            </section>

            {/* ───────────────────────── Our services ───────────────────────── */}
            <section className="container-page py-20">
                <SectionHeading
                    eyebrow={t('What we do')}
                    title={t('Our Services')}
                    description={t(
                        'Beyond rentals, our team supports you from design and construction to marketing.',
                    )}
                    align="center"
                />
                {/* flex-wrap + justify-center keeps the last, shorter row centred */}
                <div className="flex flex-wrap justify-center gap-4">
                    {SERVICES.map(({ icon: Icon, title, slug }) => (
                        <div
                            key={title}
                            className="group relative flex w-full flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lg sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
                        >
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-foreground transition-colors group-hover:bg-gold dark:text-gold dark:group-hover:text-gold-foreground">
                                <Icon className="size-6" />
                            </span>
                            <h3 className="leading-snug font-semibold">
                                {slug ? (
                                    // Services with their own page: the ::after layer
                                    // makes the whole card clickable
                                    <Link
                                        href={servicePage(slug)}
                                        prefetch
                                        className="after:absolute after:inset-0"
                                    >
                                        {t(title)}
                                    </Link>
                                ) : (
                                    t(title)
                                )}
                            </h3>
                            {slug && (
                                <span className="-mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary dark:text-gold">
                                    {t('Learn more')}
                                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* ───────────────────────── Our projects ───────────────────────── */}
            {/* The first 3 projects in display order (admin → Projects);
                hidden when there are none */}
            {projects.length > 0 && (
                <section className="container-page pb-20">
                    <SectionHeading
                        eyebrow={t('What we build')}
                        title={t('Our Projects')}
                        description={t(
                            'Residential and commercial developments by Radient Housing Limited across Dhaka.',
                        )}
                        action={<ViewAllLink href={projectsIndex.url()} />}
                    />
                    <div className="flex flex-wrap justify-center gap-6">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.slug}
                                project={project}
                                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* ───────────────────────── For sale ───────────────────────── */}
            {/* Newest sale listings (HomeController "forSale") */}
            {forSale.data.length > 0 && (
                <section className="container-page pb-20">
                    <SectionHeading
                        eyebrow={t('Buy a property')}
                        title={t('For Sale')}
                        description={t(
                            'Apartments, penthouses and properties for sale across Dhaka, checked by our team.',
                        )}
                        action={
                            <ViewAllLink
                                href={properties.url({
                                    query: { type: 'sale' },
                                })}
                            />
                        }
                    />
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {forSale.data.map((property) => (
                            <PropertyCard
                                key={property.id}
                                property={property}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* ───────────────────────── Why us ───────────────────────── */}
            <section className="container-page grid items-center gap-12 pb-24 lg:grid-cols-2">
                <div className="relative">
                    {/* Photo of the client's own office entrance. It is a tall
                        photo, so object-position keeps the sign in view when
                        the box is cropped wide on tablets. */}
                    <img
                        src="/images/about/office-entrance.webp"
                        alt={t('Radient Housing Limited office entrance')}
                        loading="lazy"
                        className="aspect-[4/5] w-full rounded-3xl object-cover object-[50%_25%] shadow-2xl sm:aspect-[4/3] lg:aspect-[4/5]"
                    />
                </div>
                <div>
                    <SectionHeading
                        eyebrow={t('Why choose us')}
                        title={t('Building homes you can trust')}
                        description={t(
                            'From land to keys, we handle every step with care, quality and honesty, so you can invest with confidence.',
                        )}
                        className="mb-8"
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                        {BENEFITS.map(({ icon: Icon, title, text }) => (
                            <div key={title} className="flex gap-4">
                                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-foreground dark:text-gold">
                                    <Icon className="size-5" />
                                </span>
                                <div>
                                    <h3 className="font-semibold">
                                        {t(title)}
                                    </h3>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {t(text)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───────────────────────── Popular areas ───────────────────────── */}
            {popularAreas.length > 0 && (
                <section className="container-page pb-24">
                    <SectionHeading
                        eyebrow={t('Locations')}
                        title={t('Explore popular areas')}
                        description={t(
                            "Find properties in Dhaka's most sought-after neighbourhoods.",
                        )}
                    />
                    <div className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {popularAreas.map((area, index) => (
                            <Link
                                key={area.id}
                                href={areaPage(area.slug)}
                                prefetch
                                // The first card is bigger (bento-style grid)
                                className={`group relative overflow-hidden rounded-3xl ${index === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}
                            >
                                {area.image && (
                                    <img
                                        src={area.image}
                                        alt={t(area.name)}
                                        loading="lazy"
                                        className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between text-white">
                                    <div>
                                        <h3 className="text-2xl font-bold">
                                            {t(area.name)}
                                        </h3>
                                        <p className="text-sm text-white/80">
                                            {t('{count} properties', {
                                                count:
                                                    area.properties_count ?? 0,
                                            })}
                                        </p>
                                    </div>
                                    <span className="flex size-10 items-center justify-center rounded-full bg-white/20 backdrop-blur transition group-hover:bg-gold group-hover:text-gold-foreground">
                                        <ArrowRight className="size-4" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* ───────────────────────── Call to action ───────────────────────── */}
            <section className="container-page pb-24">
                <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-primary-foreground sm:px-14 dark:bg-card">
                    <Building2 className="absolute -right-10 -bottom-10 size-72 text-white/5" />
                    <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
                        <div>
                            <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                                {t('Need help?')}
                            </p>
                            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                                {t('Talk to a property expert today')}
                            </h2>
                            <p className="mt-4 max-w-xl text-white/75">
                                {t(
                                    "Tell us what you need and we'll shortlist the best options for you, free of charge. Own a property?",
                                )}{' '}
                                <Link
                                    href={owners()}
                                    className="font-semibold text-gold underline-offset-4 hover:underline"
                                >
                                    {t('Post it on our website')}
                                </Link>{' '}
                                {t('and our team will review it.')}
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                            <Button
                                asChild
                                size="lg"
                                className="h-12 rounded-xl bg-gold text-gold-foreground hover:bg-gold/90"
                            >
                                <a href={`tel:${site.phone}`}>
                                    <Phone className="size-4" /> {t('Call')}{' '}
                                    {site.phone}
                                </a>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="h-12 rounded-xl border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                            >
                                <a
                                    href={whatsappLink(site.whatsapp)}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <MessageCircle className="size-4" />{' '}
                                    {t('Chat on WhatsApp')}
                                </a>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="ghost"
                                className="h-12 rounded-xl text-white hover:bg-white/10 hover:text-white"
                            >
                                <Link href={contact()}>
                                    {t('Send us a message')}{' '}
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ───────────────────────── Registered accountable ───────────────────────── */}
            {/* Last section before the footer: official registrations / memberships */}
            <section className="container-page pb-24">
                <SectionHeading
                    eyebrow={t('Trusted & certified')}
                    title={t('Registered Accountable')}
                    align="center"
                />
                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                    {MEMBERSHIPS.map((membership) => (
                        <div
                            key={membership.name}
                            className="flex items-center gap-5 rounded-2xl border bg-card p-6 transition hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lg"
                        >
                            {/* White tile so the logos (white background) look right in dark mode too */}
                            <div className="flex h-24 w-32 shrink-0 items-center justify-center rounded-xl bg-white p-3 ring-1 ring-border">
                                <img
                                    src={membership.logo}
                                    alt={`${membership.name} logo`}
                                    loading="lazy"
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                            <div>
                                <p className="text-sm font-semibold tracking-[0.15em] text-gold uppercase">
                                    {t(membership.status)}
                                </p>
                                <h3 className="mt-1 text-xl font-bold">
                                    {t(membership.name)}
                                </h3>
                                <p className="mt-0.5 text-sm text-muted-foreground">
                                    {t(membership.fullName)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

function Stat({ value, label }: { value: string; label: string }) {
    return (
        // flex-col-reverse shows the number above its label (dt must come first in the HTML)
        <div className="flex flex-col-reverse">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="bg-gradient-to-r from-sky-700 to-sky-400 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl dark:from-sky-300 dark:to-cyan-200">
                {value}
            </dd>
        </div>
    );
}

function ViewAllLink({ href }: { href: string }) {
    const { t } = useT();

    return (
        <Button asChild variant="outline" className="rounded-full">
            <Link href={href} prefetch>
                {t('View all')} <ArrowRight className="size-4" />
            </Link>
        </Button>
    );
}
