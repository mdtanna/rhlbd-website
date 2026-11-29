<?php

/*
| Bangla error messages for the forms on the public website (contact,
| inquiry and newsletter). Rules not listed here fall back to English.
*/

return [
    'required' => ':attribute দিতে হবে।',
    'email' => 'একটি সঠিক ইমেইল ঠিকানা দিন।',
    'string' => ':attribute অবশ্যই লেখা হতে হবে।',
    'integer' => ':attribute অবশ্যই একটি সংখ্যা হতে হবে।',
    'exists' => 'নির্বাচিত :attribute সঠিক নয়।',
    'prohibited' => 'এই ঘরটি খালি রাখুন।',
    'max' => [
        'string' => ':attribute সর্বোচ্চ :max অক্ষরের হতে পারে।',
    ],

    // Friendly names for the form fields, used in place of :attribute
    'attributes' => [
        'name' => 'নাম',
        'email' => 'ইমেইল',
        'phone' => 'ফোন নম্বর',
        'subject' => 'বিষয়',
        'message' => 'বার্তা',
        'property_id' => 'প্রপার্টি',
    ],
];
