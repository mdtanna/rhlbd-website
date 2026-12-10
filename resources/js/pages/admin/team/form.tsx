import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ImagePlus, Save, Trash2, UserRound } from 'lucide-react';
import { useMemo } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { FormField } from '@/components/admin/form-field';
import { PageHeader } from '@/components/admin/page-header';
import { Card } from '@/components/property-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NativeSelect } from '@/components/ui/native-select';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import admin from '@/routes/admin';
import type { Option } from '@/types';

/** A person being edited (sent by Admin\TeamMemberController::edit). */
type ExistingMember = {
    id: number;
    group: string;
    name: string;
    role: string;
    bio: string | null;
    sort_order: number;
    photo_url: string | null;
} & Record<ContactField, string | null>;

type Props = {
    groups: Option[];
    member?: ExistingMember;
    /** Group picked from the list page's "Add director / Add employee" button */
    group?: string;
    /** Suggested display order for a new person (end of the group) */
    nextSortOrder?: number;
};

/** Contact fields, same list as App\Models\TeamMember::CONTACT_FIELDS. */
const CONTACTS = [
    {
        field: 'phone',
        label: 'Mobile number',
        type: 'tel',
        placeholder: '+880 1XXX-XXXXXX',
    },
    {
        field: 'whatsapp',
        label: 'WhatsApp number',
        type: 'tel',
        placeholder: '+880 1XXX-XXXXXX',
    },
    {
        field: 'email',
        label: 'Email',
        type: 'email',
        placeholder: 'name@example.com',
    },
    {
        field: 'facebook_url',
        label: 'Facebook link',
        type: 'url',
        placeholder: 'https://www.facebook.com/…',
    },
    {
        field: 'linkedin_url',
        label: 'LinkedIn link',
        type: 'url',
        placeholder: 'https://www.linkedin.com/in/…',
    },
    {
        field: 'instagram_url',
        label: 'Instagram link',
        type: 'url',
        placeholder: 'https://www.instagram.com/…',
    },
] as const;

type ContactField = (typeof CONTACTS)[number]['field'];

/**
 * Admin add / edit page for a Director or employee
 * ( /admin/team/create  and  /admin/team/{id}/edit ).
 * Only group, name and job title are required; empty fields stay hidden
 * on the website.
 */
