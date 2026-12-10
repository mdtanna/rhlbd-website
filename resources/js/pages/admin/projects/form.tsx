import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ExternalLink,
    ImagePlus,
    Plus,
    Save,
    X,
} from 'lucide-react';
import { useMemo } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { DeleteButton } from '@/components/admin/delete-button';
import { FormField } from '@/components/admin/form-field';
import { PageHeader } from '@/components/admin/page-header';
import { Card } from '@/components/property-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';
import { show } from '@/routes/projects';
import type { Option } from '@/types';

type LabelValue = { label: string; value: string };

/** A project being edited (sent by Admin\ProjectController::edit). */
type ExistingProject = {
    id: number;
    slug: string;
    name: string;
    status: string;
    type: string;
    location: string;
    summary: string | null;
    description: string | null;
    sort_order: number;
    strength: string | null;
    map_location: string | null;
    video_url: string | null;
    share_details: LabelValue[];
    amenities: LabelValue[];
    materials: string[];
    utilities: string[];
    cover_url: string;
    gallery: { path: string; url: string }[];
    floor_plans: { title: string; image: string; url: string }[];
} & Record<FactField, string | null>;

type Props = {
    statuses: Option[];
    project?: ExistingProject;
    /** Suggested display order for a new project (end of the list) */
    nextSortOrder?: number;
};

/**
 * The "Key facts" fields: plain text, written exactly as the client gives
 * them. Same list as App\Models\Project::FACT_FIELDS.
 */
const FACTS = [
    { field: 'land_area', label: 'Land area', placeholder: '30 Katha' },
    { field: 'floors', label: 'Floors', placeholder: 'B+G+13 (15 storied)' },
    {
        field: 'apartment_size',
        label: 'Apartment size',
        placeholder: '2500 sft (approx.)',
    },
    { field: 'apartments', label: 'Number of apartments', placeholder: '78' },
    { field: 'plot', label: 'Plot no.', placeholder: '77, 78, 79' },
    {
        field: 'nearby',
        label: 'Nearby',
        placeholder: 'Near Bashundhara Medical College',
    },
    { field: 'orientation', label: 'Orientation', placeholder: 'North & East' },
    { field: 'rooms', label: 'Room details', placeholder: '4 Bedrooms, …' },
    { field: 'balconies', label: 'Balconies', placeholder: '3' },
    {
        field: 'registration',
        label: 'Registration',
        placeholder: 'January 2027 (tentative)',
    },
    {
        field: 'construction_start',
        label: 'Construction start',
        placeholder: 'June 2027 (tentative)',
    },
    { field: 'handover', label: 'Handover', placeholder: 'December 2031' },
] as const;

type FactField = (typeof FACTS)[number]['field'];

/** A floor plan row: an existing drawing (image + url) or a new upload (file). */
type FloorPlanRow = {
    title: string;
    image?: string;
    url?: string;
    file?: File;
};

/**
 * Admin add / edit page for a project
 * ( /admin/projects/create  and  /admin/projects/{slug}/edit ).
 *
 * Every field except name, status, type, location and the cover photo is
 * optional: on the website a row or section only appears once it is filled in.
 */
