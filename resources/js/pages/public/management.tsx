import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    Facebook,
    Instagram,
    Linkedin,
    Mail,
    MessageCircle,
    Minus,
    Phone,
    Plus,
    UserRound,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { useState } from 'react';
import { SectionHeading } from '@/components/site/section-heading';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';
import { ourStory } from '@/routes';
import { show as contact } from '@/routes/contact';

/**
 * The Chairman gets a large profile at the top of the page (photo on one
 * side, name, role and his message on the other), like many company
 * "Board of Directors" pages. The message is the client's own text
 * (2026-12-09); each paragraph is a separate string so it can be translated.
 */
/** A person with a large profile: the Chairman and the top 3 positions. */
type Leader = {
    name: string;
    role: string;
    photo: string;
    /** One string per paragraph, so each can be translated on its own */
    message: string[];
};

const CHAIRMAN: Leader = {
    name: 'MD. Sharif Hossain',
    role: 'Chairman',
    photo: '/images/team/chairman.webp',
    message: [
        'At Radient Housing Limited, our vision is to redefine the standards of real estate development in Bangladesh by delivering projects that combine modern design, quality construction, and lasting value. We believe that a home is more than just a structure—it is a place where dreams are built and futures are shaped.',
        'Our commitment to excellence, transparency, and customer satisfaction drives every aspect of our work. With a focus on innovation and sustainability, we aim to create developments that not only meet the needs of today but also stand strong for generations to come.',
        'We sincerely thank our valued clients and partners for their trust and continued support as we move forward with confidence and ambition.',
    ],
};

/**
 * The top 3 positions under the Chairman. Each gets the same large profile
 * as the Chairman (photo, name, role, text). They are fixed here; the
 * Directors after them come from the database (admin → Team), so the admin
 * can add or remove those without code.
 */
const TOP_POSITIONS: Leader[] = [
    {
        name: 'Md. Ashaduzzaman',
        role: 'Vice Chairman',
        photo: '/images/team/vice-chairman.jpg',
        message: [
            'Supports the Chairman in guiding the company and its growth.',
        ],
    },
    {
        name: 'MD Polash',
        role: 'Managing Director',
        photo: '/images/team/managing-director.webp',
        message: ['Leads the company day to day and oversees every project.'],
    },
    {
        name: 'Md Mezbah Uddin Bhuiyan',
        role: 'Deputy Managing Director',
        photo: '/images/team/deputy-managing-director.jpg',
        message: [
            'Works with the Managing Director to run operations and projects.',
        ],
    },
];

/**
 * A Director or employee added in the admin (App\\Models\\TeamMember::toPublicArray).
 * Empty fields are left out by the server.
 */
type TeamMember = {
    id: number;
    name: string;
    role: string;
    photo?: string;
    bio?: string;
    phone?: string;
    whatsapp?: string;
    email?: string;
    facebook?: string;
    linkedin?: string;
    instagram?: string;
};

type Props = {
    /** Directors from the database, shown after the top 3 positions */
    directors: TeamMember[];
    /** Employees (engineers etc.), shown in "Our Team" with contact buttons */
    employees: TeamMember[];
};

/**
 * "Management" page ( /about/management ), in the About drop-down menu.
 */
