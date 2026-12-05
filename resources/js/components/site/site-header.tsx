import { Link, usePage } from '@inertiajs/react';
import {
    ChevronDown,
    Heart,
    KeyRound,
    LayoutDashboard,
    Menu,
    Phone,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import SiteLogo from '@/components/site-logo';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { LanguageSwitch } from '@/components/site/language-switch';
import { ThemeSwitch } from '@/components/site/theme-switch';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useFavorites } from '@/hooks/use-favorites';
import { about, dashboard, home, management, ourStory, owners } from '@/routes';
import { show as contact } from '@/routes/contact';
import * as projects from '@/routes/projects';
import { index as properties, saved } from '@/routes/properties';

type NavLink = {
    label: string;
    href: string;
    /** Optional drop-down items shown under this link */
    children?: { label: string; href: string }[];
};

/** Main menu links, in display order. Labels are English; t() translates them. */
const NAV_LINKS: NavLink[] = [
    { label: 'Home', href: home.url() },
    { label: 'For Sale', href: properties.url({ query: { type: 'sale' } }) },
    {
        label: 'Projects',
        href: projects.index.url(),
        children: [
            { label: 'All Projects', href: projects.index.url() },
            { label: 'Upcoming', href: projects.upcoming.url() },
            { label: 'Ongoing', href: projects.ongoing.url() },
            { label: 'Completed', href: projects.completed.url() },
        ],
    },
    {
        label: 'About',
        href: about.url(),
        children: [
            { label: 'Our Story', href: ourStory.url() },
            { label: 'Management', href: management.url() },
        ],
    },
    { label: 'Contact', href: contact.url() },
];

type Props = {
    /**
     * When true the header starts transparent (used on top of the light
     * home page cover) and turns solid once the visitor scrolls.
     */
    transparent?: boolean;
};

/**
 * Top navigation bar of the public website.
 */