export default function AdminTeamForm({
    groups,
    member,
    group,
    nextSortOrder,
}: Props) {
    const isEdit = member !== undefined;

    const form = useForm({
        group: member?.group ?? group ?? 'employee',
        name: member?.name ?? '',
        role: member?.role ?? (group === 'director' ? 'Director' : ''),
        bio: member?.bio ?? '',
        sort_order: String(member?.sort_order ?? nextSortOrder ?? 1),
        ...(Object.fromEntries(
            CONTACTS.map(({ field }) => [field, member?.[field] ?? '']),
        ) as Record<ContactField, string>),
        photo: null as File | null,
        remove_photo: false,
    });

    // Preview of a newly picked photo (made in the browser, uploaded on save)
    const photoPreview = useMemo(
        () => (form.data.photo ? URL.createObjectURL(form.data.photo) : null),
        [form.data.photo],
    );
    const shownPhoto =
        photoPreview ??
        (form.data.remove_photo ? null : (member?.photo_url ?? null));

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (isEdit) {
            // File uploads need multipart POST; "_method: put" tells Laravel it is an update
            form.transform((data) => ({ ...data, _method: 'put' }));
            form.post(admin.team.update.url(member.id), {
                forceFormData: true,
            });
        } else {
            form.post(admin.team.store.url(), { forceFormData: true });
        }
    };

    /** Props for a text <Input> / <Textarea> / <select> bound to a form field. */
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

    const isEmployee = form.data.group === 'employee';

    return (
        <>
            <Head title={isEdit ? `Edit ${member.name}` : 'Add team member'} />

            <form onSubmit={submit} className="flex flex-col gap-6 p-4 md:p-6">
                <PageHeader
                    title={isEdit ? 'Edit team member' : 'Add team member'}
                    description={
                        isEdit
                            ? member.name
                            : 'Name and job title are required. Everything else is optional.'
                    }
                    actions={
                        <>
                            <Button asChild variant="outline">
                                <Link href={admin.team.index()}>
                                    <ArrowLeft className="size-4" /> Back
                                </Link>
                            </Button>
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
                                id="group"
                                label="Show in"
                                error={form.errors.group}
                                hint={
                                    isEmployee
                                        ? 'The “Our Team” section, below the board.'
                                        : 'The Board of Directors cards.'
                                }
                            >
                                <NativeSelect {...bind('group')}>
                                    {groups.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </option>
                                    ))}
                                </NativeSelect>
                            </FormField>
                            <FormField
                                id="sort_order"
                                label="Display order"
                                error={form.errors.sort_order}
                                hint="Lower numbers come first."
                            >
                                <Input
                                    {...bind('sort_order')}
                                    type="number"
                                    min={0}
                                />
                            </FormField>
                            <FormField
                                id="name"
                                label="Full name"
                                error={form.errors.name}
                            >
                                <Input {...bind('name')} required />
                            </FormField>
                            <FormField
                                id="role"
                                label="Job title"
                                error={form.errors.role}
                            >
                                <Input
                                    {...bind('role')}
                                    placeholder={
                                        isEmployee
                                            ? 'e.g. Civil Engineer, Sales Executive'
                                            : 'Director'
                                    }
                                    required
                                />
                            </FormField>
                            <FormField
                                id="bio"
                                label="Short bio"
                                error={form.errors.bio}
                                hint="Optional. One or two sentences shown on the card."
                                className="sm:col-span-2"
                            >
                                <Textarea {...bind('bio')} rows={3} />
                            </FormField>
                        </Card>

                        <Card
                            title="Contact details"
                            description={
                                isEmployee
                                    ? 'Optional. Each filled-in item shows as a button on the card, so visitors can call, WhatsApp or email this person.'
                                    : 'Optional. Usually left empty for Directors; anything filled in shows on the card.'
                            }
                        >
                            {CONTACTS.map(
                                ({ field, label, type, placeholder }) => (
                                    <FormField
                                        key={field}
                                        id={field}
                                        label={label}
                                        error={form.errors[field]}
                                    >
                                        <Input
                                            {...bind(field)}
                                            type={type}
                                            placeholder={placeholder}
                                        />
                                    </FormField>
                                ),
                            )}
                        </Card>
                    </div>

                    {/* ───────────── Right column ───────────── */}
                    <div className="flex flex-col gap-6">
                        <Card
                            title="Photo"
                            description="Optional. A portrait works best (it is cropped to 4:5, keeping the top). JPG/PNG/WebP, max 5 MB."
                            single
                        >
                            <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-lg bg-muted">
                                {shownPhoto ? (
                                    <img
                                        src={shownPhoto}
                                        alt=""
                                        className="size-full object-cover object-top"
                                    />
                                ) : (
                                    <UserRound className="size-20 text-muted-foreground/50" />
                                )}
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Button asChild variant="outline">
                                    <label className="cursor-pointer">
                                        <ImagePlus className="size-4" />
                                        {shownPhoto
                                            ? 'Change photo'
                                            : 'Choose photo'}
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="hidden"
                                            onChange={(e) => {
                                                const file =
                                                    e.target.files?.[0] ?? null;
                                                e.target.value = '';
                                                form.setData((data) => ({
                                                    ...data,
                                                    photo: file,
                                                    remove_photo: false,
                                                }));
                                            }}
                                        />
                                    </label>
                                </Button>
                                {shownPhoto && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={() =>
                                            form.setData((data) => ({
                                                ...data,
                                                photo: null,
                                                remove_photo: true,
                                            }))
                                        }
                                    >
                                        <Trash2 className="size-4" /> Remove
                                    </Button>
                                )}
                            </div>
                            <p className="text-sm text-destructive">
                                {form.errors.photo}
                            </p>
                        </Card>
                    </div>
                </div>
            </form>
        </>
    );
}

AdminTeamForm.layout = {
    breadcrumbs: [{ title: 'Team', href: admin.team.index() }],
};
