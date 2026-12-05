import {
    Armchair,
    Banknote,
    Bath,
    BedDouble,
    BookOpen,
    Box,
    BrickWall,
    Briefcase,
    Building,
    Building2,
    Cable,
    Calculator,
    CalendarClock,
    ClipboardList,
    Columns3,
    Construction,
    CookingPot,
    Cylinder,
    DoorOpen,
    DraftingCompass,
    Droplets,
    Factory,
    FileSpreadsheet,
    FileText,
    FireExtinguisher,
    Flower2,
    Forklift,
    Gem,
    GraduationCap,
    Grid2x2,
    Hammer,
    HardHat,
    Hospital,
    House,
    HousePlus,
    Lamp,
    LampCeiling,
    Landmark,
    Layers,
    LayoutGrid,
    Map as MapIcon,
    MapPinned,
    Megaphone,
    Milestone,
    Mountain,
    Package,
    PaintBucket,
    PaintRoller,
    PanelTop,
    PlugZap,
    Presentation,
    Route,
    School,
    SearchCheck,
    ShieldCheck,
    ShoppingBag,
    ShowerHead,
    Sofa,
    Stethoscope,
    Trees,
    TrendingUp,
    Truck,
    UtensilsCrossed,
    Warehouse,
    Wrench,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/** One item on a service page, e.g. "Landscape Design". */
export type ServiceItem = {
    icon: LucideIcon;
    title: string;
    /** Short explanation; leave out to show just the title */
    text?: string;
};

/** A titled group of items, e.g. "Private Construction Consultancy". */
export type ServiceSection = {
    title: string;
    intro?: string;
    items: ServiceItem[];
};

export type Service = {
    icon: LucideIcon;
    title: string;
    /**
     * Web address of the service page, e.g. "architectural-engineering"
     * → /services/architectural-engineering. Leave it out and the card on
     * the home page is not clickable (no page yet).
     */
    slug?: string;
    /** Short line shown on the home page card (business products) */
    summary?: string;
    /** Intro paragraph at the top of the service page */
    intro?: string;
    /** What this service includes, shown as cards on the service page */
    items?: ServiceItem[];
    /** Use instead of "items" to split the page into titled sections */
    sections?: ServiceSection[];
};

/**
 * Services of Radient Housing Limited. Shown in the "Our Services" section
 * of the home page; services with a slug also get their own page.
 * To give another service a page: add a slug, an intro and items (or sections).
 */
export const SERVICES: Service[] = [
    {
        icon: DraftingCompass,
        title: 'Architectural & Engineering',
        slug: 'architectural-engineering',
        intro: 'From the first sketch to the final drawings, our architects and engineers design buildings that are safe, practical and beautiful. We plan every project around your land, your budget and the way you want to live or work.',
        items: [
            {
                icon: MapIcon,
                title: 'Architectural Planning',
                text: 'We study your land, needs and budget and turn them into a clear building plan that meets RAJUK and local building rules.',
            },
            {
                icon: House,
                title: 'Residential Building Design',
                text: 'Comfortable, well-lit homes with smart room layouts, good airflow and efficient use of every square foot.',
            },
            {
                icon: Building2,
                title: 'Commercial Building Design',
                text: 'Offices, shops and mixed-use buildings designed for easy movement of people, strong branding and long-term value.',
            },
            {
                icon: Building,
                title: 'Apartment Building Design',
                text: 'Multi-storey apartment buildings with practical unit plans, parking, lifts, stairs and shared spaces planned together.',
            },
            {
                icon: Gem,
                title: 'Duplex & Luxury House Design',
                text: 'Elegant duplexes and luxury homes with open living areas, premium finishes and spaces made around your lifestyle.',
            },
            {
                icon: Trees,
                title: 'Landscape Design',
                text: 'Gardens, rooftops, courtyards and walkways that add greenery, shade and a welcoming look to your property.',
            },
            {
                icon: Layers,
                title: 'Elevation Design',
                text: 'Modern, eye-catching front elevations that give your building a strong identity while staying practical to build.',
            },
            {
                icon: Box,
                title: '3D Architectural Visualization',
                text: 'Realistic 3D views and walkthroughs so you can see your building, inside and out, before construction begins.',
            },
            {
                icon: Hammer,
                title: 'Renovation & Remodeling Design',
                text: 'Fresh designs for existing homes and offices: new layouts, extensions and upgrades that give old spaces new life.',
            },
            {
                icon: LayoutGrid,
                title: 'Master Plan Design',
                text: 'Long-term plans for housing projects and large sites, organising buildings, roads, open spaces and utilities.',
            },
            {
                icon: MapPinned,
                title: 'Site Planning & Layout Design',
                text: 'The best position for buildings, access roads, parking and green areas on your land, based on a careful site study.',
            },
        ],
    },
    {
        icon: HardHat,
        title: 'Private & Government Construction Consulting',
        slug: 'construction-consulting',
        intro: 'We provide comprehensive Private and Government Construction Consulting services, offering professional solutions for residential, commercial, industrial and public infrastructure development projects. Our expertise includes project planning, feasibility studies, tender and procurement consultancy, cost estimation, BOQ preparation, engineering design coordination, construction supervision, quality control, contract administration and regulatory approval assistance. We are committed to ensuring project efficiency, transparency, quality, safety and cost-effectiveness from project inception to completion.',
        sections: [
            {
                title: 'Private Construction Consultancy',
                items: [
                    {
                        icon: House,
                        title: 'Residential Construction Consultancy',
                    },
                    {
                        icon: Building2,
                        title: 'Commercial Building Consultancy',
                    },
                    { icon: Building, title: 'Apartment Project Consultancy' },
                    {
                        icon: Factory,
                        title: 'Industrial Construction Consultancy',
                    },
                    {
                        icon: Briefcase,
                        title: 'Office & Corporate Building Consultancy',
                    },
                    {
                        icon: ShoppingBag,
                        title: 'Shopping Mall & Market Consultancy',
                    },
                    {
                        icon: Hospital,
                        title: 'Hospital & Healthcare Project Consultancy',
                    },
                    {
                        icon: GraduationCap,
                        title: 'Educational Institution Consultancy',
                    },
                    {
                        icon: Warehouse,
                        title: 'Warehouse & Factory Consultancy',
                    },
                ],
            },
            {
                title: 'Government Construction Consultancy',
                items: [
                    {
                        icon: Landmark,
                        title: 'Government Building Project Consultancy',
                    },
                    {
                        icon: Construction,
                        title: 'Public Infrastructure Consultancy',
                    },
                    {
                        icon: Route,
                        title: 'Road & Highway Project Consultancy',
                    },
                    {
                        icon: Milestone,
                        title: 'Bridge & Culvert Project Consultancy',
                    },
                    {
                        icon: HousePlus,
                        title: 'Government Housing Project Consultancy',
                    },
                    {
                        icon: School,
                        title: 'School & College Construction Consultancy',
                    },
                    {
                        icon: Stethoscope,
                        title: 'Hospital & Medical College Project Consultancy',
                    },
                    {
                        icon: PlugZap,
                        title: 'Public Utility Project Consultancy',
                    },
                    {
                        icon: Droplets,
                        title: 'Drainage & Sewerage Project Consultancy',
                    },
                    {
                        icon: LayoutGrid,
                        title: 'Municipal Development Consultancy',
                    },
                ],
            },
        ],
    },
    {
        icon: Sofa,
        title: 'Home Interior & Design',
        slug: 'home-interior-design',
        intro: 'We design interiors that feel like home: comfortable, practical and beautiful. From a single room to a complete apartment, our designers plan the layout, colours, lighting, furniture and finishing details around your taste, your space and your budget.',
        items: [
            {
                icon: Sofa,
                title: 'Living Room Interior Design',
                text: 'Welcoming living rooms with smart furniture layouts, comfortable seating and a style that suits how your family relaxes and entertains.',
            },
            {
                icon: BedDouble,
                title: 'Bedroom Interior Design',
                text: 'Calm, restful bedrooms with built-in wardrobes, good storage, soft lighting and colours that help you unwind.',
            },
            {
                icon: CookingPot,
                title: 'Kitchen Interior Design',
                text: 'Modern, easy-to-clean kitchens with efficient cabinet layouts, durable countertops and plenty of storage.',
            },
            {
                icon: UtensilsCrossed,
                title: 'Dining Room Interior Design',
                text: 'Dining spaces sized for your family and guests, with the right table, lighting and decor for everyday meals and special occasions.',
            },
            {
                icon: Bath,
                title: 'Bathroom & Washroom Interior Design',
                text: 'Clean, functional bathrooms with quality fittings, waterproof finishes, smart storage and a fresh, modern look.',
            },
            {
                icon: LampCeiling,
                title: 'Ceiling & Lighting Design',
                text: 'False ceilings, cove lighting and light fittings planned together to create the right mood in every room.',
            },
            {
                icon: PaintRoller,
                title: 'Wall & Floor Decoration',
                text: 'Paint, wallpaper, wall panels, tiles and flooring chosen to match your style and stand up to daily use.',
            },
            {
                icon: Armchair,
                title: 'Custom Furniture Design',
                text: 'Furniture made to measure for your space, from TV units and wardrobes to sofas, beds and study tables.',
            },
            {
                icon: House,
                title: 'Full Home Interior Design',
                text: 'A complete, coordinated design for your whole home, handled by one team from concept to handover.',
            },
            {
                icon: Box,
                title: '3D Interior Visualization & Design',
                text: 'Realistic 3D views of your rooms so you can see colours, furniture and lighting before any work starts.',
            },
            {
                icon: Flower2,
                title: 'Home Decoration & Accessories',
                text: 'Curtains, rugs, artwork, plants and accessories that add the finishing touch and personality to your home.',
            },
            {
                icon: Hammer,
                title: 'Interior Renovation & Remodeling',
                text: 'Give an older home a fresh new look with updated layouts, finishes, fittings and furniture.',
            },
        ],
    },
    {
        icon: Truck,
        title: 'Construction Material Supply',
        slug: 'construction-material-supply',
        intro: 'We supply quality construction materials for homes, apartments, commercial buildings and public projects. From cement and steel to finishing materials and machinery, we source from trusted brands and manufacturers and deliver to your site on time, at fair prices.',
        items: [
            {
                icon: Package,
                title: 'Cement Supply',
                text: 'Quality cement from trusted brands for foundations, structures, plastering and finishing work.',
            },
            {
                icon: Columns3,
                title: 'Steel & Rod Supply',
                text: 'Deformed bars and structural steel of the right grade and size, as specified in your structural design.',
            },
            {
                icon: Mountain,
                title: 'Sand, Stone & Aggregate Supply',
                text: 'Sylhet sand, local sand, stone chips and other aggregates, screened and delivered in the quantity you need.',
            },
            {
                icon: BrickWall,
                title: 'Brick & Block Supply',
                text: 'First-class bricks, concrete blocks and hollow blocks for strong, well-finished walls.',
            },
            {
                icon: ShowerHead,
                title: 'Plumbing & Sanitary Materials Supply',
                text: 'Pipes, fittings, valves, water tanks and sanitary fixtures for kitchens, bathrooms and the whole building.',
            },
            {
                icon: Cable,
                title: 'Electrical Materials Supply',
                text: 'Cables, wires, switches, sockets, distribution boards and light fittings from reliable brands.',
            },
            {
                icon: Grid2x2,
                title: 'Tiles, Marble & Flooring Materials Supply',
                text: 'Floor and wall tiles, marble, granite and other flooring materials in a wide range of styles.',
            },
            {
                icon: PaintBucket,
                title: 'Paint, Putty & Chemical Materials Supply',
                text: 'Interior and exterior paint, putty, primers, waterproofing and other construction chemicals.',
            },
            {
                icon: DoorOpen,
                title: 'Glass, Aluminum & Door-Window Materials Supply',
                text: 'Glass, aluminium sections, thai aluminium frames, doors, windows and their fittings.',
            },
            {
                icon: Lamp,
                title: 'Interior & Decoration Materials Supply',
                text: 'Boards, laminates, wall panels, wallpaper and decorative materials for modern interiors.',
            },
            {
                icon: PanelTop,
                title: 'Roofing & Ceiling Materials Supply',
                text: 'Roofing sheets, false ceiling boards, gypsum and insulation materials for roofs and ceilings.',
            },
            {
                icon: Wrench,
                title: 'Construction Hardware & Accessories Supply',
                text: 'Nails, bolts, binding wire, tools, locks, hinges and all the small items every site needs.',
            },
            {
                icon: Cylinder,
                title: 'Ready-Mix Concrete & Precast Materials Supply',
                text: 'Ready-mix concrete and precast items such as pipes, slabs and kerbs for faster, consistent work.',
            },
            {
                icon: FireExtinguisher,
                title: 'Fire Safety & HVAC Materials Supply',
                text: 'Fire extinguishers, alarms, sprinkler materials and air-conditioning and ventilation supplies.',
            },
            {
                icon: Forklift,
                title: 'Construction Equipment & Machinery Supply',
                text: 'Mixers, vibrators, scaffolding, lifting equipment and other machinery for sale or rent.',
            },
            {
                icon: Truck,
                title: 'Material Procurement, Transportation & Delivery',
                text: 'We source, compare, buy and transport materials for you, and deliver them to your site on schedule.',
            },
        ],
    },
    { icon: Megaphone, title: 'Digital Marketing' },
    {
        icon: Calculator,
        title: 'Project Estimate & Profile',
        slug: 'project-estimate-profile',
        intro: 'Before a housing project starts, you need to know what it will cost, how long it will take and whether it will pay off. We prepare detailed cost estimates, BOQs, budgets and timelines, and turn them into professional project and company profiles you can show to landowners, buyers, banks and investors.',
        items: [
            {
                icon: SearchCheck,
                title: 'Site Survey & Feasibility Study',
                text: 'We study the land, location, road access, soil and RAJUK rules (FAR, setbacks, height) to see what can be built and whether the project is viable.',
            },
            {
                icon: Calculator,
                title: 'Construction Cost Estimate',
                text: 'A detailed estimate of the full building cost: piling, foundation, structure, brickwork, finishing, electrical, plumbing, lifts and generators.',
            },
            {
                icon: ClipboardList,
                title: 'BOQ (Bill of Quantities) Preparation',
                text: 'An item-by-item list of every work and material with quantities and rates, ready for tenders, contractors and cost control.',
            },
            {
                icon: FileSpreadsheet,
                title: 'Material Quantity & Rate Analysis',
                text: 'Exact quantities of cement, rod, sand, brick, tiles and more, priced at current Dhaka market rates.',
            },
            {
                icon: Banknote,
                title: 'Project Budget & Cash Flow Planning',
                text: 'A month-by-month budget showing when money is needed and where it comes from: own funds, share instalments or bank loans.',
            },
            {
                icon: CalendarClock,
                title: 'Construction Schedule & Timeline',
                text: 'A clear work plan from approval and piling to handover, with milestones linked to payment and instalment dates.',
            },
            {
                icon: TrendingUp,
                title: 'Sales Price & Profitability Analysis',
                text: 'Cost per square foot, suggested flat and share prices, expected sales income and profit, so you can price with confidence.',
            },
            {
                icon: ShieldCheck,
                title: 'Risk Assessment & Cost Control',
                text: 'We identify risks such as price rises and delays, add contingencies and track actual spending against the estimate.',
            },
            {
                icon: FileText,
                title: 'Project Profile Preparation',
                text: 'A complete project profile: location, plot and building details, floor plans, flat sizes, features, prices and payment schedule.',
            },
            {
                icon: BookOpen,
                title: 'Company Profile Design',
                text: 'A professional company profile showing your history, management, RAJUK and REHAB credentials, completed and ongoing projects.',
            },
            {
                icon: Landmark,
                title: 'Bank Loan & Investor Proposal',
                text: 'Project proposals with cost, cash flow and return figures in the format banks and investors expect.',
            },
            {
                icon: Presentation,
                title: 'Brochure & Presentation Materials',
                text: 'Brochures, sales presentations and landowner proposals that explain your project clearly and win trust.',
            },
        ],
    },
    { icon: Zap, title: 'Structural & Electrical Design' },
];

/** Finds a service by its slug (used by the service page). */
export function findService(slug: string): Service | undefined {
    return SERVICES.find((service) => service.slug === slug);
}
