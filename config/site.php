<?php

/*
|--------------------------------------------------------------------------
| Site settings
|--------------------------------------------------------------------------
|
| Business contact details shown across the public website (header,
| footer, floating WhatsApp button, property pages). Phone, WhatsApp,
| email and address are written here directly (not in .env) so they are
| the same everywhere: change them in this file. Social links still come
| from .env, with the values below as defaults.
|
| Usage in PHP:   config('site.phone')
| Usage in React: usePage().props.site.phone  (shared in HandleInertiaRequests)
|
*/

return [

    'phone' => '+880 1343-227711',

    // WhatsApp number in international format WITHOUT "+" or spaces (used in wa.me links)
    'whatsapp' => '8801343227711',

    'email' => 'radienthousing@gmail.com',

    'address' => 'House No-137, Nobel House (9th Floor), Shantinagar, Dhaka-1217, Bangladesh',

    // Social media pages shown as icons in the footer.
    // Leave a value empty in .env and its icon is still shown, but not clickable.
    'social' => [
        'facebook' => env('SITE_FACEBOOK_URL', 'https://www.facebook.com/radienthousinglimited'),
        'instagram' => env('SITE_INSTAGRAM_URL', 'https://www.instagram.com/radienthousinglimited'),
        'youtube' => env('SITE_YOUTUBE_URL', 'https://www.youtube.com/radienthousinglimited'),
        'tiktok' => env('SITE_TIKTOK_URL'),
    ],

    // Passwords for the demo accounts created by "php artisan db:seed".
    // Locally both are "password". On the public demo (Render) ADMIN_PASSWORD
    // is a random secret, so visitors can't log in as admin.
    'demo' => [
        'admin_password' => env('ADMIN_PASSWORD', 'password'),
        'owner_password' => env('DEMO_OWNER_PASSWORD', 'password'),
    ],

    // Currency symbol used when formatting prices
    'currency' => '৳',

];
