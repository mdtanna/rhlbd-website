import { Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Facebook,
    Instagram,
    Mail,
    MapPin,
    Phone,
    Youtube,
} from 'lucide-react';
import type { ComponentType, FormEvent } from 'react';
import SiteLogo from '@/components/site-logo';
import InputError from '@/components/input-error';
import { TikTokIcon } from '@/components/site/tiktok-icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';
import { about, home, management, ourStory } from '@/routes';
import { index as projectsIndex } from '@/routes/projects';
import { show as areaPage } from '@/routes/areas';
import { show as contact } from '@/routes/contact';
import { index as properties } from '@/routes/properties';
import { store as subscribe } from '@/routes/subscribers';
import type { SiteSettings } from '@/types';

/** Social media icons in the footer, in display order (keys match config/site.php "social"). */
const SOCIAL_LINKS: {
    key: keyof SiteSettings['social'];
    label: string;
    // A lucide icon, or our own TikTok logo (lucide has none)
    icon: ComponentType<{ className?: string }>;
}[] = [
    { key: 'facebook', label: 'Facebook', icon: Facebook },
    { key: 'instagram', label: 'Instagram', icon: Instagram },
    { key: 'youtube', label: 'YouTube', icon: Youtube },
    { key: 'tiktok', label: 'TikTok', icon: TikTokIcon },
];

/**
 * Bottom section of every public page: newsletter, links and contact details.
 */
export function SiteFooter() {
    const { name, site, footerAreas } = usePage().props;
    const { t } = useT();

    // Newsletter form state (Inertia's useForm handles errors & loading state)
    const form = useForm({ email: '' });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.submit(subscribe(), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <footer className="bg-primary text-primary-foreground dark:bg-card dark:text-card-foreground">
            {/* Newsletter band */}
            <div className="border-b border-white/10">
                <div className="container-page flex flex-col items-start justify-between gap-6 py-12 lg:flex-row lg:items-center">
                    <div>
                        <h3 className="text-2xl font-bold">
                            {t('Get new listings in your inbox')}
                        </h3>
                        <p className="mt-1 text-sm text-white/70">
                            {t(
                                'Be the first to know about new projects and flats for sale in Dhaka.',
                            )}
                        </p>
                    </div>
                    <form onSubmit={submit} className="w-full max-w-md">
                        <div className="flex gap-2">
                            <Input
                                type="email"
                                required
                                placeholder={t('Your e-mail address')}
                                value={form.data.email}
                                onChange={(e) =>
                                    form.setData('email', e.target.value)
                                }
                                className="h-11 border-white/20 bg-white/10 text-white placeholder:text-white/50"
                            />
                            <Button
                                type="submit"
                                disabled={form.processing}
                                className="h-11 bg-gold px-5 text-gold-foreground hover:bg-gold/90"
                            >
                                {t('Subscribe')}
                            </Button>
                        </div>
                        <InputError
                            message={form.errors.email}
                            className="mt-2 text-red-300"
                        />
                    </form>
                </div>
            </div>

            {/* Link columns */}
            <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Link href={home()} className="inline-flex items-center">
                        <SiteLogo variant="light" className="h-9" />
                    </Link>
                    <p className="mt-4 text-sm leading-relaxed text-white/70">
                        {t(
                            'RAJUK enlisted real estate developer in Dhaka. Quality flats, land shares and joint venture projects, built with care and honesty.',
                        )}
                    </p>
                    {/* Social media icons (URLs come from SITE_*_URL in .env) */}
                    <div className="mt-5 flex gap-2">
                        {SOCIAL_LINKS.map(({ key, label, icon: Icon }) => {
                            const url = site.social[key];
                            const className =
                                'inline-flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-gold-foreground';

                            // No link set yet: show the icon, but don't make it clickable
                            return url ? (
                                <a
                                    key={key}
                                    href={url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={label}
                                    className={className}
                                >
                                    <Icon className="size-4" />
                                </a>
                            ) : (
                                <span
                                    key={key}
                                    title={label}
                                    className={className}
                                >
                                    <Icon className="size-4" />
                                </span>
                            );
                        })}
                    </div>
                </div>

                <FooterColumn title={t('Explore')}>
                    <FooterLink
                        href={properties.url({ query: { type: 'sale' } })}
                    >
                        {t('Properties for sale')}
                    </FooterLink>
                    <FooterLink href={projectsIndex.url()}>
                        {t('Projects')}
                    </FooterLink>
                    <FooterLink href={about.url()}>{t('About us')}</FooterLink>
                    <FooterLink href={ourStory.url()}>
                        {t('Our Story')}
                    </FooterLink>
                    <FooterLink href={management.url()}>
                        {t('Management')}
                    </FooterLink>
                    <FooterLink href={contact.url()}>{t('Contact')}</FooterLink>
                </FooterColumn>

                <FooterColumn title={t('Popular areas')}>
                    {footerAreas.map((area) => (
                        <FooterLink
                            key={area.slug}
                            href={areaPage.url(area.slug)}
                        >
                            {t('Flats for sale in {area}', {
                                area: t(area.name),
                            })}
                        </FooterLink>
                    ))}
                </FooterColumn>

                <FooterColumn title={t('Contact')}>
                    <li className="flex gap-3 text-sm text-white/70">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                        {t(site.address)}
                    </li>
                    <li>
                        <a
                            href={`tel:${site.phone}`}
                            className="flex gap-3 text-sm text-white/70 hover:text-white"
                        >
                            <Phone className="size-4 shrink-0 text-gold" />
                            {site.phone}
                        </a>
                    </li>
                    <li>
                        <a
                            href={`mailto:${site.email}`}
                            className="flex gap-3 text-sm text-white/70 hover:text-white"
                        >
                            <Mail className="size-4 shrink-0 text-gold" />
                            {site.email}
                        </a>
                    </li>
                </FooterColumn>
            </div>

            <div className="border-t border-white/10">
                <div className="container-page flex flex-col justify-between gap-2 py-6 text-xs text-white/60 sm:flex-row">
                    <p>
                        © {new Date().getFullYear()} {name}.{' '}
                        {t('All rights reserved.')}
                    </p>
                    {/* Developer credit (the name stays in English in Bangla too) */}
                    <p>{t('Built by {name}', { name: 'Md Mostafa Tanna' })}</p>
                </div>
            </div>
        </footer>
    );
}

function FooterColumn({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <h4 className="mb-4 text-sm font-semibold tracking-wider text-gold uppercase">
                {title}
            </h4>
            <ul className="space-y-3">{children}</ul>
        </div>
    );
}

function FooterLink({
    href,
    children,
}: {
    href: string;
    children: React.ReactNode;
}) {
    return (
        <li>
            <Link
                href={href}
                className="group inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
            >
                <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                {children}
            </Link>
        </li>
    );
}
