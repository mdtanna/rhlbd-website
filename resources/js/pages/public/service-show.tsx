import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { whatsappLink } from '@/lib/format';
import { useT } from '@/lib/i18n';
import { findBusinessProduct } from '@/lib/business';
import { findService } from '@/lib/services';
import type { ServiceSection } from '@/lib/services';
import { cn } from '@/lib/utils';
import { home } from '@/routes';
import { show as contact } from '@/routes/contact';

type Props = {
    /** From the URL, e.g. "architectural-engineering" */
    slug: string;
    /**
     * Which list the page belongs to: a service (/services/{slug}) or a
     * business product (/business/{slug}). Both share this layout.
     */
    group?: 'services' | 'business';
};

/**
 * One service's own page ( /services/{slug} ), opened from the
 * "Our Services" section of the home page, or one business product's page
 * ( /business/{slug} ) from the "Our Business Products" section.
 * Details come from resources/js/lib/services.ts and lib/business.ts.
 */
export default function ServiceShow({ slug, group = 'services' }: Props) {
    const { site } = usePage().props;
    const isBusiness = group === 'business';
    const service = isBusiness ? findBusinessProduct(slug) : findService(slug);
    const { t, num } = useT();

    // Unknown slug, or a service without a page yet
    if (!service || (!service.items && !service.sections)) {
        return (
            <>
                <Head title={t('Service not found')} />
                <section className="container-page py-24 text-center">
                    <h1 className="text-3xl font-bold">
                        {t('Service not found')}
                    </h1>
                    <p className="mt-3 text-muted-foreground">
                        {t('This service page does not exist yet.')}
                    </p>
                    <Button asChild className="mt-6 rounded-full">
                        <Link href={home()}>{t('Back to home')}</Link>
                    </Button>
                </section>
            </>
        );
    }

    const Icon = service.icon;
    const hasCover = Boolean(service.cover);

    // A service either has titled sections, or one plain list of items
    const sections: ServiceSection[] = service.sections ?? [
        {
            title: isBusiness ? 'How we help you' : 'Our services include',
            items: service.items ?? [],
        },
    ];

    const message = isBusiness
        ? t('Hello, I would like to know more about {service}.', {
              service: t(service.title),
          })
        : t('Hello, I would like to know more about your {service} services.', {
              service: t(service.title),
          });

    return (
        <>
            <Head title={t(service.title)} />

            {/*
              Intro. With a cover photo: the photo fills the section behind a
              dark navy overlay so the white text stays readable. Without one:
              a soft sky background, matching the home page cover.
            */}
            <section
                className={cn(
                    'relative isolate overflow-hidden',
                    hasCover
                        ? 'mb-16 bg-[#0b1530] text-white'
                        : 'bg-gradient-to-b from-sky-100 to-background dark:from-[#0b1530] dark:to-background',
                )}
            >
                {hasCover && (
                    <>
                        <img
                            src={service.cover}
                            alt=""
                            className="absolute inset-0 -z-20 size-full object-cover object-[center_35%]"
                        />
                        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b1530]/80 via-[#0b1530]/65 to-[#0b1530]/90" />
                    </>
                )}
                <div
                    className={cn(
                        'container-page',
                        hasCover ? 'py-16 lg:py-28' : 'py-12 lg:py-20',
                    )}
                >
                    <Link
                        href={home()}
                        className={cn(
                            'inline-flex items-center gap-1.5 text-sm font-medium',
                            hasCover
                                ? 'text-white/80 hover:text-white'
                                : 'text-muted-foreground hover:text-foreground',
                        )}
                    >
                        <ArrowLeft className="size-4" /> {t('Back to home')}
                    </Link>

                    <div className="mt-8 flex flex-col items-center text-center">
                        <span className="flex size-16 items-center justify-center rounded-2xl bg-gold text-gold-foreground shadow-lg">
                            <Icon className="size-8" />
                        </span>
                        <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-gold uppercase">
                            {isBusiness
                                ? t('Our Business Products')
                                : t('Our services')}
                        </p>
                        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
                            {t(service.title)}
                        </h1>
                        {service.intro && (
                            <p
                                className={cn(
                                    'mt-5 max-w-2xl text-lg leading-relaxed',
                                    hasCover
                                        ? 'text-white/85'
                                        : 'text-muted-foreground',
                                )}
                            >
                                {t(service.intro)}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* What this service includes (one block per section) */}
            <section className="container-page pb-20">
                {sections.map((section, s) => (
                    <div key={section.title} className={cn(s > 0 && 'mt-20')}>
                        <SectionHeading
                            eyebrow={
                                sections.length > 1
                                    ? t('Part {number}', { number: s + 1 })
                                    : t('What we offer')
                            }
                            title={t(section.title)}
                            description={
                                section.intro ? t(section.intro) : undefined
                            }
                            align="center"
                        />
                        {/* flex-wrap + justify-center keeps a shorter last row centred */}
                        <div className="flex flex-wrap justify-center gap-5">
                            {section.items.map(
                                ({ icon: ItemIcon, title, text }, i) => (
                                    <div
                                        key={title}
                                        className={cn(
                                            'group w-full rounded-2xl border bg-card transition-all hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lg sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]',
                                            // Items without a description get a slimmer card
                                            text ? 'p-6' : 'p-5',
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-foreground transition-colors group-hover:bg-gold dark:text-gold dark:group-hover:text-gold-foreground">
                                                <ItemIcon className="size-6" />
                                            </span>
                                            <div>
                                                <p className="text-xs font-semibold text-muted-foreground">
                                                    {num(
                                                        String(i + 1).padStart(
                                                            2,
                                                            '0',
                                                        ),
                                                    )}
                                                </p>
                                                <h3 className="leading-snug font-semibold">
                                                    {t(title)}
                                                </h3>
                                            </div>
                                        </div>
                                        {text && (
                                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                                                {t(text)}
                                            </p>
                                        )}
                                    </div>
                                ),
                            )}
                        </div>
                    </div>
                ))}

                {/* Call to action */}
                <div className="mx-auto mt-16 max-w-3xl rounded-3xl bg-[#0b1530] p-8 text-center text-white md:p-12">
                    <h2 className="text-2xl font-bold md:text-3xl">
                        {isBusiness
                            ? t('Interested in {service}?', {
                                  service: t(service.title),
                              })
                            : t('Planning a project?')}
                    </h2>
                    <p className="mt-3 text-white/75">
                        {isBusiness
                            ? t(
                                  'Tell us what you need. Our team will get back to you with advice and the next steps.',
                              )
                            : t(
                                  'Tell us about your land and your ideas. Our team will get back to you with advice and a free first consultation.',
                              )}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                        <Button
                            asChild
                            className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90"
                        >
                            <a href={`tel:${site.phone}`}>
                                <Phone className="size-4" /> {t('Call us')}
                            </a>
                        </Button>
                        <Button
                            asChild
                            className="rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b]"
                        >
                            <a
                                href={whatsappLink(site.whatsapp, message)}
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
                            className="rounded-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                        >
                            <Link href={contact()}>{t('Send a message')}</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