export default function AdminProjectForm({
    statuses,
    project,
    nextSortOrder,
}: Props) {
    const isEdit = project !== undefined;

    const form = useForm({
        name: project?.name ?? '',
        status: project?.status ?? 'upcoming',
        type: project?.type ?? 'Residential',
        location: project?.location ?? '',
        summary: project?.summary ?? '',
        description: project?.description ?? '',
        sort_order: String(project?.sort_order ?? nextSortOrder ?? 1),
        ...(Object.fromEntries(
            FACTS.map(({ field }) => [field, project?.[field] ?? '']),
        ) as Record<FactField, string>),
        share_details: project?.share_details ?? ([] as LabelValue[]),
        amenities: project?.amenities ?? ([] as LabelValue[]),
        // Simple lists are edited as one item per line
        materials: (project?.materials ?? []).join('\n'),
        strength: project?.strength ?? '',
        utilities: (project?.utilities ?? []).join('\n'),
        map_location: project?.map_location ?? '',
        video_url: project?.video_url ?? '',
        cover: null as File | null,
        gallery: (project?.gallery ?? []).map((photo) => photo.path), // kept
        new_gallery: [] as File[],
        floor_plans: (project?.floor_plans ?? []) as FloorPlanRow[],
    });

    // Preview URLs for newly picked photos (made in the browser, uploaded on save)
    const coverPreview = useMemo(
        () => (form.data.cover ? URL.createObjectURL(form.data.cover) : null),
        [form.data.cover],
    );
    const newGalleryPreviews = useMemo(
        () => form.data.new_gallery.map((file) => URL.createObjectURL(file)),
        [form.data.new_gallery],
    );
    const floorPlanPreviews = useMemo(
        () =>
            form.data.floor_plans.map((plan) =>
                plan.file ? URL.createObjectURL(plan.file) : (plan.url ?? ''),
            ),
        [form.data.floor_plans],
    );

    const keptGallery = (project?.gallery ?? []).filter((photo) =>
        form.data.gallery.includes(photo.path),
    );

    const submit = (event: FormEvent) => {
        event.preventDefault();

        form.transform((data) => {
            const lines = (text: string) =>
                text
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean);

            const payload = {
                ...data,
                materials: lines(data.materials),
                utilities: lines(data.utilities),
                // The server only needs the title + the kept path or the new file
                floor_plans: data.floor_plans.map(({ title, image, file }) =>
                    file ? { title, file } : { title, image },
                ),
            };

            // File uploads need multipart POST; "_method: put" tells Laravel it is an update
            return isEdit ? { ...payload, _method: 'put' } : payload;
        });

        if (isEdit) {
            form.post(admin.projects.update.url(project.slug), {
                forceFormData: true,
                preserveScroll: true,
                // The photos are saved now: show them as existing ones, so
                // saving again doesn't upload them a second time
                onSuccess: (page) => {
                    const saved = (page.props as unknown as Props).project;

                    if (saved) {
                        form.setData((data) => ({
                            ...data,
                            cover: null,
                            gallery: saved.gallery.map((photo) => photo.path),
                            new_gallery: [],
                            floor_plans: saved.floor_plans,
                        }));
                    }
                },
            });
        } else {
            form.post(admin.projects.store.url(), { forceFormData: true });
        }
    };

    /* ── Small helpers to keep the JSX readable ───────────────────────── */

    /** Props for a text <Input> / <Textarea> bound to a form field. */
    const bind = (field: keyof typeof form.data) => ({
        id: field,
        value: form.data[field] as string,
        onChange: (
            e: ChangeEvent<
                HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
            >,
        ) => form.setData(field, e.target.value as never),
        'aria-invalid': !!form.errors[field as keyof typeof form.errors],
    });

    // Errors for list fields come back as "gallery.0", "amenities.1.label"... show the first one
    const firstErrorStartingWith = (prefix: string) =>
        Object.entries(form.errors).find(([key]) =>
            key.startsWith(prefix),
        )?.[1];

    const pickFiles = (e: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        e.target.value = ''; // allow picking the same file again

        return files;
    };

    return (
        <>
            <Head title={isEdit ? `Edit ${project.name}` : 'Add project'} />

            <form onSubmit={submit} className="flex flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title={isEdit ? 'Edit project' : 'Add project'}
                    description={
                        isEdit
                            ? project.name
                            : 'Fill in the main details and add a cover photo. Everything else is optional and can be added later.'
                    }
                    actions={
                        <>
                            <Button asChild variant="outline">
                                <Link href={admin.projects.index()}>
                                    <ArrowLeft className="size-4" /> Back
                                </Link>
                            </Button>
                            {isEdit && (
                                <Button asChild variant="outline">
                                    <a
                                        href={show.url(project.slug)}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <ExternalLink className="size-4" /> View
                                    </a>
                                </Button>
                            )}
                            <Button type="submit" disabled={form.processing}>
                                {form.processing ? (
                                    <Spinner />
                                ) : (
                                    <Save className="size-4" />
                                )}{' '}
                                Save
                            </Button>
                        </>
                    }
                />

                <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
                    {/* ───────────── Left column ───────────── */}
                    <div className="flex flex-col gap-6">
                        <Card title="Basic information">
                            <FormField
                                id="name"
                                label="Project name"
                                error={form.errors.name}
                                className="sm:col-span-2"
                            >
                                <Input
                                    {...bind('name')}
                                    placeholder="e.g. Friend's Park"
                                    required
                                />
                            </FormField>
                            <FormField
                                id="location"
                                label="Location"
                                error={form.errors.location}
                                className="sm:col-span-2"
                            >
                                <Input
                                    {...bind('location')}
                                    placeholder="Road 69, Bashundhara R/A, Dhaka"
                                    required
                                />
                            </FormField>
                            <FormField
                                id="type"
                                label="Project type"
                                error={form.errors.type}
                            >
                                <Input
                                    {...bind('type')}
                                    placeholder="Residential / Commercial"
                                    required
                                />
                            </FormField>
                            <FormField
                                id="summary"
                                label="Short summary"
                                error={form.errors.summary}
                                hint="Optional. One or two sentences, shown on the project card."
                                className="sm:col-span-2"
                            >
                                <Textarea {...bind('summary')} rows={2} />
                            </FormField>
                        </Card>

                        <Card
                            title="Key facts"
                            description="All optional. Write them the way you want them shown; empty ones are hidden on the website."
                        >
                            {FACTS.map(({ field, label, placeholder }) => (
                                <FormField
                                    key={field}
                                    id={field}
                                    label={label}
                                    error={form.errors[field]}
                                >
                                    <Input
                                        {...bind(field)}
                                        placeholder={placeholder}
                                    />
                                </FormField>
                            ))}
                        </Card>

                        <Card title="About the project">
                            <FormField
                                id="description"
                                label="Description"
                                error={form.errors.description}
                                hint="Optional. Leave an empty line between paragraphs."
                                className="sm:col-span-2"
                            >
                                <Textarea {...bind('description')} rows={6} />
                            </FormField>
                        </Card>

                        <LabelValueRows
                            title="Share & payment details"
                            description='Optional. e.g. "Price per share" → "Tk 50,00,000 (50 Lac)".'
                            rows={form.data.share_details}
                            onChange={(rows) =>
                                form.setData('share_details', rows)
                            }
                            labelPlaceholder="Price per share"
                            valuePlaceholder="Tk 50,00,000 (50 Lac)"
                            addLabel="Add row"
                            error={firstErrorStartingWith('share_details')}
                        />

                        <LabelValueRows
                            title="Features & amenities"
                            description='Optional. e.g. "Elevator" → "Mitsubishi or equivalent".'
                            rows={form.data.amenities}
                            onChange={(rows) => form.setData('amenities', rows)}
                            labelPlaceholder="Elevator"
                            valuePlaceholder="Mitsubishi or equivalent"
                            addLabel="Add amenity"
                            error={firstErrorStartingWith('amenities')}
                        />

                        <Card title="Construction materials & utilities">
                            <FormField
                                id="materials"
                                label="Construction materials"
                                error={firstErrorStartingWith('materials')}
                                hint="Optional. One per line."
                            >
                                <Textarea
                                    {...bind('materials')}
                                    rows={5}
                                    placeholder={
                                        'Imported stone chips\n1st class machine made bricks'
                                    }
                                />
                            </FormField>
                            <FormField
                                id="utilities"
                                label="Utilities"
                                error={firstErrorStartingWith('utilities')}
                                hint="Optional. One per line."
                            >
                                <Textarea
                                    {...bind('utilities')}
                                    rows={5}
                                    placeholder={
                                        'Electricity supply\nWater supply'
                                    }
                                />
                            </FormField>
                            <FormField
                                id="strength"
                                label="Structural strength"
                                error={form.errors.strength}
                                className="sm:col-span-2"
                            >
                                <Input
                                    {...bind('strength')}
                                    placeholder="As per design requirements"
                                />
                            </FormField>
                        </Card>

                        <Card
                            title="Floor plans"
                            description="Optional. Drawings of each floor with a title. JPG/PNG/WebP, max 5 MB each."
                            single
                        >
                            {form.data.floor_plans.map((plan, index) => (
                                <div
                                    key={plan.image ?? floorPlanPreviews[index]}
                                    className="flex items-center gap-3"
                                >
                                    <img
                                        src={floorPlanPreviews[index]}
                                        alt=""
                                        className="size-16 shrink-0 rounded-lg border object-cover"
                                    />
                                    <Input
                                        aria-label="Floor plan title"
                                        placeholder="e.g. Ground floor plan"
                                        value={plan.title}
                                        onChange={(e) =>
                                            form.setData(
                                                'floor_plans',
                                                form.data.floor_plans.map(
                                                    (row, i) =>
                                                        i === index
                                                            ? {
                                                                  ...row,
                                                                  title: e
                                                                      .target
                                                                      .value,
                                                              }
                                                            : row,
                                                ),
                                            )
                                        }
                                        required
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        aria-label="Remove floor plan"
                                        onClick={() =>
                                            form.setData(
                                                'floor_plans',
                                                form.data.floor_plans.filter(
                                                    (_, i) => i !== index,
                                                ),
                                            )
                                        }
                                    >
                                        <X className="size-4" />
                                    </Button>
                                </div>
                            ))}
                            <p className="text-sm text-destructive">
                                {firstErrorStartingWith('floor_plans')}
                            </p>
                            <Button
                                asChild
                                variant="outline"
                                className="self-start"
                            >
                                <label className="cursor-pointer">
                                    <Plus className="size-4" /> Add floor plan
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        multiple
                                        className="hidden"
                                        onChange={(e) =>
                                            form.setData('floor_plans', [
                                                ...form.data.floor_plans,
                                                ...pickFiles(e).map((file) => ({
                                                    title: '',
                                                    file,
                                                })),
                                            ])
                                        }
                                    />
                                </label>
                            </Button>
                        </Card>

                        <Card title="Location map & video">
                            <FormField
                                id="map_location"
                                label="Map location"
                                error={form.errors.map_location}
                                hint='Optional. An address, or "latitude,longitude" for an exact pin.'
                            >
                                <Input
                                    {...bind('map_location')}
                                    placeholder="23.8156,90.4316"
                                />
                            </FormField>
                            <FormField
                                id="video_url"
                                label="YouTube video link"
                                error={form.errors.video_url}
                                hint="Optional. Shown in the Project video section."
                            >
                                <Input
                                    {...bind('video_url')}
                                    type="url"
                                    placeholder="https://www.youtube.com/watch?v=…"
                                />
                            </FormField>
                        </Card>
                    </div>

                    {/* ───────────── Right column ───────────── */}
                    <div className="flex flex-col gap-6">
                        <Card title="Publishing" single>
                            <FormField
                                id="status"
                                label="Status"
                                error={form.errors.status}
                                hint="Decides the tab it appears under on the Projects page."
                            >
                                <NativeSelect {...bind('status')}>
                                    {statuses.map((o) => (
                                        <option key={o.value} value={o.value}>
                                            {o.label}
                                        </option>
                                    ))}
                                </NativeSelect>
                            </FormField>
                            <FormField
                                id="sort_order"
                                label="Display order"
                                error={form.errors.sort_order}
                                hint="Lower numbers come first. The home page shows the first three."
                            >
                                <Input
                                    {...bind('sort_order')}
                                    type="number"
                                    min={0}
                                />
                            </FormField>
                        </Card>

                        <Card
                            title="Cover photo"
                            description="Shown on the project card and at the top of its page. JPG/PNG/WebP, max 5 MB."
                            single
                        >
                            {(coverPreview ?? project?.cover_url) && (
                                <img
                                    src={coverPreview ?? project?.cover_url}
                                    alt=""
                                    className="aspect-[4/3] w-full rounded-lg object-cover"
                                />
                            )}
                            <Button asChild variant="outline">
                                <label className="cursor-pointer">
                                    <ImagePlus className="size-4" />
                                    {coverPreview || project
                                        ? 'Change photo'
                                        : 'Choose photo'}
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="hidden"
                                        onChange={(e) =>
                                            form.setData(
                                                'cover',
                                                pickFiles(e)[0] ?? null,
                                            )
                                        }
                                    />
                                </label>
                            </Button>
                            <p className="text-sm text-destructive">
                                {form.errors.cover}
                            </p>
                        </Card>

                        <Card
                            title="Gallery"
                            description="Optional. More photos for the Gallery section. JPG/PNG/WebP, max 5 MB each."
                            single
                        >
                            <div className="grid grid-cols-3 gap-2">
                                {keptGallery.map((photo) => (
                                    <Thumb
                                        key={photo.path}
                                        src={photo.url}
                                        onRemove={() =>
                                            form.setData(
                                                'gallery',
                                                form.data.gallery.filter(
                                                    (path) =>
                                                        path !== photo.path,
                                                ),
                                            )
                                        }
                                    />
                                ))}
                                {newGalleryPreviews.map((src, index) => (
                                    <Thumb
                                        key={src}
                                        src={src}
                                        label="New"
                                        onRemove={() =>
                                            form.setData(
                                                'new_gallery',
                                                form.data.new_gallery.filter(
                                                    (_, i) => i !== index,
                                                ),
                                            )
                                        }
                                    />
                                ))}
                                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed text-xs text-muted-foreground hover:bg-muted/50">
                                    <ImagePlus className="size-5" />
                                    Add
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        multiple
                                        className="hidden"
                                        onChange={(e) =>
                                            form.setData('new_gallery', [
                                                ...form.data.new_gallery,
                                                ...pickFiles(e),
                                            ])
                                        }
                                    />
                                </label>
                            </div>
                            <p className="text-sm text-destructive">
                                {firstErrorStartingWith('new_gallery')}
                            </p>
                        </Card>

                        {isEdit && (
                            <DeleteButton
                                url={admin.projects.destroy.url(project.slug)}
                                itemName={project.name}
                                withLabel
                            />
                        )}
                    </div>
                </div>
            </form>
        </>
    );
}

