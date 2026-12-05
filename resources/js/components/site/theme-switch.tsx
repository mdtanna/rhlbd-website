import { Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { useAppearance } from '@/hooks/use-appearance';
import type { ResolvedAppearance } from '@/hooks/use-appearance';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const THEMES: {
    mode: ResolvedAppearance;
    label: string;
    icon: typeof Sun;
}[] = [
    { mode: 'light', label: 'Light', icon: Sun },
    { mode: 'dark', label: 'Dark', icon: Moon },
];

/** Nothing to listen to: only used to tell server rendering from the browser. */
const subscribeToNothing = () => () => {};

/**
 * Light / Dark switch in the top menu (sun and moon icons, styled like the
 * language switch).
 * The choice is saved in the browser and a cookie by useAppearance, so the
 * page opens in the same colours on the next visit.
 * Until the visitor picks one, the site follows the device setting, and the
 * button for that colour shows as active.
 */
export function ThemeSwitch({ className }: { className?: string }) {
    const { t } = useT();
    const { resolvedAppearance, updateAppearance } = useAppearance();

    // The server cannot see the visitor's device colours, so it renders both
    // buttons as not selected. Once the page runs in the browser, `inBrowser`
    // turns true and the right button lights up (no hydration mismatch).
    const inBrowser = useSyncExternalStore(
        subscribeToNothing,
        () => true,
        () => false,
    );

    return (
        <div
            role="group"
            aria-label={t('Colour theme')}
            className={cn(
                'inline-flex items-center gap-0.5 rounded-full border bg-background/70 p-0.5 text-xs font-semibold backdrop-blur',
                className,
            )}
        >
            {THEMES.map(({ mode, label, icon: Icon }) => {
                const active = inBrowser && resolvedAppearance === mode;

                return (
                    <button
                        key={mode}
                        type="button"
                        onClick={() => updateAppearance(mode)}
                        aria-pressed={active}
                        // Icon only: the word shows as a tooltip and is read
                        // out by screen readers
                        aria-label={t(label)}
                        title={t(label)}
                        className={cn(
                            'inline-flex items-center rounded-full px-2 py-1 transition-colors',
                            active
                                ? 'bg-primary text-primary-foreground'
                                : 'text-foreground/70 hover:bg-secondary hover:text-foreground',
                        )}
                    >
                        <Icon className="size-3.5" aria-hidden />
                    </button>
                );
            })}
        </div>
    );
}
