import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Building2,
    Compass,
    Handshake,
    Target,
} from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';
import { management } from '@/routes';
import { show as contact } from '@/routes/contact';

/**
 * Milestones / chapters of the company story, shown as a timeline.
 * Replace the text with the real history of Radient Housing Limited.
 */
const CHAPTERS = [
    {
        icon: Compass,
        title: 'How it started',
        text: 'Radient Housing Limited began with a simple idea: finding or building a home in Dhaka should be honest, clear and stress-free.',
    },
    {
        icon: Building2,
        title: 'Growing our services',
        text: 'From rentals and sales we grew into architecture, engineering, interior design, construction consulting and material supply.',
    },
    {
        icon: Handshake,
        title: 'Built on trust',
        text: 'Families, expatriates, companies and property owners rely on our local team for verified properties and fair advice.',
    },
];

/** Mission and vision cards. Edit the text here. */
const PURPOSE = [
    {
        icon: Target,
        title: 'Our mission',
        text: 'To make every property journey in Bangladesh transparent, safe and simple, from the first design to handing over the keys.',
    },
    {
        icon: Compass,
        title: 'Our vision',
        text: 'To be the most trusted housing and construction partner in Dhaka, known for quality, honesty and customer care.',
    },
];

/**
 * "Our Story" page ( /about/our-story ), in the About drop-down menu.
 */
export default function OurStory() {
    const { t } = useT();

    return (
        <>
            <Head title={t('Our Story')} />

            {/* Intro */}
            <section className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
                <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                        {t('Our Story')}
                    </p>
                    <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                        {t('Building homes, and trust, in Dhaka')}
                    </h1>
                    <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                        {t(
                            'Radient Housing Limited is a property and construction company based in Shantinagar, Dhaka. We help people rent, buy, design and build, with one local team that stays with you at every step.',
                        )}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button asChild size="lg" className="rounded-full">
                            <Link href={management()}>
                                {t('Meet our management')}{' '}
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
                </div>
                <img
                    src="/images/hero-building.webp"
                    alt={t('Radient Housing residential tower')}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
                />
            </section>

            {/* Timeline */}
            <section className="bg-secondary/60 py-20 dark:bg-card/40">
                <div className="container-page">
                    <SectionHeading
                        eyebrow={t('Our journey')}
                        title={t('Where we come from')}
                        align="center"
                    />
                    <ol className="mx-auto max-w-3xl space-y-8 border-l-2 border-gold/40 pl-8">
                        {CHAPTERS.map(({ icon: Icon, title, text }) => (
                            <li key={title} className="relative">
                                <span className="absolute top-0 -left-[3.05rem] flex size-10 items-center justify-center rounded-full bg-gold text-gold-foreground ring-4 ring-background">
                                    <Icon className="size-5" />
                                </span>
                                <h3 className="text-lg font-semibold">
                                    {t(title)}
                                </h3>
                                <p className="mt-2 text-muted-foreground">
                                    {t(text)}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Mission & vision */}
            <section className="container-page py-20">
                <div className="grid gap-6 md:grid-cols-2">
                    {PURPOSE.map(({ icon: Icon, title, text }) => (
                        <div
                            key={title}
                            className="rounded-2xl border bg-card p-8 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <Icon className="size-6" />
                            </span>
                            <h2 className="mt-5 text-2xl font-bold">
                                {t(title)}
                            </h2>
                            <p className="mt-3 leading-relaxed text-muted-foreground">
                                {t(text)}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
