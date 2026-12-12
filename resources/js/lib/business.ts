import {
    BadgeCheck,
    Building2,
    Calculator,
    ChartPie,
    ClipboardCheck,
    DraftingCompass,
    FileSearch,
    FileText,
    Handshake,
    HardHat,
    KeyRound,
    LandPlot,
    MapPinned,
    Megaphone,
    Repeat,
    Scale,
    Search,
    ShieldCheck,
    TrendingUp,
    Wallet,
} from 'lucide-react';
import type { Service } from '@/lib/services';

/**
 * "Our Business Products": shown as cards right under the home page cover.
 * Each product has its own page at /business/{slug}, which reuses the
 * service page layout (pages/public/service-show.tsx).
 *
 * The texts were written as a starting point: please check them with
 * Radient Housing Limited. Bangla versions live in resources/js/lang/bn.ts.
 */
export const BUSINESS_PRODUCTS: Service[] = [
    {
        icon: Handshake,
        title: 'Joint Venture Land Development',
        slug: 'joint-venture-land-development',
        summary:
            'Partner with us to build on your land and receive a share of the finished apartments.',
        // Hands joining puzzle pieces: partners building together (from the client, 2026-12-12)
        cover: '/images/business/joint-venture.webp',
        intro: 'Own land in Dhaka but not the time or budget to build? In a joint venture, you provide the land and we design, get approvals for and construct a modern building on it. When it is finished, you receive your agreed share of the apartments or commercial space, without spending on construction.',
        items: [
            {
                icon: MapPinned,
                title: 'Free land assessment',
                text: 'We visit your land and check its size, road access, papers and building rules to see what can be built there.',
            },
            {
                icon: Scale,
                title: 'Fair sharing agreement',
                text: 'A clear, written agreement on your share of the apartments or space, and any signing money, agreed with you in advance.',
            },
            {
                icon: FileText,
                title: 'Legal documentation',
                text: 'Registered joint venture agreement and power of attorney, prepared with experienced legal advisers.',
            },
            {
                icon: DraftingCompass,
                title: 'Design & approvals',
                text: 'Our team prepares the architectural and structural design and handles RAJUK and other approvals.',
            },
            {
                icon: HardHat,
                title: 'Quality construction',
                text: 'Construction with quality materials under engineer supervision, with regular progress updates for you.',
            },
            {
                icon: KeyRound,
                title: 'On-time handover',
                text: 'Your apartments are handed over as agreed, with utility connections ready to move in or rent out.',
            },
        ],
    },
    {
        icon: LandPlot,
        title: 'Land Buy & Sell',
        slug: 'land-buy-sell',
        // Green land plot marked out with boundary posts (from the client, 2026-12-12)
        cover: '/images/business/land-buy-sell.jpg',
        summary:
            'Buy or sell land safely, with verified papers and support until registration.',
        intro: 'Buying or selling land in Bangladesh needs care. We help buyers find the right plot and help owners sell at a fair price, with every document checked and the whole process handled transparently from first visit to registration.',
        items: [
            {
                icon: Search,
                title: 'Verified land listings',
                text: 'Residential and commercial plots in and around Dhaka, visited and checked by our team.',
            },
            {
                icon: FileSearch,
                title: 'Document & ownership check',
                text: 'We check the deed, khatian, porcha, mutation and land tax records so you know the land is clean.',
            },
            {
                icon: Calculator,
                title: 'Fair price guidance',
                text: 'Advice on the market value of the land based on location, size, road access and recent sales.',
            },
            {
                icon: Megaphone,
                title: 'Marketing for sellers',
                text: 'We present your land to genuine buyers through our website, network and marketing.',
            },
            {
                icon: Handshake,
                title: 'Negotiation & deal support',
                text: 'We help both sides agree on price, payment terms and timeline in a clear, written way.',
            },
            {
                icon: ClipboardCheck,
                title: 'Registration & mutation',
                text: 'Support with deed registration at the sub-registry office and mutation in the new owner’s name.',
            },
        ],
    },
    {
        icon: ChartPie,
        title: 'Land Share Sell',
        slug: 'land-share-sell',
        // Signing the papers for a marked-out plot (from the client, 2026-12-12)
        cover: '/images/business/land-share-sell.jpg',
        summary:
            'Own a share of land in a good location with a smaller budget.',
        intro: 'Buying a full plot in Dhaka is out of reach for many families. With a land share, you buy a defined portion of a larger plot together with other owners, so you can own land in a good location with a smaller budget and benefit as its value grows.',
        items: [
            {
                icon: Wallet,
                title: 'Smaller budget, real ownership',
                text: 'Buy only the share you can afford, while owning a real part of land in a good area.',
            },
            {
                icon: FileText,
                title: 'Registered share documents',
                text: 'Your share is clearly written in a registered deed, so your ownership is legally protected.',
            },
            {
                icon: BadgeCheck,
                title: 'Verified land',
                text: 'Every plot offered in shares is checked for clean ownership papers and access before sale.',
            },
            {
                icon: ShieldCheck,
                title: 'Transparent information',
                text: 'Clear details on the plot size, number of shares, price per share and other owners.',
            },
            {
                icon: TrendingUp,
                title: 'Future development',
                text: 'Share owners can later develop the land together, for example through a joint venture building.',
            },
            {
                icon: Repeat,
                title: 'Resale support',
                text: 'If you want to sell your share later, we help you find a buyer and complete the transfer.',
            },
        ],
    },
    {
        icon: Building2,
        title: 'Secondary Flat Buy & Sell',
        slug: 'secondary-flat-buy-sell',
        // Keys handed over in front of an apartment building (from the client, 2026-12-12)
        cover: '/images/business/secondary-flat.webp',
        summary:
            'Buy or sell a ready, used apartment with valuation and full paperwork support.',
        intro: 'Looking for a ready flat you can move into now, or want to sell your existing apartment? We handle secondary (resale) flats from start to finish: valuation, finding the right buyer or flat, checking documents and completing the registration.',
        items: [
            {
                icon: Calculator,
                title: 'Flat valuation',
                text: 'A realistic price for the flat based on location, size, building age, condition and recent sales.',
            },
            {
                icon: Search,
                title: 'Verified flat listings',
                text: 'Ready apartments across Dhaka, visited and checked by our team before we show them to you.',
            },
            {
                icon: FileSearch,
                title: 'Legal & document check',
                text: 'We check the deed, mutation, building approval, utility bills and service charge dues.',
            },
            {
                icon: Megaphone,
                title: 'Buyer search & marketing',
                text: 'For sellers: photos, listing on our website and promotion to genuine, interested buyers.',
            },
            {
                icon: Handshake,
                title: 'Negotiation & deal support',
                text: 'We help agree the price, payment schedule and handover date, and put it all in writing.',
            },
            {
                icon: KeyRound,
                title: 'Registration & handover',
                text: 'Support with deed registration, transfer of utilities and handing over the keys.',
            },
        ],
    },
];

/** Finds a business product by its slug (used by its page). */
export function findBusinessProduct(slug: string): Service | undefined {
    return BUSINESS_PRODUCTS.find((product) => product.slug === slug);
}