export default function Management({ directors, employees }: Props) {
    const { t } = useT();

    return (
        <>
            <Head title={t('Management')} />

            <section className="container-page py-16 lg:py-24">
                <SectionHeading
                    eyebrow={t('Management')}
                    title={t('Board of Directors')}
                    description={t(
                        'An experienced leadership team that brings together property, engineering and customer service.',
                    )}
                    align="center"
                />

                {/* ───────── Chairman + top 3: large profiles ───────── */}
                <div className="mb-16 space-y-16 lg:mb-20 lg:space-y-20">
                    {[CHAIRMAN, ...TOP_POSITIONS].map((leader) => (
                        <LeaderProfile key={leader.name} leader={leader} />
                    ))}
                </div>

                {/* Directors from admin → Team, as cards.
                    flex-wrap + justify-center keeps a shorter last row centred */}
                <div className="flex flex-wrap justify-center gap-6">
                    {directors.map((member) => (
                        <div
                            // Several people share the role "Director",
                            // so the name is the unique key.
                            key={member.name}
                            className="group w-full overflow-hidden rounded-2xl border bg-card text-center transition hover:-translate-y-1 hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
                        >
                            <div className="flex aspect-[4/5] items-center justify-center bg-gradient-to-b from-sky-100 to-secondary dark:from-[#0b1530] dark:to-card">
                                {member.photo ? (
                                    <img
                                        src={member.photo}
                                        alt={t(member.name)}
                                        loading="lazy"
                                        className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <UserRound className="size-20 text-sky-700/40 dark:text-sky-200/40" />
                                )}
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-semibold">
                                    {t(member.name)}
                                </h3>
                                <p className="mt-1 text-sm font-semibold text-gold">
                                    {t(member.role)}
                                </p>
                                {member.bio && (
                                    <p className="mt-3 text-sm text-muted-foreground">
                                        {t(member.bio)}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ───────── Our Team (employees from admin → Team) ───────── */}
                {employees.length > 0 && (
                    <div className="mt-20 lg:mt-24">
                        <SectionHeading
                            eyebrow={t('Our Team')}
                            title={t('Meet the people who build your home')}
                            description={t(
                                'Our engineers and staff are here to help. Call, WhatsApp or email them directly.',
                            )}
                            align="center"
                        />
                        <div className="flex flex-wrap justify-center gap-6">
                            {employees.map((member) => (
                                <EmployeeCard key={member.id} member={member} />
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-14 flex flex-wrap justify-center gap-3">
                    <Button asChild size="lg" className="rounded-full">
                        <Link href={ourStory()}>
                            {t('Read our story')}{' '}
                            <ArrowRight className="size-4" />
                        </Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="rounded-full"
                    >
                        <Link href={contact()}>{t('Contact us')}</Link>
                    </Button>
                </div>
            </section>
        </>
    );
}

/**
 * Large profile: photo on one side; name, role and text on the other.
 * Used for the Chairman and the Vice Chairman, MD and Deputy MD, so they
 * all look the same.
 */
function LeaderProfile({ leader }: { leader: Leader }) {
    const { t } = useT();
    // A long message starts folded (first paragraph, a few lines) so the
    // page isn't a wall of text; "Show more" opens all of it. A one-paragraph
    // text has nothing to fold, so it gets no button.
    const [messageOpen, setMessageOpen] = useState(false);
    const canFold = leader.message.length > 1;
    const open = messageOpen || !canFold;
    // Ids can't have spaces: "MD Polash" → "md-polash-message"
    const messageId = `${leader.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-message`;

    return (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <img
                src={leader.photo}
                alt={t(leader.name)}
                className="aspect-[4/5] w-full max-w-md justify-self-center rounded-3xl object-cover object-top shadow-2xl lg:max-w-none"
            />
            <div>
                <h2 className="text-2xl font-bold tracking-wide uppercase sm:text-3xl">
                    {t(leader.name)}
                </h2>
                <p className="mt-3 text-lg tracking-wide text-gold uppercase">
                    {t(leader.role)}
                </p>
                <div
                    id={messageId}
                    className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                    {(open ? leader.message : leader.message.slice(0, 1)).map(
                        (paragraph) => (
                            <p
                                key={paragraph}
                                className={open ? undefined : 'line-clamp-4'}
                            >
                                {t(paragraph)}
                            </p>
                        ),
                    )}
                </div>
                {canFold && (
                    <button
                        type="button"
                        onClick={() => setMessageOpen((isOpen) => !isOpen)}
                        aria-expanded={messageOpen}
                        aria-controls={messageId}
                        className="mt-6 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-semibold tracking-wide uppercase transition hover:text-gold"
                    >
                        {messageOpen ? t('Show less') : t('Show more')}
                        {messageOpen ? (
                            <Minus className="size-4" />
                        ) : (
                            <Plus className="size-4" />
                        )}
                    </button>
                )}
            </div>
        </div>
    );
}

/**
 * WhatsApp link (wa.me needs the number with country code, digits only).
 * A local Bangladeshi number like 01712-345678 gets the 88 country code.
 */
function whatsappUrl(number: string): string {
    let digits = number.replace(/\D/g, '');

    if (digits.startsWith('0')) {
        digits = '88' + digits;
    }

    return `https://wa.me/${digits}`;
}

/**
 * Card for an employee: photo, name, job title, bio, and a row of round
 * buttons for every contact detail the admin filled in.
 */
function EmployeeCard({ member }: { member: TeamMember }) {
    const { t } = useT();

    const contacts: {
        href?: string;
        label: string;
        icon: ComponentType<{ className?: string }>;
        external?: boolean;
    }[] = [
        {
            href: member.phone && `tel:${member.phone.replace(/[^\d+]/g, '')}`,
            label: t('Call'),
            icon: Phone,
        },
        {
            href: member.whatsapp && whatsappUrl(member.whatsapp),
            label: 'WhatsApp',
            icon: MessageCircle,
            external: true,
        },
        {
            href: member.email && `mailto:${member.email}`,
            label: t('Email'),
            icon: Mail,
        },
        {
            href: member.facebook,
            label: 'Facebook',
            icon: Facebook,
            external: true,
        },
        {
            href: member.linkedin,
            label: 'LinkedIn',
            icon: Linkedin,
            external: true,
        },
        {
            href: member.instagram,
            label: 'Instagram',
            icon: Instagram,
            external: true,
        },
    ].filter((contact) => contact.href);

    return (
        <div className="group flex w-full flex-col overflow-hidden rounded-2xl border bg-card text-center transition hover:-translate-y-1 hover:shadow-lg sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
            <div className="flex aspect-[4/5] items-center justify-center bg-gradient-to-b from-sky-100 to-secondary dark:from-[#0b1530] dark:to-card">
                {member.photo ? (
                    <img
                        src={member.photo}
                        alt={t(member.name)}
                        loading="lazy"
                        className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <UserRound className="size-20 text-sky-700/40 dark:text-sky-200/40" />
                )}
            </div>
            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold">{t(member.name)}</h3>
                <p className="mt-1 text-sm font-semibold text-gold">
                    {t(member.role)}
                </p>
                {member.bio && (
                    <p className="mt-3 text-sm text-muted-foreground">
                        {t(member.bio)}
                    </p>
                )}
                {member.phone && (
                    <p className="mt-3 text-sm font-medium" dir="ltr">
                        {member.phone}
                    </p>
                )}
                {contacts.length > 0 && (
                    <div className="mt-auto flex flex-wrap justify-center gap-2 pt-4">
                        {contacts.map(
                            ({ href, label, icon: Icon, external }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={`${label}: ${member.name}`}
                                    title={label}
                                    {...(external
                                        ? {
                                              target: '_blank',
                                              rel: 'noreferrer',
                                          }
                                        : {})}
                                    className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition hover:border-gold hover:bg-gold hover:text-white"
                                >
                                    <Icon className="size-4" />
                                </a>
                            ),
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
