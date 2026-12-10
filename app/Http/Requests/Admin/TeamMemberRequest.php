<?php

namespace App\Http\Requests\Admin;

use App\Models\TeamMember;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * Validation for the admin "Add / Edit team member" form (/admin/team).
 * Only admins reach this (the "admin" middleware guards the route).
 */
class TeamMemberRequest extends FormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        // Phone numbers: digits, spaces, "+", "-" and brackets only
        $phone = ['nullable', 'string', 'max:30', 'regex:/^[0-9+\-\s()]+$/'];

        return [
            'group' => ['required', Rule::in(array_keys(TeamMember::GROUPS))],
            'name' => ['required', 'string', 'max:120'],
            'role' => ['required', 'string', 'max:120'],
            'bio' => ['nullable', 'string', 'max:2000'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'], // 5 MB
            'remove_photo' => ['nullable', 'boolean'],
            'phone' => $phone,
            'whatsapp' => $phone,
            'email' => ['nullable', 'email', 'max:150'],
            'facebook_url' => ['nullable', 'url', 'max:255'],
            'linkedin_url' => ['nullable', 'url', 'max:255'],
            'instagram_url' => ['nullable', 'url', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:9999'],
        ];
    }

    /**
     * Friendlier names in error messages.
     *
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'role' => 'job title',
            'whatsapp' => 'WhatsApp number',
            'facebook_url' => 'Facebook link',
            'linkedin_url' => 'LinkedIn link',
            'instagram_url' => 'Instagram link',
            'sort_order' => 'display order',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'phone.regex' => 'The phone number may only contain digits, spaces, +, - and brackets.',
            'whatsapp.regex' => 'The WhatsApp number may only contain digits, spaces, +, - and brackets.',
        ];
    }
}
