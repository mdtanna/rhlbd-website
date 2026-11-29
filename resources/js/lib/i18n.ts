import { usePage } from '@inertiajs/react';
import { bn } from '@/lang/bn';

export type Locale = 'en' | 'bn';

/**
 * Translation helper for the public website (English / Bangla).
 *
 * How it works: the English text in the code is the "key". When the visitor
 * has chosen Bangla, t('Contact us') looks the sentence up in
 * resources/js/lang/bn.ts and returns the Bangla version. A sentence that is
 * not in the dictionary yet simply stays in English, so nothing ever breaks.
 *
 * Placeholders: t('{count} listings', { count: 4 }) → "4 listings" / "৪টি প্রপার্টি".
 *
 * Usage in a component:
 *   const { t, locale } = useT();
 *   <h1>{t('Our Services')}</h1>
 */
export function useT() {
    const locale = (usePage().props.locale ?? 'en') as Locale;

    const t = (text: string, vars?: Record<string, string | number>) =>
        translate(text, locale, vars);

    /**
     * Numbers and prices for display: in Bangla, digits become Bangla digits
     * and "Lakh" / "Crore" become "লাখ" / "কোটি". "৳1.85 Crore" → "৳১.৮৫ কোটি".
     */
    const num = (value: string | number) =>
        locale === 'bn'
            ? toBanglaDigits(String(value))
                  .replace(/\bCrore\b/g, 'কোটি')
                  .replace(/\bLakh\b/g, 'লাখ')
            : String(value);

    return { t, num, locale };
}

/** Same as t(), for code outside React components. */
export function translate(
    text: string,
    locale: Locale,
    vars?: Record<string, string | number>,
): string {
    let result = locale === 'bn' ? (bn[text] ?? text) : text;

    if (vars) {
        for (const [key, value] of Object.entries(vars)) {
            result = result.replaceAll(
                `{${key}}`,
                locale === 'bn' ? toBanglaDigits(String(value)) : String(value),
            );
        }
    }

    return result;
}

/** "2500" → "২৫০০". Used for numbers placed inside Bangla sentences. */
export function toBanglaDigits(value: string): string {
    return value.replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
}
