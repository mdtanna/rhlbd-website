import { Link } from '@inertiajs/react';
import SiteLogo from '@/components/site-logo';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

/**
 * Layout for login, register and password screens:
 * a building photo on the left (desktop only) and the form on the right.
 */
export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative grid min-h-dvh lg:grid-cols-2">
            {/* Left: photo + brand (hidden on small screens) */}
            <div className="relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex">
                {/* The company's own project (Friend's Park) */}
                <img
                    src="/images/projects/friends-park.webp"
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                />
                {/*
                  Darker at the top (logo) and bottom (quote) so the white text
                  stays readable, lighter in the middle so the building shows.
                */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0b1530]/80 via-[#0b1530]/20 to-[#0b1530]/85" />

                <Link href={home()} className="relative z-10 flex items-center">
                    <SiteLogo variant="light" className="h-9" />
                </Link>

                {/*
                  The company's own promise, not a customer review: a made-up
                  testimonial would mislead visitors. Swap in a real, approved
                  client quote here if the company gets one.
                */}
                <blockquote className="relative z-10 max-w-md">
                    <p className="text-2xl leading-snug font-semibold">
                        "Building homes you can trust, from land to keys, with
                        quality and honesty at every step."
                    </p>
                    <footer className="mt-4 text-sm text-white/70">
                        Radient Housing Limited
                    </footer>
                </blockquote>
            </div>

            {/* Right: the form */}
            <div className="flex items-center justify-center px-6 py-12">
                <div className="flex w-full max-w-sm flex-col gap-6">
                    <Link
                        href={home()}
                        className="flex items-center justify-center lg:hidden"
                    >
                        <SiteLogo className="h-8" />
                    </Link>
                    <div className="flex flex-col gap-2 text-center">
                        <h1 className="text-2xl font-bold">{title}</h1>
                        <p className="text-sm text-balance text-muted-foreground">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
