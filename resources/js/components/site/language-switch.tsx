import { Link } from '@inertiajs/react';
import { Languages } from 'lucide-react';
import { useT } from '@/lib/i18n';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { switchMethod as switchLanguage } from '@/routes/language';

const LANGUAGES: { code: Locale; label: string; title: string }[] = [
    { code: 'en', label: 'EN', title: 'English' },
    { code: 'bn', label: 'বাং', title: 'বাংলা' },
];

/**
 * English / Bangla switch in the top menu.
 * Clicking a language calls /language/{code}, which saves the choice in a
 * cookie and reloads the current page in that language.
 */
export function LanguageSwitch({ className }: { className?: string }) {
    const { locale } = useT();

    return (
        <div
            role="group"
            aria-label="Language / ভাষা"
            className={cn(
                'inline-flex items-center gap-0.5 rounded-full border bg-background/70 p-0.5 text-xs font-semibold backdrop-blur',
                className,
            )}
        >
            <Languages className="mx-1 size-3.5 text-gold" aria-hidden />
            {LANGUAGES.map((language) => {
                const active = locale === language.code;

                return (
                    <Link
                        key={language.code}
                        href={switchLanguage(language.code)}
                        preserveScroll
                        title={language.title}
                        aria-current={active ? 'true' : undefined}
                        className={cn(
                            'rounded-full px-2.5 py-1 transition-colors',
                            active
                                ? 'bg-primary text-primary-foreground'
                                : 'text-foreground/70 hover:bg-secondary hover:text-foreground',
                        )}
                    >
                        {language.label}
                    </Link>
                );
            })}
        </div>
    );
}