export function SiteHeader({ transparent = false }: Props) {
    const page = usePage();
    const { auth, name, site } = page.props;
    const [scrolled, setScrolled] = useState(false);
    const { ids: savedIds } = useFavorites();
    const { t } = useT();

    // Switch to the solid style after scrolling 40px
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const solid = !transparent || scrolled;

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-50 transition-all duration-300',
                solid
                    ? 'border-b border-border/60 bg-background/85 shadow-sm backdrop-blur-xl'
                    : 'bg-transparent',
            )}
        >
            <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
                {/* Logo */}
                <Link
                    href={home()}
                    className="flex items-center gap-2.5"
                    prefetch
                >
                    <SiteLogo variant="auto" className="h-7 lg:h-8" />
                </Link>

                {/* Desktop menu */}
                <nav className="hidden items-center gap-1 lg:flex">
                    {NAV_LINKS.map((link) => {
                        // Exact match so "/properties" and "/properties?type=rent" highlight separately
                        const active =
                            page.url === link.href ||
                            !!link.children?.some((c) => page.url === c.href);

                        const linkClass = cn(
                            'rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors xl:px-4',
                            solid
                                ? 'text-foreground/70 hover:bg-secondary hover:text-foreground'
                                : 'text-foreground/75 hover:bg-foreground/5 hover:text-foreground',
                            active &&
                                (solid
                                    ? 'bg-secondary text-foreground'
                                    : 'bg-foreground/5 text-foreground'),
                        );

                        if (link.children) {
                            // Drop-down: opens on mouse hover or keyboard focus
                            return (
                                <div
                                    key={link.label}
                                    className="group relative"
                                >
                                    <Link
                                        href={link.href}
                                        prefetch
                                        aria-haspopup="true"
                                        className={cn(
                                            linkClass,
                                            'inline-flex items-center gap-1',
                                        )}
                                    >
                                        {t(link.label)}
                                        <ChevronDown className="size-3.5 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
                                    </Link>
                                    {/* pt-2 bridges the gap so the menu stays open while moving the mouse down */}
                                    <div className="invisible absolute top-full left-0 z-50 pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                                        <div className="min-w-48 rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg">
                                            {link.children.map((child) => (
                                                <Link
                                                    key={child.label}
                                                    href={child.href}
                                                    prefetch
                                                    className={cn(
                                                        'block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-gold-foreground dark:hover:text-gold',
                                                        page.url ===
                                                            child.href &&
                                                            'bg-secondary',
                                                    )}
                                                >
                                                    {t(child.label)}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={link.label}
                                href={link.href}
                                prefetch
                                className={linkClass}
                            >
                                {t(link.label)}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right side actions */}
                <div className="flex items-center gap-2">
                    <a
                        href={`tel:${site.phone}`}
                        className={cn(
                            'hidden items-center gap-2 text-sm font-semibold whitespace-nowrap xl:flex',
                            'text-foreground',
                        )}
                    >
                        <Phone className="size-4 text-gold" />
                        {site.phone}
                    </a>

                    {/* English / Bangla switch */}
                    <LanguageSwitch />

                    {/* Light / Dark colours (inside the mobile menu on phones) */}
                    <ThemeSwitch className="hidden md:inline-flex" />

                    {/* Saved homes (kept in this browser, no login needed) */}
                    <Link
                        href={saved()}
                        aria-label={`${t('Saved homes')} (${savedIds.length})`}
                        className={cn(
                            'relative flex size-9 items-center justify-center rounded-full transition-colors',
                            solid
                                ? 'text-foreground hover:bg-secondary'
                                : 'text-foreground hover:bg-foreground/5',
                        )}
                    >
                        <Heart className="size-5" />
                        {savedIds.length > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                                {savedIds.length}
                            </span>
                        )}
                    </Link>

                    <div className="hidden items-center gap-1 sm:flex">
                        {auth.user ? (
                            <Button
                                asChild
                                size="sm"
                                className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90"
                            >
                                <Link
                                    href={dashboard()}
                                    title={
                                        auth.user.is_admin
                                            ? t('Admin')
                                            : t('My properties')
                                    }
                                >
                                    <LayoutDashboard className="size-4" />
                                    {/* Icon only on medium screens, where the menu needs the room */}
                                    <span className="lg:max-xl:sr-only">
                                        {auth.user.is_admin
                                            ? t('Admin')
                                            : t('My properties')}
                                    </span>
                                </Link>
                            </Button>
                        ) : (
                            // Visitors don't need an account. Property owners
                            // learn about posting their property on /for-owners,
                            // which then leads to sign up / log in.
                            <Button
                                asChild
                                size="sm"
                                className="rounded-full bg-gold text-gold-foreground hover:bg-gold/90"
                            >
                                <Link
                                    href={owners()}
                                    prefetch
                                    title={t('Property owner?')}
                                >
                                    <KeyRound className="size-4" />
                                    {/* Icon only on medium screens, where the menu needs the room */}
                                    <span className="lg:max-xl:sr-only">
                                        {t('Property owner?')}
                                    </span>
                                </Link>
                            </Button>
                        )}
                    </div>

                    {/* Mobile menu */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className={cn(
                                    'lg:hidden',
                                    !solid &&
                                        'text-foreground hover:bg-foreground/5',
                                )}
                                aria-label={t('Open menu')}
                            >
                                <Menu className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-72">
                            <SheetHeader>
                                <SheetTitle className="text-left">
                                    <SiteLogo className="h-6" />
                                    <span className="sr-only">{name}</span>
                                </SheetTitle>
                            </SheetHeader>
                            <nav className="flex flex-col gap-1 px-4">
                                {NAV_LINKS.map((link) => (
                                    <div key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-secondary"
                                        >
                                            {t(link.label)}
                                        </Link>
                                        {/* Drop-down items, indented under their parent */}
                                        {link.children?.map((child) => (
                                            <Link
                                                key={child.label}
                                                href={child.href}
                                                className="ml-3 block rounded-lg border-l px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                                            >
                                                {t(child.label)}
                                            </Link>
                                        ))}
                                    </div>
                                ))}
                            </nav>
                            <div className="mt-auto flex flex-col gap-2 p-4">
                                <ThemeSwitch className="self-start" />
                                <Button asChild variant="outline">
                                    <Link href={saved()}>
                                        <Heart className="size-4" />{' '}
                                        {t('Saved homes')} ({savedIds.length})
                                    </Link>
                                </Button>
                                {auth.user ? (
                                    <Button asChild>
                                        <Link href={dashboard()}>
                                            {auth.user.is_admin
                                                ? t('Admin panel')
                                                : t('My properties')}
                                        </Link>
                                    </Button>
                                ) : (
                                    <Button
                                        asChild
                                        className="bg-gold text-gold-foreground hover:bg-gold/90"
                                    >
                                        <Link href={owners()}>
                                            <KeyRound className="size-4" />{' '}
                                            {t('Are you a property owner?')}
                                        </Link>
                                    </Button>
                                )}
                                <Button asChild variant="secondary">
                                    <a href={`tel:${site.phone}`}>
                                        <Phone className="size-4" /> {t('Call')}{' '}
                                        {site.phone}
                                    </a>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
