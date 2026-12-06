import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    BadgeCheck,
    Headset,
    HeartHandshake,
    Wallet,
} from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';
import { show as contact } from '@/routes/contact';
import { index as properties } from '@/routes/properties';

/** Company values shown as cards. Edit the text here. */
const VALUES = [
    {
        icon: BadgeCheck,
        title: 'Verified properties',
        text: 'We visit and check every listing so what you see is what you get.',
    },
    {
        icon: HeartHandshake,
        title: 'Honest advice',
        text: 'Clear prices, fair agreements and no hidden charges, ever.',
    },
    {
        icon: Wallet,
        title: 'Flexible share payments',
        text: 'Pay for your flat or share in easy instalments that fit your budget.',
    },
    {
        icon: Headset,
        title: 'Support after handover',
        text: 'We stay with you after you get your keys, by phone or WhatsApp.',
    },
];

/**
 * Static "About us" page ( /about ).
 */
export default function About() {
    const { t } = useT();

    return (
        <>
            <Head title={t('About us')} />

            {/* Intro */}
            <section className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
                <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                        {t('About us')}
                    </p>
                    <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                        {t('Your trusted partner for property in Dhaka')}
                    </h1>
                    <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                        {t(
                            'Radient Housing Limited is a RAJUK-enlisted real estate developer and REHAB member in Dhaka. We build quality apartments, sell flats and land shares, and develop land together with landowners, with clear documents and honest dealing from the first meeting to handover.',
                        )}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button asChild size="lg" className="rounded-full">
                            <Link href={properties()}>
                                {t('Browse properties')}{' '}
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
                {/* Photos of our own office (reception and work area) */}
                <div className="grid grid-cols-2 gap-4">
                    <img
                        src="/images/about/office-reception.jpg"
                        alt={t(
                            'Reception of the Radient Housing Limited office',
                        )}
                        loading="lazy"
                        className="aspect-[3/4] rounded-3xl object-cover object-[50%_center]"
                    />
                    <img
                        src="/images/about/office-workspace.jpg"
                        alt={t(
                            'Work area in the Radient Housing Limited office',
                        )}
                        loading="lazy"
                        className="mt-10 aspect-[3/4] rounded-3xl object-cover object-[55%_center]"
                    />
                </div>
            </section>

            {/* Values */}
            <section className="bg-secondary/60 py-20 dark:bg-card/40">
                <div className="container-page">
                    <SectionHeading
                        eyebrow={t('Why choose us')}
                        title={t('What we stand for')}
                        align="center"
                    />
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {VALUES.map(({ icon: Icon, title, text }) => (
                            <div
                                key={title}
                                className="rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                    <Icon className="size-6" />
                                </span>
                                <h3 className="mt-5 text-lg font-semibold">
                                    {t(title)}
                                </h3>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    {t(text)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
