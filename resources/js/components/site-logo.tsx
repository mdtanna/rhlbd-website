import { usePage } from '@inertiajs/react';
import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

type SiteLogoProps = {
    className?: string;
    /**
     * "light" = white logo, for dark backgrounds (hero, footer).
     * "auto"  = dark on light backgrounds, white in dark mode.
     */
    variant?: 'light' | 'auto';
};

const LOGO_URL = '/images/logo-white.png';

/**
 * The site's logo (public/images/logo-white.png).
 *
 * The PNG is used as a CSS mask and painted with the current text colour,
 * so the logo can change colour like text does: on hover and while
 * clicked (active) it turns brand gold.
 * Set the size with a height class (e.g. "h-8"); the width follows the logo's shape.
 */
export default function SiteLogo({
    className,
    variant = 'auto',
}: SiteLogoProps) {
    const { name } = usePage().props;

    const mask: CSSProperties = {
        maskImage: `url(${LOGO_URL})`,
        WebkitMaskImage: `url(${LOGO_URL})`,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
    };

    return (
        <span
            role="img"
            aria-label={String(name ?? 'Logo')}
            style={mask}
            className={cn(
                'inline-block aspect-[1246/313] h-8 shrink-0 bg-current transition-colors duration-200',
                'hover:text-gold active:text-gold/80',
                variant === 'light' ? 'text-white' : 'text-foreground',
                className,
            )}
        />
    );
}
