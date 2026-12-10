import { Head, Link } from '@inertiajs/react';
import { ExternalLink, Pencil, Plus, UserRound } from 'lucide-react';
import { DeleteButton } from '@/components/admin/delete-button';
import { PageHeader } from '@/components/admin/page-header';
import { Button } from '@/components/ui/button';
import { management } from '@/routes';
import admin from '@/routes/admin';

type Row = {
    id: number;
    name: string;
    role: string;
    photo_url: string | null;
    phone: string | null;
    email: string | null;
    sort_order: number;
};

type Props = {
    /** Extra Directors, shown in the board cards after the top 3 positions */
    directors: Row[];
    /** Staff (engineers etc.), shown in "Our Team" with their contact details */
    employees: Row[];
};

/**
 * Admin list of the people on the Management page ( /admin/team ).
 * The Chairman, Vice Chairman, Managing Director and Deputy Managing
 * Director are fixed on the page and are not listed here.
 */
export default function AdminTeamIndex({ directors, employees }: Props) {
    return (
        <>
            <Head title="Team" />

            <div className="flex flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Team"
                    description="Directors and employees shown on the Management page. The Chairman and the top 3 positions are fixed and not listed here."
                    actions={
                        <Button asChild variant="outline">
                            <a
                                href={management.url()}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <ExternalLink className="size-4" /> View page
                            </a>
                        </Button>
                    }
                />

                <TeamTable
                    title="Directors"
                    description="Shown in the Board of Directors cards, after the Deputy Managing Director."
                    group="director"
                    addLabel="Add director"
                    rows={directors}
                />
                <TeamTable
                    title="Employees"
                    description="Engineers and other staff, shown in the “Our Team” section with their phone, WhatsApp, email and social links."
                    group="employee"
                    addLabel="Add employee"
                    rows={employees}
                />
            </div>
        </>
    );
}

/** One group's table with its own "Add" button. */
function TeamTable({
    title,
    description,
    group,
    addLabel,
    rows,
}: {
    title: string;
    description: string;
    group: 'director' | 'employee';
    addLabel: string;
    rows: Row[];
}) {
    return (
        <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <p className="text-sm text-muted-foreground">
                        {description}
                    </p>
                </div>
                <Button asChild>
                    <Link href={admin.team.create({ query: { group } })}>
                        <Plus className="size-4" /> {addLabel}
                    </Link>
                </Button>
            </div>

            <div className="overflow-x-auto rounded-xl border bg-card">
                <table className="w-full text-sm">
                    <thead className="border-b bg-muted/50 text-left text-xs text-muted-foreground uppercase">
                        <tr>
                            <th className="p-3">Order</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Contact</th>
                            <th className="p-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {rows.length === 0 && (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="p-8 text-center text-muted-foreground"
                                >
                                    Nobody here yet. Click “{addLabel}” to add
                                    the first one.
                                </td>
                            </tr>
                        )}
                        {rows.map((member) => (
                            <tr key={member.id} className="hover:bg-muted/30">
                                <td className="p-3 text-muted-foreground">
                                    {member.sort_order}
                                </td>
                                <td className="p-3">
                                    <div className="flex items-center gap-3">
                                        {member.photo_url ? (
                                            <img
                                                src={member.photo_url}
                                                alt=""
                                                className="size-12 shrink-0 rounded-full object-cover object-top"
                                            />
                                        ) : (
                                            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted">
                                                <UserRound className="size-6 text-muted-foreground" />
                                            </span>
                                        )}
                                        <div className="min-w-0">
                                            <Link
                                                href={admin.team.edit(
                                                    member.id,
                                                )}
                                                className="block truncate font-medium hover:underline"
                                            >
                                                {member.name}
                                            </Link>
                                            <p className="text-xs text-muted-foreground">
                                                {member.role}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-3 text-xs text-muted-foreground">
                                    <div>{member.phone ?? '—'}</div>
                                    {member.email && <div>{member.email}</div>}
                                </td>
                                <td className="p-3">
                                    <div className="flex justify-end gap-1">
                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="icon"
                                            aria-label="Edit"
                                        >
                                            <Link
                                                href={admin.team.edit(
                                                    member.id,
                                                )}
                                            >
                                                <Pencil className="size-4" />
                                            </Link>
                                        </Button>
                                        <DeleteButton
                                            url={admin.team.destroy.url(
                                                member.id,
                                            )}
                                            itemName={member.name}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

AdminTeamIndex.layout = {
    breadcrumbs: [{ title: 'Team', href: admin.team.index() }],
};
