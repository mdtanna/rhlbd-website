import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Building2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';
import { home } from '@/routes';
import { index as projectsIndex } from '@/routes/projects';
import { show as contact } from '@/routes/contact';

/**
 * "404 Page not found" page. Laravel shows it whenever a page does not
 * exist (see withExceptions in bootstrap/app.php and the fallback route at
 * the end of routes/web.php).
 *
 * The illustration (a crane lifting the last "4" onto a truck) has a yellow
 * background; the whole section uses the same yellow so the picture blends
 * in, and the soft mask fades its edges into it.
 *
 * The service, business and project pages also show it for an unknown
 * slug. Their lists live in TypeScript, so the server can't send a real
 * 404 status for them; the "noindex" tag keeps search engines from
 * listing those addresses anyway.
 */
export default function NotFound() {
    const { t } = useT();

    return (
        <>
            <Head title={t('Page not found')}>
                <meta name="robots" content="noindex" />
            </Head>

            <section className="bg-[#f7df7d] text-[#3b2a06]">
                <div className="container-page flex flex-col items-center py-10 text-center lg:py-14">
                    <img
                        src="/images/404-under-construction.jpg"
                        alt={t(
                            'A crane lifting the number 404, with a truck and road barriers',
                        )}
                        className="w-full max-w-3xl [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_100%)]"
                    />

                    <p className="mt-2 text-sm font-semibold tracking-[0.2em] text-[#c0392b] uppercase">
                        {t('Error 404')}
                    </p>
                    <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
                        {t('Page not found')}
                    </h1>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3b2a06]/80">
                        {t(
                            'This page is still under construction, or it has moved. Let us take you back to solid ground.',
                        )}
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <Button
                            asChild
                            size="lg"
                            className="rounded-full bg-[#0b1530] text-white hover:bg-[#0b1530]/90"
                        >
                            <Link href={home()}>
                                <ArrowLeft className="size-4" />{' '}
                                {t('Back to home')}
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="rounded-full border-[#3b2a06]/30 bg-transparent text-[#3b2a06] hover:bg-white/40 hover:text-[#3b2a06]"
                        >
                            <Link href={projectsIndex()}>
                                <Building2 className="size-4" />{' '}
                                {t('Our projects')}
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="rounded-full border-[#3b2a06]/30 bg-transparent text-[#3b2a06] hover:bg-white/40 hover:text-[#3b2a06]"
                        >
                            <Link href={contact()}>
                                <Mail className="size-4" /> {t('Contact us')}
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    );
}