/**
 * A list of "label → value" rows with add / remove buttons
 * (used for Share & payment details and Features & amenities).
 */
function LabelValueRows({
    title,
    description,
    rows,
    onChange,
    labelPlaceholder,
    valuePlaceholder,
    addLabel,
    error,
}: {
    title: string;
    description: string;
    rows: LabelValue[];
    onChange: (rows: LabelValue[]) => void;
    labelPlaceholder: string;
    valuePlaceholder: string;
    addLabel: string;
    error?: string;
}) {
    const update = (index: number, key: keyof LabelValue, value: string) =>
        onChange(
            rows.map((row, i) =>
                i === index ? { ...row, [key]: value } : row,
            ),
        );

    return (
        <Card title={title} description={description} single>
            {rows.map((row, index) => (
                <div key={index} className="flex gap-2">
                    <Input
                        aria-label="Label"
                        placeholder={labelPlaceholder}
                        value={row.label}
                        onChange={(e) => update(index, 'label', e.target.value)}
                        className="max-w-56"
                    />
                    <Input
                        aria-label="Value"
                        placeholder={valuePlaceholder}
                        value={row.value}
                        onChange={(e) => update(index, 'value', e.target.value)}
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Remove row"
                        onClick={() =>
                            onChange(rows.filter((_, i) => i !== index))
                        }
                    >
                        <X className="size-4" />
                    </Button>
                </div>
            ))}
            <p className="text-sm text-destructive">{error}</p>
            <Button
                type="button"
                variant="outline"
                className="self-start"
                onClick={() => onChange([...rows, { label: '', value: '' }])}
            >
                <Plus className="size-4" /> {addLabel}
            </Button>
        </Card>
    );
}

/** Photo thumbnail with a remove (×) button. */
function Thumb({
    src,
    label,
    onRemove,
}: {
    src: string;
    label?: string;
    onRemove: () => void;
}) {
    return (
        <div className="group relative aspect-square overflow-hidden rounded-lg">
            <img src={src} alt="" className="size-full object-cover" />
            {label && (
                <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                    {label}
                </span>
            )}
            <button
                type="button"
                onClick={onRemove}
                aria-label="Remove photo"
                className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white opacity-0 transition group-hover:opacity-100 focus:opacity-100"
            >
                <X className="size-3" />
            </button>
        </div>
    );
}

AdminProjectForm.layout = {
    breadcrumbs: [{ title: 'Projects', href: admin.projects.index() }],
};
