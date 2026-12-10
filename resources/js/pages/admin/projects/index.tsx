import { Head, Link } from '@inertiajs/react';
import { ExternalLink, Pencil, Plus } from 'lucide-react';
import { DeleteButton } from '@/components/admin/delete-button';
import { PageHeader } from '@/components/admin/page-header';
import { Button } from '@/components/ui/button';
import { PROJECT_STATUSES } from '@/lib/projects';
import type { ProjectStatus } from '@/lib/projects';
import { cn } from '@/lib/utils';
import admin from '@/routes/admin';
import { show } from '@/routes/projects';

type Row = {
    id: number;
    slug: string;
    name: string;
    status: ProjectStatus;
    type: string;
    location: string;
    cover_url: string;
    sort_order: number;
};

type Props = {
    /** All projects, in the order the website shows them */
    projects: Row[];
};

/**
 * Admin list of Radient Housing's own projects ( /admin/projects ).
 * The website shows them in this order; the home page "Our Projects"
 * section shows the first three.
 */
export default function AdminProjectsIndex({ projects }: Props) {
    return (
        <>
            <Head title="Projects" />

            <div className="flex flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title="Projects"
                    description="Your own projects, shown under “Our Projects” on the website. The home page shows the first three."
                    actions={
                        <Button asChild>
                            <Link href={admin.projects.create()}>
                                <Plus className="size-4" /> Add project
                            </Link>
                        </Button>
                    }
                />

                <div className="overflow-x-auto rounded-xl border bg-card">
                    <table className="w-full text-sm">
                        <thead className="border-b bg-muted/50 text-left text-xs text-muted-foreground uppercase">
                            <tr>
                                <th className="p-3">Order</th>
                                <th className="p-3">Project</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {projects.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="p-8 text-center text-muted-foreground"
                                    >
                                        No projects yet. Click “Add project” to
                                        add the first one.
                                    </td>
                                </tr>
                            )}
                            {projects.map((project) => (
                                <tr
                                    key={project.id}
                                    className="hover:bg-muted/30"
                                >
                                    <td className="p-3 text-muted-foreground">
                                        {project.sort_order}
                                    </td>
                                    <td className="p-3">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={project.cover_url}
                                                alt=""
                                                className="size-12 shrink-0 rounded-lg object-cover"
                                            />
                                            <div className="min-w-0">
                                                <Link
                                                    href={admin.projects.edit(
                                                        project.slug,
                                                    )}
                                                    className="block truncate font-medium hover:underline"
                                                >
                                                    {project.name}
                                                </Link>
                                                <p className="text-xs text-muted-foreground">
                                                    {project.type} ·{' '}
                                                    {project.location}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3">
                                        <span
                                            className={cn(
                                                'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
                                                PROJECT_STATUSES[project.status]
                                                    .badge,
                                            )}
                                        >
                                            {
                                                PROJECT_STATUSES[project.status]
                                                    .label
                                            }
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <div className="flex justify-end gap-1">
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="icon"
                                                aria-label="View on website"
                                            >
                                                <a
                                                    href={show.url(
                                                        project.slug,
                                                    )}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    <ExternalLink className="size-4" />
                                                </a>
                                            </Button>
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="icon"
                                                aria-label="Edit"
                                            >
                                                <Link
                                                    href={admin.projects.edit(
                                                        project.slug,
                                                    )}
                                                >
                                                    <Pencil className="size-4" />
                                                </Link>
                                            </Button>
                                            <DeleteButton
                                                url={admin.projects.destroy.url(
                                                    project.slug,
                                                )}
                                                itemName={project.name}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

AdminProjectsIndex.layout = {
    breadcrumbs: [{ title: 'Projects', href: admin.projects.index() }],
};
