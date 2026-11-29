import { router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { NativeSelect } from '@/components/ui/native-select';
import { useT } from '@/lib/i18n';
import { formatPrice } from '@/lib/format';
import { index as properties } from '@/routes/properties';
import type { ListingType } from '@/types';

type Props = {
    areas: { name: string; slug: string }[];
    categories: { name: string; slug: string }[];
};

/** Budget choices (sale prices) shown in the "Max budget" dropdown: ৳50 Lakh – ৳10 Crore. */
const BUDGETS = [
    5_000_000, 10_000_000, 15_000_000, 20_000_000, 30_000_000, 50_000_000,
    100_000_000,
];

/**
 * The big search box on the home page hero.
 * It searches properties for sale only (the Rent tab was removed on request).
 * Submitting opens /properties with the chosen filters in the URL.
 */
export function HeroSearch({ areas, categories }: Props) {
    // Always "sale": the home page search is for buying
    const type: ListingType = 'sale';
    const [area, setArea] = useState('');
    const [category, setCategory] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const { t, num } = useT();

    const submit = (event: FormEvent) => {
        event.preventDefault();

        // Only send filters that have a value, keeping the URL clean
        const query = Object.fromEntries(
            Object.entries({
                type,
                area,
                category,
                max_price: maxPrice,
            }).filter(([, value]) => value !== ''),
        );

        router.get(properties.url(), query);
    };

    return (
        <form onSubmit={submit} className="w-full max-w-4xl">
            {/* Filters */}
            <div className="grid gap-3 rounded-2xl bg-white/95 p-4 shadow-2xl backdrop-blur sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] dark:bg-card/95">
                <Field label={t('Location')}>
                    <NativeSelect
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="h-11"
                    >
                        <option value="">{t('All areas')}</option>
                        {areas.map((a) => (
                            <option key={a.slug} value={a.slug}>
                                {t(a.name)}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>

                <Field label={t('Property type')}>
                    <NativeSelect
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="h-11"
                    >
                        <option value="">{t('Any type')}</option>
                        {categories.map((c) => (
                            <option key={c.slug} value={c.slug}>
                                {t(c.name)}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>

                <Field label={t('Max budget')}>
                    <NativeSelect
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="h-11"
                    >
                        <option value="">{t('No limit')}</option>
                        {BUDGETS.map((budget) => (
                            <option key={budget} value={budget}>
                                {t('Up to {amount}', {
                                    amount: num(formatPrice(budget, true)),
                                })}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>

                <Button
                    type="submit"
                    size="lg"
                    className="h-11 self-end rounded-xl px-8 sm:col-span-2 lg:col-span-1"
                >
                    <Search className="size-4" />
                    {t('Search')}
                </Button>
            </div>
        </form>
    );
}

function Field({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <label className="flex flex-col gap-1.5 text-left">
            <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {label}
            </span>
            {children}
        </label>
    );
}
