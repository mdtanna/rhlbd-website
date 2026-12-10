/**
 * Bangla translations for the public website.
 *
 * Key   = the exact English text used in the code (inside t('...') or in the
 *         data lists in lib/services.ts, lib/projects.ts and the pages).
 * Value = the Bangla text shown when a visitor picks "বাং" in the top menu.
 *
 * A sentence that is missing here simply shows in English.
 * {name}-style placeholders must be kept as they are.
 * People's names and brand names (Radient Housing Limited, Friend's Park) are
 * intentionally left in English.
 */
export const bn: Record<string, string> = {
    // ───────────── Menu & header ─────────────
    Home: 'হোম',
    Properties: 'প্রপার্টি',
    'For Sale': 'বিক্রয়',
    Projects: 'প্রকল্প',
    'All Projects': 'সকল প্রকল্প',
    Upcoming: 'আসন্ন',
    Ongoing: 'চলমান',
    Completed: 'সম্পন্ন',
    About: 'আমাদের সম্পর্কে',
    'Our Story': 'আমাদের গল্প',
    Management: 'ব্যবস্থাপনা',
    Contact: 'যোগাযোগ',
    'Saved homes': 'সংরক্ষিত বাড়ি',
    // Light / Dark switch in the top menu
    'Colour theme': 'রঙের থিম',
    Light: 'লাইট',
    Dark: 'ডার্ক',
    Admin: 'অ্যাডমিন',
    'Admin panel': 'অ্যাডমিন প্যানেল',
    'My properties': 'আমার প্রপার্টি',
    'Property owner?': 'প্রপার্টির মালিক?',
    'Are you a property owner?': 'আপনি কি প্রপার্টির মালিক?',
    'Open menu': 'মেনু খুলুন',
    Call: 'কল করুন',

    // ───────────── Footer ─────────────
    'Get new listings in your inbox': 'নতুন প্রপার্টির খবর ইনবক্সে পান',
    'Be the first to know about new projects and flats for sale in Dhaka.':
        'ঢাকায় আমাদের নতুন প্রকল্প ও বিক্রয়ের ফ্ল্যাটের খবর সবার আগে জানুন।',
    'Your e-mail address': 'আপনার ইমেইল ঠিকানা',
    Subscribe: 'সাবস্ক্রাইব',
    'RAJUK enlisted real estate developer in Dhaka. Quality flats, land shares and joint venture projects, built with care and honesty.':
        'ঢাকায় রাজউক তালিকাভুক্ত রিয়েল এস্টেট ডেভেলপার। মানসম্মত ফ্ল্যাট, জমির শেয়ার ও জয়েন্ট ভেঞ্চার প্রকল্প, যত্ন ও সততার সাথে নির্মিত।',
    Explore: 'ঘুরে দেখুন',
    'All properties': 'সকল প্রপার্টি',
    'Properties for rent': 'ভাড়ার প্রপার্টি',
    'Properties for sale': 'বিক্রয়ের প্রপার্টি',
    'About us': 'আমাদের সম্পর্কে',
    'Popular areas': 'জনপ্রিয় এলাকা',
    'Flats for sale in {area}': '{area}-এ বিক্রয়ের ফ্ল্যাট',
    'All rights reserved.': 'সর্বস্বত্ব সংরক্ষিত।',
    'Built by {name}': 'তৈরি করেছেন {name}',
    Facebook: 'ফেসবুক',
    Instagram: 'ইনস্টাগ্রাম',
    YouTube: 'ইউটিউব',
    TikTok: 'টিকটক',

    // ───────────── Shared bits ─────────────
    'Saved to your favourites.': 'আপনার পছন্দের তালিকায় যোগ হয়েছে।',
    'Removed from your favourites.': 'আপনার পছন্দের তালিকা থেকে সরানো হয়েছে।',
    'Remove from favourites': 'পছন্দের তালিকা থেকে সরান',
    'Save to favourites': 'পছন্দের তালিকায় রাখুন',
    'Hello! I found you on your website and need help finding a property.':
        'হ্যালো! আপনাদের ওয়েবসাইট দেখে যোগাযোগ করছি, একটি প্রপার্টি খুঁজতে সাহায্য প্রয়োজন।',
    'Chat with us on WhatsApp': 'হোয়াটসঅ্যাপে আমাদের সাথে চ্যাট করুন',
    'Chat with us': 'চ্যাট করুন',
    Pagination: 'পৃষ্ঠা নম্বর',
    'View all': 'সব দেখুন',
    'Learn more': 'আরও জানুন',
    'View details': 'বিস্তারিত দেখুন',
    'Contact us': 'যোগাযোগ করুন',
    'Call us': 'কল করুন',
    WhatsApp: 'হোয়াটসঅ্যাপ',
    'Send a message': 'বার্তা পাঠান',
    'Back to home': 'হোমে ফিরে যান',
    'Loading…': 'লোড হচ্ছে…',

    // 404 page
    'Page not found': 'পেজটি পাওয়া যায়নি',
    'Error 404': 'ত্রুটি ৪০৪',
    'This page is still under construction, or it has moved. Let us take you back to solid ground.':
        'এই পেজটি এখনো নির্মাণাধীন, অথবা এটি সরিয়ে নেওয়া হয়েছে। চলুন, আপনাকে নিরাপদ জায়গায় ফিরিয়ে নিই।',
    'A crane lifting the number 404, with a truck and road barriers':
        'একটি ক্রেন ৪০৪ সংখ্যাটি তুলছে, পাশে একটি ট্রাক ও রাস্তার ব্যারিয়ার',

    // ───────────── Search box & filters ─────────────
    Rent: 'ভাড়া',
    Buy: 'কিনুন',
    Location: 'অবস্থান',
    'All areas': 'সকল এলাকা',
    'Property type': 'প্রপার্টির ধরন',
    'Any type': 'যেকোনো ধরন',
    'Max budget': 'সর্বোচ্চ বাজেট',
    'No limit': 'সীমা নেই',
    'Up to {amount}': '{amount} পর্যন্ত',
    Search: 'খুঁজুন',
    'Looking to': 'আপনি চান',
    Any: 'যেকোনো',
    'Price (৳)': 'মূল্য (৳)',
    Min: 'সর্বনিম্ন',
    Max: 'সর্বোচ্চ',
    Bedrooms: 'বেডরুম',
    Bathrooms: 'বাথরুম',
    'Size (sqft)': 'আয়তন (বর্গফুট)',
    'Reset filters': 'ফিল্টার মুছুন',
    'Search by title, building or road…': 'শিরোনাম, ভবন বা রাস্তার নাম দিয়ে খুঁজুন…',
    Filters: 'ফিল্টার',
    'Sort by': 'সাজান',
    'Newest first': 'নতুনগুলো আগে',
    'Price: low to high': 'মূল্য: কম থেকে বেশি',
    'Price: high to low': 'মূল্য: বেশি থেকে কম',
    'Largest first': 'বড়গুলো আগে',
    'No properties found': 'কোনো প্রপার্টি পাওয়া যায়নি',
    'Showing {from}–{to} of {total} properties':
        'মোট {total}টি প্রপার্টির মধ্যে {from}–{to} দেখানো হচ্ছে',
    'No properties match your filters': 'আপনার ফিল্টারের সাথে কোনো প্রপার্টি মেলেনি',
    'Try removing a filter or searching another area.':
        'একটি ফিল্টার সরিয়ে দেখুন অথবা অন্য এলাকায় খুঁজুন।',
    'All Properties': 'সকল প্রপার্টি',

    // ───────────── Property cards & detail page ─────────────
    Featured: 'বিশেষ',
    'For Rent': 'ভাড়া',
    '/day': '/দিন',
    '/week': '/সপ্তাহ',
    '/month': '/মাস',
    '/year': '/বছর',
    '{count} Beds': '{count} বেড',
    '{count} Baths': '{count} বাথ',
    '{size} sqft': '{size} বর্গফুট',
    'View {count} photos': '{count}টি ছবি দেখুন',
    'Photo viewer': 'ছবি দেখার জানালা',
    Close: 'বন্ধ করুন',
    'Previous photo': 'আগের ছবি',
    'Next photo': 'পরের ছবি',
    'Link copied to clipboard': 'লিংক কপি হয়েছে',
    Breadcrumb: 'পথনির্দেশ',
    Share: 'শেয়ার করুন',
    Size: 'আয়তন',
    Parking: 'পার্কিং',
    Floor: 'তলা',
    Views: 'দেখা হয়েছে',
    'About this property': 'এই প্রপার্টি সম্পর্কে',
    'Property ID': 'প্রপার্টি আইডি',
    Building: 'ভবন',
    Area: 'এলাকা',
    'Listed on': 'তালিকাভুক্তির তারিখ',
    'Features & amenities': 'সুবিধাসমূহ',
    "What's nearby": 'আশেপাশে যা আছে',
    'Map of {title}': '{title}-এর মানচিত্র',
    Price: 'মূল্য',
    'Request details or a visit': 'বিস্তারিত জানতে বা দেখতে অনুরোধ করুন',
    'You may also like': 'আপনার পছন্দ হতে পারে',
    'Similar properties': 'একই রকম প্রপার্টি',
    'Hello! I\'m interested in "{title}" ({url})':
        'হ্যালো! আমি "{title}" প্রপার্টিটিতে আগ্রহী ({url})',

    // Inquiry form
    'Hi, I am interested in "{title}". Please contact me with more details.':
        'হ্যালো, আমি "{title}" প্রপার্টিটিতে আগ্রহী। বিস্তারিত জানাতে অনুগ্রহ করে আমার সাথে যোগাযোগ করুন।',
    'Your name': 'আপনার নাম',
    'Phone number': 'ফোন নম্বর',
    'E-mail address': 'ইমেইল ঠিকানা',
    'Send inquiry': 'অনুসন্ধান পাঠান',

    // Features (from the database)
    Wifi: 'ওয়াই-ফাই',
    'Swimming Pool': 'সুইমিং পুল',
    Balcony: 'বারান্দা',
    'Rooftop Garden': 'ছাদ বাগান',
    '24/7 Security': '২৪/৭ নিরাপত্তা',
    Gym: 'জিম',
    'Air Conditioning': 'এয়ার কন্ডিশনিং',
    Lift: 'লিফট',
    'Generator Backup': 'জেনারেটর ব্যাকআপ',
    CCTV: 'সিসিটিভি',
    'Pets Allowed': 'পোষা প্রাণী রাখা যাবে',
    'Gas Connection': 'গ্যাস সংযোগ',
    'Servant Room': 'কাজের লোকের রুম',

    // Areas, city and categories (from the database)
    Dhaka: 'ঢাকা',
    Gulshan: 'গুলশান',
    Banani: 'বনানী',
    Baridhara: 'বারিধারা',
    'Bashundhara R/A': 'বসুন্ধরা আ/এ',
    Dhanmondi: 'ধানমন্ডি',
    Uttara: 'উত্তরা',
    'Mirpur DOHS': 'মিরপুর ডিওএইচএস',
    Badda: 'বাড্ডা',
    'Aftab Nagar': 'আফতাব নগর',
    'Properties in Gulshan': 'গুলশানে প্রপার্টি',
    'Properties in Banani': 'বনানীতে প্রপার্টি',
    'Properties in Baridhara': 'বারিধারায় প্রপার্টি',
    'Properties in Bashundhara R/A': 'বসুন্ধরা আ/এ-তে প্রপার্টি',
    'Properties in Dhanmondi': 'ধানমন্ডিতে প্রপার্টি',
    'Properties in Uttara': 'উত্তরায় প্রপার্টি',
    'Properties in Mirpur DOHS': 'মিরপুর ডিওএইচএস-এ প্রপার্টি',
    'Properties in Badda': 'বাড্ডায় প্রপার্টি',
    'Properties in Aftab Nagar': 'আফতাব নগরে প্রপার্টি',
    "Dhaka's premier diplomatic and business district, home to embassies, fine dining and luxury apartments.":
        'ঢাকার প্রধান কূটনৈতিক ও ব্যবসায়িক এলাকা, যেখানে রয়েছে দূতাবাস, অভিজাত রেস্তোরাঁ ও বিলাসবহুল অ্যাপার্টমেন্ট।',
    'A vibrant neighbourhood with modern apartments, cafés and easy access to Gulshan and the airport road.':
        'আধুনিক অ্যাপার্টমেন্ট, ক্যাফে এবং গুলশান ও এয়ারপোর্ট রোডে সহজ যাতায়াতসহ একটি প্রাণবন্ত এলাকা।',
    'Quiet, green and secure: the diplomatic zone favoured by families and expatriates.':
        'শান্ত, সবুজ ও নিরাপদ: পরিবার ও প্রবাসীদের পছন্দের কূটনৈতিক এলাকা।',
    'A planned residential area with wide roads, universities, hospitals and the largest shopping mall nearby.':
        'প্রশস্ত রাস্তা, বিশ্ববিদ্যালয়, হাসপাতাল এবং কাছেই সবচেয়ে বড় শপিং মলসহ একটি পরিকল্পিত আবাসিক এলাকা।',
    'A classic residential area around the lake, close to schools, hospitals and restaurants.':
        'লেকের চারপাশে একটি পুরনো ও জনপ্রিয় আবাসিক এলাকা, স্কুল, হাসপাতাল ও রেস্তোরাঁর কাছে।',
    'A well-planned suburb near the airport with spacious family apartments.':
        'বিমানবন্দরের কাছে প্রশস্ত পারিবারিক অ্যাপার্টমেন্টসহ একটি সুপরিকল্পিত উপশহর।',
    "A secure, well-maintained defence officers' housing area.":
        'একটি নিরাপদ ও সুরক্ষিত প্রতিরক্ষা কর্মকর্তাদের আবাসিক এলাকা।',
    'An affordable and fast-growing area next to Gulshan.':
        'গুলশানের পাশে একটি সাশ্রয়ী ও দ্রুত বেড়ে ওঠা এলাকা।',
    'A calm residential project with budget-friendly options.':
        'সাশ্রয়ী বিকল্পসহ একটি শান্ত আবাসিক প্রকল্প।',
    'Furnished Apartment': 'ফার্নিশড অ্যাপার্টমেন্ট',
    'Residential Apartment': 'আবাসিক অ্যাপার্টমেন্ট',
    'Luxury Apartment': 'বিলাসবহুল অ্যাপার্টমেন্ট',
    'Commercial Space': 'বাণিজ্যিক স্পেস',
    'Office Space': 'অফিস স্পেস',
    'Duplex & Penthouse': 'ডুপ্লেক্স ও পেন্টহাউস',
    'Full Building': 'সম্পূর্ণ ভবন',
    'Browse verified Furnished Apartment listings in the best neighbourhoods of Dhaka.':
        'ঢাকার সেরা এলাকাগুলোতে যাচাইকৃত ফার্নিশড অ্যাপার্টমেন্ট দেখুন।',
    'Browse verified Residential Apartment listings in the best neighbourhoods of Dhaka.':
        'ঢাকার সেরা এলাকাগুলোতে যাচাইকৃত আবাসিক অ্যাপার্টমেন্ট দেখুন।',
    'Browse verified Luxury Apartment listings in the best neighbourhoods of Dhaka.':
        'ঢাকার সেরা এলাকাগুলোতে যাচাইকৃত বিলাসবহুল অ্যাপার্টমেন্ট দেখুন।',
    'Browse verified Commercial Space listings in the best neighbourhoods of Dhaka.':
        'ঢাকার সেরা এলাকাগুলোতে যাচাইকৃত বাণিজ্যিক স্পেস দেখুন।',
    'Browse verified Office Space listings in the best neighbourhoods of Dhaka.':
        'ঢাকার সেরা এলাকাগুলোতে যাচাইকৃত অফিস স্পেস দেখুন।',
    'Browse verified Duplex & Penthouse listings in the best neighbourhoods of Dhaka.':
        'ঢাকার সেরা এলাকাগুলোতে যাচাইকৃত ডুপ্লেক্স ও পেন্টহাউস দেখুন।',
    'Browse verified Full Building listings in the best neighbourhoods of Dhaka.':
        'ঢাকার সেরা এলাকাগুলোতে যাচাইকৃত সম্পূর্ণ ভবন দেখুন।',

    // Office address (config/site.php)
    'House No-137, Nobel House (9th Floor), Shantinagar, Dhaka-1217, Bangladesh':
        'বাড়ি নং-১৩৭, নোবেল হাউজ (৯ম তলা), শান্তিনগর, ঢাকা-১২১৭, বাংলাদেশ',

    // ───────────── Home page ─────────────
    'Flats, land shares & projects in Dhaka': 'ঢাকায় ফ্ল্যাট, জমির শেয়ার ও প্রকল্প',
    'RAJUK enlisted · REHAB member': 'রাজউক তালিকাভুক্ত · রিহ্যাব সদস্য',
    'Your dream home,': 'আপনার স্বপ্নের বাড়ি,',
    'built with trust.': 'আস্থার সাথে নির্মিত।',
    'Quality flats, land shares and joint venture projects in Bashundhara R/A and across Dhaka, built with care from land to keys.':
        'বসুন্ধরা আ/এ সহ ঢাকা জুড়ে মানসম্মত ফ্ল্যাট, জমির শেয়ার ও জয়েন্ট ভেঞ্চার প্রকল্প, জমি থেকে চাবি হস্তান্তর পর্যন্ত যত্নের সাথে নির্মিত।',
    'Areas covered': 'এলাকা',
    Services: 'সেবা',
    'What we do': 'আমরা যা করি',
    'Our Services': 'আমাদের সেবাসমূহ',
    'Beyond rentals, our team supports you from design and construction to marketing.':
        'ভাড়ার বাইরেও, নকশা ও নির্মাণ থেকে শুরু করে মার্কেটিং পর্যন্ত আমাদের টিম আপনার পাশে আছে।',
    'What we build': 'আমরা যা নির্মাণ করি',
    'Our Projects': 'আমাদের প্রকল্পসমূহ',
    'Residential and commercial developments by Radient Housing Limited across Dhaka.':
        'ঢাকা জুড়ে Radient Housing Limited-এর আবাসিক ও বাণিজ্যিক প্রকল্প।',
    Handpicked: 'বাছাইকৃত',
    'Featured properties': 'বিশেষ প্রপার্টি',
    'Buy a property': 'প্রপার্টি কিনুন',
    'Apartments, penthouses and properties for sale across Dhaka, checked by our team.':
        'ঢাকা জুড়ে বিক্রয়ের জন্য অ্যাপার্টমেন্ট, পেন্টহাউস ও প্রপার্টি, আমাদের টিম দ্বারা যাচাইকৃত।',
    "Our team's favourite listings this week.":
        'এই সপ্তাহে আমাদের টিমের পছন্দের প্রপার্টি।',
    'Radient Housing Limited office entrance':
        'Radient Housing Limited-এর অফিসের প্রবেশপথ',
    'Why choose us': 'কেন আমাদের বেছে নেবেন',
    'Building homes you can trust': 'আস্থার সাথে গড়া আপনার বাড়ি',
    'From land to keys, we handle every step with care, quality and honesty, so you can invest with confidence.':
        'জমি থেকে চাবি হস্তান্তর পর্যন্ত প্রতিটি ধাপ আমরা যত্ন, মান ও সততার সাথে সম্পন্ন করি, যাতে আপনি নিশ্চিন্তে বিনিয়োগ করতে পারেন।',
    'RAJUK enlisted & REHAB member': 'রাজউক তালিকাভুক্ত ও রিহ্যাব সদস্য',
    'Officially registered, so every project follows approved plans and the rules.':
        'আমরা আনুষ্ঠানিকভাবে নিবন্ধিত, তাই প্রতিটি প্রকল্প অনুমোদিত নকশা ও নিয়ম মেনে তৈরি হয়।',
    // 'Quality construction' is already translated further down.
    'Tested, branded materials and close engineering supervision at every stage.':
        'পরীক্ষিত, ব্র্যান্ডেড নির্মাণসামগ্রী এবং প্রতিটি ধাপে প্রকৌশলীদের নিবিড় তত্ত্বাবধান।',
    'Clear land documents': 'স্বচ্ছ জমির কাগজপত্র',
    'Land titles and approvals are checked before a project starts, so your investment is safe.':
        'প্রকল্প শুরুর আগেই জমির মালিকানা ও অনুমোদন যাচাই করা হয়, তাই আপনার বিনিয়োগ নিরাপদ।',
    'Flexible share payments': 'সহজ কিস্তিতে শেয়ার মূল্য পরিশোধ',
    'Pay for your flat or share in easy instalments that fit your budget.':
        'আপনার বাজেট অনুযায়ী সহজ কিস্তিতে ফ্ল্যাট বা শেয়ারের মূল্য পরিশোধ করুন।',
    'Everything in one place': 'সব সেবা এক জায়গায়',
    'Architecture, construction, interior design and material supply from one team.':
        'স্থাপত্য, নির্মাণ, ইন্টেরিয়র ডিজাইন ও নির্মাণসামগ্রী সরবরাহ: সবই এক টিমের কাছ থেকে।',
    'Support after handover': 'হস্তান্তরের পরেও সহায়তা',
    'We stay with you after you get your keys, by phone or WhatsApp.':
        'চাবি পাওয়ার পরেও ফোন বা হোয়াটসঅ্যাপে আমরা আপনার পাশে থাকি।',
    Locations: 'এলাকাসমূহ',
    'Explore popular areas': 'জনপ্রিয় এলাকাগুলো ঘুরে দেখুন',
    "Find properties in Dhaka's most sought-after neighbourhoods.":
        'ঢাকার সবচেয়ে চাহিদাসম্পন্ন এলাকাগুলোতে প্রপার্টি খুঁজুন।',
    '{count} properties': '{count}টি প্রপার্টি',
    'Just listed': 'সদ্য যুক্ত',
    'Latest properties': 'সর্বশেষ প্রপার্টি',
    'Need help?': 'সাহায্য প্রয়োজন?',
    'Talk to a property expert today': 'আজই একজন প্রপার্টি বিশেষজ্ঞের সাথে কথা বলুন',
    "Tell us what you need and we'll shortlist the best options for you, free of charge. Own a property?":
        'আপনার প্রয়োজন জানান, আমরা বিনামূল্যে আপনার জন্য সেরা বিকল্পগুলো বাছাই করে দেব। আপনার কি প্রপার্টি আছে?',
    'Post it on our website': 'আমাদের ওয়েবসাইটে পোস্ট করুন',
    'and our team will review it.': 'এবং আমাদের টিম তা যাচাই করবে।',
    'Chat on WhatsApp': 'হোয়াটসঅ্যাপে চ্যাট করুন',
    'Send us a message': 'আমাদের বার্তা পাঠান',
    'Trusted & certified': 'বিশ্বস্ত ও স্বীকৃত',
    'Registered Accountable': 'নিবন্ধিত ও দায়বদ্ধ',
    Enlisted: 'তালিকাভুক্ত',
    Member: 'সদস্য',
    RAJUK: 'রাজউক',
    REHAB: 'রিহ্যাব',
    'Capital Development Authority': 'রাজধানী উন্নয়ন কর্তৃপক্ষ',
    'Real Estate & Housing Association': 'রিয়েল এস্টেট অ্যান্ড হাউজিং অ্যাসোসিয়েশন',

    // ───────────── Services ─────────────
    'Architectural & Engineering': 'স্থাপত্য ও প্রকৌশল',
    'Private & Government Construction Consulting':
        'বেসরকারি ও সরকারি নির্মাণ পরামর্শ',
    'Home Interior & Design': 'হোম ইন্টেরিয়র ও ডিজাইন',
    'Construction Material Supply': 'নির্মাণ সামগ্রী সরবরাহ',
    'Digital Marketing': 'ডিজিটাল মার্কেটিং',
    'Project Estimate & Profile': 'প্রকল্প প্রাক্কলন ও প্রোফাইল',
    'Structural & Electrical Design': 'স্ট্রাকচারাল ও ইলেকট্রিক্যাল ডিজাইন',
    'Hello, I would like to know more about your {service} services.':
        'হ্যালো, আমি আপনাদের {service} সেবা সম্পর্কে আরও জানতে চাই।',
    'Our services': 'আমাদের সেবা',
    'Part {number}': 'অংশ {number}',
    'What we offer': 'আমরা যা দিই',
    'Our services include': 'আমাদের সেবার মধ্যে রয়েছে',
    'Planning a project?': 'কোনো প্রকল্পের পরিকল্পনা করছেন?',
    'Tell us about your land and your ideas. Our team will get back to you with advice and a free first consultation.':
        'আপনার জমি ও পরিকল্পনার কথা আমাদের জানান। আমাদের টিম পরামর্শ ও বিনামূল্যে প্রথম কনসালটেশনসহ আপনার সাথে যোগাযোগ করবে।',

    // Architectural & Engineering
    'From the first sketch to the final drawings, our architects and engineers design buildings that are safe, practical and beautiful. We plan every project around your land, your budget and the way you want to live or work.':
        'প্রথম স্কেচ থেকে চূড়ান্ত নকশা পর্যন্ত, আমাদের স্থপতি ও প্রকৌশলীরা নিরাপদ, কার্যকর ও সুন্দর ভবন ডিজাইন করেন। আপনার জমি, বাজেট এবং আপনি যেভাবে থাকতে বা কাজ করতে চান, তা মাথায় রেখে আমরা প্রতিটি প্রকল্প পরিকল্পনা করি।',
    'Architectural Planning': 'স্থাপত্য পরিকল্পনা',
    'We study your land, needs and budget and turn them into a clear building plan that meets RAJUK and local building rules.':
        'আপনার জমি, প্রয়োজন ও বাজেট বিশ্লেষণ করে আমরা রাজউক ও স্থানীয় ইমারত বিধিমালা মেনে একটি স্পষ্ট ভবন পরিকল্পনা তৈরি করি।',
    'Residential Building Design': 'আবাসিক ভবন ডিজাইন',
    'Comfortable, well-lit homes with smart room layouts, good airflow and efficient use of every square foot.':
        'বুদ্ধিদীপ্ত রুম বিন্যাস, ভালো বায়ু চলাচল এবং প্রতিটি বর্গফুটের সঠিক ব্যবহারসহ আরামদায়ক ও আলো-ঝলমলে বাড়ি।',
    'Commercial Building Design': 'বাণিজ্যিক ভবন ডিজাইন',
    'Offices, shops and mixed-use buildings designed for easy movement of people, strong branding and long-term value.':
        'মানুষের সহজ চলাচল, শক্তিশালী ব্র্যান্ডিং ও দীর্ঘমেয়াদী মূল্যের কথা ভেবে ডিজাইন করা অফিস, দোকান ও মিশ্র ব্যবহারের ভবন।',
    'Apartment Building Design': 'অ্যাপার্টমেন্ট ভবন ডিজাইন',
    'Multi-storey apartment buildings with practical unit plans, parking, lifts, stairs and shared spaces planned together.':
        'কার্যকর ইউনিট প্ল্যান, পার্কিং, লিফট, সিঁড়ি ও সাধারণ জায়গা একসাথে পরিকল্পিত বহুতল অ্যাপার্টমেন্ট ভবন।',
    'Duplex & Luxury House Design': 'ডুপ্লেক্স ও বিলাসবহুল বাড়ির ডিজাইন',
    'Elegant duplexes and luxury homes with open living areas, premium finishes and spaces made around your lifestyle.':
        'খোলামেলা বসার জায়গা, প্রিমিয়াম ফিনিশিং এবং আপনার জীবনধারা অনুযায়ী তৈরি স্পেসসহ রুচিশীল ডুপ্লেক্স ও বিলাসবহুল বাড়ি।',
    'Landscape Design': 'ল্যান্ডস্কেপ ডিজাইন',
    'Gardens, rooftops, courtyards and walkways that add greenery, shade and a welcoming look to your property.':
        'বাগান, ছাদ, উঠান ও হাঁটার পথ, যা আপনার প্রপার্টিতে সবুজ, ছায়া ও আকর্ষণীয় রূপ যোগ করে।',
    'Elevation Design': 'এলিভেশন ডিজাইন',
    'Modern, eye-catching front elevations that give your building a strong identity while staying practical to build.':
        'আধুনিক ও দৃষ্টিনন্দন সম্মুখভাগ, যা নির্মাণে সহজ থেকেও আপনার ভবনকে একটি স্বতন্ত্র পরিচয় দেয়।',
    '3D Architectural Visualization': 'থ্রিডি স্থাপত্য ভিজ্যুয়ালাইজেশন',
    'Realistic 3D views and walkthroughs so you can see your building, inside and out, before construction begins.':
        'বাস্তবসম্মত থ্রিডি ভিউ ও ওয়াকথ্রু, যাতে নির্মাণ শুরুর আগেই আপনি ভবনের ভেতর ও বাইরে দেখতে পারেন।',
    'Renovation & Remodeling Design': 'সংস্কার ও পুনর্নির্মাণ ডিজাইন',
    'Fresh designs for existing homes and offices: new layouts, extensions and upgrades that give old spaces new life.':
        'বিদ্যমান বাড়ি ও অফিসের জন্য নতুন ডিজাইন: নতুন বিন্যাস, সম্প্রসারণ ও আপগ্রেড, যা পুরনো জায়গায় নতুন প্রাণ আনে।',
    'Master Plan Design': 'মাস্টার প্ল্যান ডিজাইন',
    'Long-term plans for housing projects and large sites, organising buildings, roads, open spaces and utilities.':
        'আবাসন প্রকল্প ও বড় জায়গার জন্য দীর্ঘমেয়াদী পরিকল্পনা, যেখানে ভবন, রাস্তা, খোলা জায়গা ও ইউটিলিটি সুবিন্যস্ত করা হয়।',
    'Site Planning & Layout Design': 'সাইট পরিকল্পনা ও লেআউট ডিজাইন',
    'The best position for buildings, access roads, parking and green areas on your land, based on a careful site study.':
        'সতর্ক সাইট সমীক্ষার ভিত্তিতে আপনার জমিতে ভবন, প্রবেশপথ, পার্কিং ও সবুজ এলাকার সর্বোত্তম অবস্থান নির্ধারণ।',

    // Construction consulting
    'We provide comprehensive Private and Government Construction Consulting services, offering professional solutions for residential, commercial, industrial and public infrastructure development projects. Our expertise includes project planning, feasibility studies, tender and procurement consultancy, cost estimation, BOQ preparation, engineering design coordination, construction supervision, quality control, contract administration and regulatory approval assistance. We are committed to ensuring project efficiency, transparency, quality, safety and cost-effectiveness from project inception to completion.':
        'আমরা বেসরকারি ও সরকারি নির্মাণ খাতে পূর্ণাঙ্গ পরামর্শ সেবা প্রদান করি, যেখানে আবাসিক, বাণিজ্যিক, শিল্প এবং গণঅবকাঠামো উন্নয়ন প্রকল্পের জন্য পেশাদার সমাধান দেওয়া হয়। আমাদের দক্ষতার মধ্যে রয়েছে প্রকল্প পরিকল্পনা, সম্ভাব্যতা যাচাই, টেন্ডার ও ক্রয় পরামর্শ, ব্যয় প্রাক্কলন, BOQ প্রস্তুতি, প্রকৌশল নকশা সমন্বয়, নির্মাণ তত্ত্বাবধান, মান নিয়ন্ত্রণ, চুক্তি ব্যবস্থাপনা এবং নিয়ন্ত্রক অনুমোদনে সহায়তা। প্রকল্পের শুরু থেকে সমাপ্তি পর্যন্ত দক্ষতা, স্বচ্ছতা, মান, নিরাপত্তা ও ব্যয়-সাশ্রয় নিশ্চিত করতে আমরা প্রতিশ্রুতিবদ্ধ।',
    'Private Construction Consultancy': 'বেসরকারি নির্মাণ পরামর্শ',
    'Residential Construction Consultancy': 'আবাসিক নির্মাণ পরামর্শ',
    'Commercial Building Consultancy': 'বাণিজ্যিক ভবন পরামর্শ',
    'Apartment Project Consultancy': 'অ্যাপার্টমেন্ট প্রকল্প পরামর্শ',
    'Industrial Construction Consultancy': 'শিল্প নির্মাণ পরামর্শ',
    'Office & Corporate Building Consultancy': 'অফিস ও কর্পোরেট ভবন পরামর্শ',
    'Shopping Mall & Market Consultancy': 'শপিং মল ও মার্কেট পরামর্শ',
    'Hospital & Healthcare Project Consultancy': 'হাসপাতাল ও স্বাস্থ্যসেবা প্রকল্প পরামর্শ',
    'Educational Institution Consultancy': 'শিক্ষাপ্রতিষ্ঠান পরামর্শ',
    'Warehouse & Factory Consultancy': 'গুদাম ও কারখানা পরামর্শ',
    'Government Construction Consultancy': 'সরকারি নির্মাণ পরামর্শ',
    'Government Building Project Consultancy': 'সরকারি ভবন প্রকল্প পরামর্শ',
    'Public Infrastructure Consultancy': 'গণঅবকাঠামো পরামর্শ',
    'Road & Highway Project Consultancy': 'সড়ক ও মহাসড়ক প্রকল্প পরামর্শ',
    'Bridge & Culvert Project Consultancy': 'সেতু ও কালভার্ট প্রকল্প পরামর্শ',
    'Government Housing Project Consultancy': 'সরকারি আবাসন প্রকল্প পরামর্শ',
    'School & College Construction Consultancy': 'স্কুল ও কলেজ নির্মাণ পরামর্শ',
    'Hospital & Medical College Project Consultancy':
        'হাসপাতাল ও মেডিকেল কলেজ প্রকল্প পরামর্শ',
    'Public Utility Project Consultancy': 'জনসেবামূলক ইউটিলিটি প্রকল্প পরামর্শ',
    'Drainage & Sewerage Project Consultancy': 'ড্রেনেজ ও পয়ঃনিষ্কাশন প্রকল্প পরামর্শ',
    'Municipal Development Consultancy': 'পৌর উন্নয়ন পরামর্শ',

    // Home interior & design
    'We design interiors that feel like home: comfortable, practical and beautiful. From a single room to a complete apartment, our designers plan the layout, colours, lighting, furniture and finishing details around your taste, your space and your budget.':
        'আমরা এমন ইন্টেরিয়র ডিজাইন করি যা সত্যিকারের ঘরের অনুভূতি দেয়: আরামদায়ক, কার্যকর ও সুন্দর। একটি রুম থেকে পুরো অ্যাপার্টমেন্ট পর্যন্ত, আমাদের ডিজাইনাররা আপনার রুচি, জায়গা ও বাজেট অনুযায়ী বিন্যাস, রং, আলো, আসবাব ও ফিনিশিং পরিকল্পনা করেন।',
    'Living Room Interior Design': 'বসার ঘরের ইন্টেরিয়র ডিজাইন',
    'Welcoming living rooms with smart furniture layouts, comfortable seating and a style that suits how your family relaxes and entertains.':
        'বুদ্ধিদীপ্ত আসবাব বিন্যাস, আরামদায়ক বসার ব্যবস্থা এবং আপনার পরিবারের অবসর ও আতিথেয়তার সাথে মানানসই স্টাইলের বসার ঘর।',
    'Bedroom Interior Design': 'বেডরুম ইন্টেরিয়র ডিজাইন',
    'Calm, restful bedrooms with built-in wardrobes, good storage, soft lighting and colours that help you unwind.':
        'বিল্ট-ইন ওয়ার্ডরোব, পর্যাপ্ত স্টোরেজ, নরম আলো ও প্রশান্তিদায়ক রঙে সাজানো শান্ত ও আরামদায়ক বেডরুম।',
    'Kitchen Interior Design': 'কিচেন ইন্টেরিয়র ডিজাইন',
    'Modern, easy-to-clean kitchens with efficient cabinet layouts, durable countertops and plenty of storage.':
        'কার্যকর কেবিনেট বিন্যাস, টেকসই কাউন্টারটপ ও প্রচুর স্টোরেজসহ আধুনিক ও সহজে পরিষ্কারযোগ্য রান্নাঘর।',
    'Dining Room Interior Design': 'ডাইনিং রুম ইন্টেরিয়র ডিজাইন',
    'Dining spaces sized for your family and guests, with the right table, lighting and decor for everyday meals and special occasions.':
        'আপনার পরিবার ও অতিথিদের উপযোগী ডাইনিং স্পেস, প্রতিদিনের খাবার ও বিশেষ উপলক্ষের জন্য মানানসই টেবিল, আলো ও সাজসজ্জাসহ।',
    'Bathroom & Washroom Interior Design': 'বাথরুম ও ওয়াশরুম ইন্টেরিয়র ডিজাইন',
    'Clean, functional bathrooms with quality fittings, waterproof finishes, smart storage and a fresh, modern look.':
        'মানসম্মত ফিটিংস, ওয়াটারপ্রুফ ফিনিশিং, বুদ্ধিদীপ্ত স্টোরেজ ও আধুনিক চেহারার পরিচ্ছন্ন ও কার্যকর বাথরুম।',
    'Ceiling & Lighting Design': 'সিলিং ও লাইটিং ডিজাইন',
    'False ceilings, cove lighting and light fittings planned together to create the right mood in every room.':
        'প্রতিটি রুমে সঠিক পরিবেশ তৈরি করতে ফলস সিলিং, কোভ লাইটিং ও লাইট ফিটিংস একসাথে পরিকল্পনা।',
    'Wall & Floor Decoration': 'দেয়াল ও মেঝে সাজসজ্জা',
    'Paint, wallpaper, wall panels, tiles and flooring chosen to match your style and stand up to daily use.':
        'আপনার রুচির সাথে মানানসই ও প্রতিদিনের ব্যবহারে টেকসই রং, ওয়ালপেপার, ওয়াল প্যানেল, টাইলস ও ফ্লোরিং।',
    'Custom Furniture Design': 'কাস্টম আসবাব ডিজাইন',
    'Furniture made to measure for your space, from TV units and wardrobes to sofas, beds and study tables.':
        'আপনার জায়গার মাপে তৈরি আসবাব: টিভি ইউনিট ও ওয়ার্ডরোব থেকে সোফা, খাট ও পড়ার টেবিল পর্যন্ত।',
    'Full Home Interior Design': 'সম্পূর্ণ বাড়ির ইন্টেরিয়র ডিজাইন',
    'A complete, coordinated design for your whole home, handled by one team from concept to handover.':
        'ধারণা থেকে হস্তান্তর পর্যন্ত একটি টিমের তত্ত্বাবধানে পুরো বাড়ির জন্য সমন্বিত ও পূর্ণাঙ্গ ডিজাইন।',
    '3D Interior Visualization & Design': 'থ্রিডি ইন্টেরিয়র ভিজ্যুয়ালাইজেশন ও ডিজাইন',
    'Realistic 3D views of your rooms so you can see colours, furniture and lighting before any work starts.':
        'আপনার রুমের বাস্তবসম্মত থ্রিডি ভিউ, যাতে কাজ শুরুর আগেই রং, আসবাব ও আলো দেখে নিতে পারেন।',
    'Home Decoration & Accessories': 'গৃহসজ্জা ও অ্যাক্সেসরিজ',
    'Curtains, rugs, artwork, plants and accessories that add the finishing touch and personality to your home.':
        'পর্দা, কার্পেট, শিল্পকর্ম, গাছ ও অ্যাক্সেসরিজ, যা আপনার বাড়িতে শেষ ছোঁয়া ও স্বকীয়তা যোগ করে।',
    'Interior Renovation & Remodeling': 'ইন্টেরিয়র সংস্কার ও পুনর্নির্মাণ',
    'Give an older home a fresh new look with updated layouts, finishes, fittings and furniture.':
        'হালনাগাদ বিন্যাস, ফিনিশিং, ফিটিংস ও আসবাব দিয়ে পুরনো বাড়িকে দিন নতুন রূপ।',

    // Construction material supply
    'We supply quality construction materials for homes, apartments, commercial buildings and public projects. From cement and steel to finishing materials and machinery, we source from trusted brands and manufacturers and deliver to your site on time, at fair prices.':
        'বাড়ি, অ্যাপার্টমেন্ট, বাণিজ্যিক ভবন ও সরকারি প্রকল্পের জন্য আমরা মানসম্মত নির্মাণ সামগ্রী সরবরাহ করি। সিমেন্ট ও রড থেকে শুরু করে ফিনিশিং সামগ্রী ও যন্ত্রপাতি পর্যন্ত, বিশ্বস্ত ব্র্যান্ড ও প্রস্তুতকারকের কাছ থেকে সংগ্রহ করে ন্যায্য মূল্যে সময়মতো আপনার সাইটে পৌঁছে দিই।',
    'Cement Supply': 'সিমেন্ট সরবরাহ',
    'Quality cement from trusted brands for foundations, structures, plastering and finishing work.':
        'ভিত্তি, কাঠামো, প্লাস্টার ও ফিনিশিং কাজের জন্য বিশ্বস্ত ব্র্যান্ডের মানসম্মত সিমেন্ট।',
    'Steel & Rod Supply': 'স্টিল ও রড সরবরাহ',
    'Deformed bars and structural steel of the right grade and size, as specified in your structural design.':
        'আপনার স্ট্রাকচারাল ডিজাইন অনুযায়ী সঠিক গ্রেড ও মাপের রড ও স্ট্রাকচারাল স্টিল।',
    'Sand, Stone & Aggregate Supply': 'বালু, পাথর ও অ্যাগ্রিগেট সরবরাহ',
    'Sylhet sand, local sand, stone chips and other aggregates, screened and delivered in the quantity you need.':
        'সিলেট বালু, লোকাল বালু, পাথরের চিপস ও অন্যান্য অ্যাগ্রিগেট, ছেঁকে প্রয়োজনীয় পরিমাণে সরবরাহ।',
    'Brick & Block Supply': 'ইট ও ব্লক সরবরাহ',
    'First-class bricks, concrete blocks and hollow blocks for strong, well-finished walls.':
        'মজবুত ও সুন্দর দেয়ালের জন্য প্রথম শ্রেণির ইট, কংক্রিট ব্লক ও হলো ব্লক।',
    'Plumbing & Sanitary Materials Supply': 'প্লাম্বিং ও স্যানিটারি সামগ্রী সরবরাহ',
    'Pipes, fittings, valves, water tanks and sanitary fixtures for kitchens, bathrooms and the whole building.':
        'রান্নাঘর, বাথরুম ও পুরো ভবনের জন্য পাইপ, ফিটিংস, ভালভ, পানির ট্যাংক ও স্যানিটারি ফিক্সচার।',
    'Electrical Materials Supply': 'ইলেকট্রিক্যাল সামগ্রী সরবরাহ',
    'Cables, wires, switches, sockets, distribution boards and light fittings from reliable brands.':
        'নির্ভরযোগ্য ব্র্যান্ডের ক্যাবল, তার, সুইচ, সকেট, ডিস্ট্রিবিউশন বোর্ড ও লাইট ফিটিংস।',
    'Tiles, Marble & Flooring Materials Supply':
        'টাইলস, মার্বেল ও ফ্লোরিং সামগ্রী সরবরাহ',
    'Floor and wall tiles, marble, granite and other flooring materials in a wide range of styles.':
        'বিভিন্ন ডিজাইনের ফ্লোর ও ওয়াল টাইলস, মার্বেল, গ্রানাইট ও অন্যান্য ফ্লোরিং সামগ্রী।',
    'Paint, Putty & Chemical Materials Supply': 'রং, পুটি ও কেমিক্যাল সামগ্রী সরবরাহ',
    'Interior and exterior paint, putty, primers, waterproofing and other construction chemicals.':
        'ভেতর ও বাইরের রং, পুটি, প্রাইমার, ওয়াটারপ্রুফিং ও অন্যান্য নির্মাণ কেমিক্যাল।',
    'Glass, Aluminum & Door-Window Materials Supply':
        'গ্লাস, অ্যালুমিনিয়াম ও দরজা-জানালা সামগ্রী সরবরাহ',
    'Glass, aluminium sections, thai aluminium frames, doors, windows and their fittings.':
        'গ্লাস, অ্যালুমিনিয়াম সেকশন, থাই অ্যালুমিনিয়াম ফ্রেম, দরজা, জানালা ও এগুলোর ফিটিংস।',
    'Interior & Decoration Materials Supply': 'ইন্টেরিয়র ও সাজসজ্জা সামগ্রী সরবরাহ',
    'Boards, laminates, wall panels, wallpaper and decorative materials for modern interiors.':
        'আধুনিক ইন্টেরিয়রের জন্য বোর্ড, ল্যামিনেট, ওয়াল প্যানেল, ওয়ালপেপার ও সাজসজ্জার সামগ্রী।',
    'Roofing & Ceiling Materials Supply': 'ছাদ ও সিলিং সামগ্রী সরবরাহ',
    'Roofing sheets, false ceiling boards, gypsum and insulation materials for roofs and ceilings.':
        'ছাদ ও সিলিংয়ের জন্য রুফিং শিট, ফলস সিলিং বোর্ড, জিপসাম ও ইনসুলেশন সামগ্রী।',
    'Construction Hardware & Accessories Supply':
        'নির্মাণ হার্ডওয়্যার ও অ্যাক্সেসরিজ সরবরাহ',
    'Nails, bolts, binding wire, tools, locks, hinges and all the small items every site needs.':
        'পেরেক, বোল্ট, বাইন্ডিং তার, যন্ত্রপাতি, তালা, কব্জা এবং প্রতিটি সাইটের প্রয়োজনীয় সব ছোট সামগ্রী।',
    'Ready-Mix Concrete & Precast Materials Supply':
        'রেডি-মিক্স কংক্রিট ও প্রিকাস্ট সামগ্রী সরবরাহ',
    'Ready-mix concrete and precast items such as pipes, slabs and kerbs for faster, consistent work.':
        'দ্রুত ও একই মানের কাজের জন্য রেডি-মিক্স কংক্রিট এবং পাইপ, স্ল্যাব ও কার্বের মতো প্রিকাস্ট সামগ্রী।',
    'Fire Safety & HVAC Materials Supply': 'অগ্নি নিরাপত্তা ও এইচভিএসি সামগ্রী সরবরাহ',
    'Fire extinguishers, alarms, sprinkler materials and air-conditioning and ventilation supplies.':
        'অগ্নিনির্বাপক যন্ত্র, অ্যালার্ম, স্প্রিংকলার সামগ্রী এবং এয়ার কন্ডিশনিং ও ভেন্টিলেশনের সরঞ্জাম।',
    'Construction Equipment & Machinery Supply':
        'নির্মাণ যন্ত্রপাতি ও মেশিনারি সরবরাহ',
    'Mixers, vibrators, scaffolding, lifting equipment and other machinery for sale or rent.':
        'মিক্সার, ভাইব্রেটর, স্ক্যাফোল্ডিং, উত্তোলন যন্ত্র ও অন্যান্য মেশিনারি, বিক্রয় বা ভাড়ায়।',
    'Material Procurement, Transportation & Delivery':
        'সামগ্রী ক্রয়, পরিবহন ও ডেলিভারি',
    'We source, compare, buy and transport materials for you, and deliver them to your site on schedule.':
        'আমরা আপনার হয়ে সামগ্রী খুঁজে, তুলনা করে, কিনে ও পরিবহন করে নির্ধারিত সময়ে আপনার সাইটে পৌঁছে দিই।',

    // Project estimate & profile
    'Before a housing project starts, you need to know what it will cost, how long it will take and whether it will pay off. We prepare detailed cost estimates, BOQs, budgets and timelines, and turn them into professional project and company profiles you can show to landowners, buyers, banks and investors.':
        'একটি আবাসন প্রকল্প শুরুর আগে জানা দরকার এর খরচ কত হবে, কত সময় লাগবে এবং এটি লাভজনক হবে কি না। আমরা বিস্তারিত খরচের প্রাক্কলন, BOQ, বাজেট ও সময়সূচি তৈরি করি এবং সেগুলোকে পেশাদার প্রকল্প ও কোম্পানি প্রোফাইলে রূপ দিই, যা আপনি জমির মালিক, ক্রেতা, ব্যাংক ও বিনিয়োগকারীদের দেখাতে পারেন।',
    'Site Survey & Feasibility Study': 'সাইট জরিপ ও সম্ভাব্যতা যাচাই',
    'We study the land, location, road access, soil and RAJUK rules (FAR, setbacks, height) to see what can be built and whether the project is viable.':
        'জমি, অবস্থান, রাস্তার সংযোগ, মাটি ও রাজউকের নিয়ম (FAR, সেটব্যাক, উচ্চতা) যাচাই করে আমরা দেখি কী নির্মাণ করা সম্ভব এবং প্রকল্পটি লাভজনক কি না।',
    'Construction Cost Estimate': 'নির্মাণ খরচের প্রাক্কলন',
    'A detailed estimate of the full building cost: piling, foundation, structure, brickwork, finishing, electrical, plumbing, lifts and generators.':
        'পুরো ভবনের খরচের বিস্তারিত হিসাব: পাইলিং, ফাউন্ডেশন, কাঠামো, ইটের কাজ, ফিনিশিং, ইলেকট্রিক্যাল, প্লাম্বিং, লিফট ও জেনারেটর।',
    'BOQ (Bill of Quantities) Preparation': 'BOQ (বিল অব কোয়ান্টিটিজ) প্রস্তুত',
    'An item-by-item list of every work and material with quantities and rates, ready for tenders, contractors and cost control.':
        'প্রতিটি কাজ ও সামগ্রীর পরিমাণ ও দরসহ আইটেমভিত্তিক তালিকা, যা টেন্ডার, ঠিকাদার ও খরচ নিয়ন্ত্রণের জন্য প্রস্তুত।',
    'Material Quantity & Rate Analysis': 'সামগ্রীর পরিমাণ ও দর বিশ্লেষণ',
    'Exact quantities of cement, rod, sand, brick, tiles and more, priced at current Dhaka market rates.':
        'সিমেন্ট, রড, বালু, ইট, টাইলস ইত্যাদির সঠিক পরিমাণ, ঢাকার বর্তমান বাজারদরে হিসাব করা।',
    'Project Budget & Cash Flow Planning': 'প্রকল্প বাজেট ও নগদ প্রবাহ পরিকল্পনা',
    'A month-by-month budget showing when money is needed and where it comes from: own funds, share instalments or bank loans.':
        'মাসভিত্তিক বাজেট, যেখানে দেখা যায় কখন অর্থ লাগবে এবং তা কোথা থেকে আসবে: নিজস্ব তহবিল, শেয়ারের কিস্তি বা ব্যাংক ঋণ।',
    'Construction Schedule & Timeline': 'নির্মাণ সময়সূচি ও সময়রেখা',
    'A clear work plan from approval and piling to handover, with milestones linked to payment and instalment dates.':
        'অনুমোদন ও পাইলিং থেকে হস্তান্তর পর্যন্ত স্পষ্ট কর্মপরিকল্পনা, পেমেন্ট ও কিস্তির তারিখের সাথে মিলিয়ে ধাপসহ।',
    'Sales Price & Profitability Analysis': 'বিক্রয়মূল্য ও লাভজনকতা বিশ্লেষণ',
    'Cost per square foot, suggested flat and share prices, expected sales income and profit, so you can price with confidence.':
        'প্রতি বর্গফুটের খরচ, প্রস্তাবিত ফ্ল্যাট ও শেয়ারের দাম, প্রত্যাশিত বিক্রয় আয় ও লাভ, যাতে আপনি আত্মবিশ্বাসের সাথে দাম নির্ধারণ করতে পারেন।',
    'Risk Assessment & Cost Control': 'ঝুঁকি মূল্যায়ন ও খরচ নিয়ন্ত্রণ',
    'We identify risks such as price rises and delays, add contingencies and track actual spending against the estimate.':
        'দাম বৃদ্ধি ও বিলম্বের মতো ঝুঁকি চিহ্নিত করি, আকস্মিক খরচের সংস্থান রাখি এবং প্রাক্কলনের সাথে প্রকৃত খরচ মিলিয়ে দেখি।',
    'Project Profile Preparation': 'প্রকল্প প্রোফাইল প্রস্তুত',
    'A complete project profile: location, plot and building details, floor plans, flat sizes, features, prices and payment schedule.':
        'সম্পূর্ণ প্রকল্প প্রোফাইল: অবস্থান, প্লট ও ভবনের বিবরণ, ফ্লোর প্ল্যান, ফ্ল্যাটের আকার, সুবিধাসমূহ, দাম ও পেমেন্ট সূচি।',
    'Company Profile Design': 'কোম্পানি প্রোফাইল ডিজাইন',
    'A professional company profile showing your history, management, RAJUK and REHAB credentials, completed and ongoing projects.':
        'পেশাদার কোম্পানি প্রোফাইল, যেখানে থাকে আপনার ইতিহাস, ব্যবস্থাপনা, রাজউক ও রিহ্যাবের স্বীকৃতি, সম্পন্ন ও চলমান প্রকল্পসমূহ।',
    'Bank Loan & Investor Proposal': 'ব্যাংক ঋণ ও বিনিয়োগকারী প্রস্তাবনা',
    'Project proposals with cost, cash flow and return figures in the format banks and investors expect.':
        'খরচ, নগদ প্রবাহ ও আয়ের হিসাবসহ প্রকল্প প্রস্তাবনা, ব্যাংক ও বিনিয়োগকারীরা যে ফরম্যাটে চান।',
    'Brochure & Presentation Materials': 'ব্রোশিওর ও উপস্থাপনা সামগ্রী',
    'Brochures, sales presentations and landowner proposals that explain your project clearly and win trust.':
        'ব্রোশিওর, বিক্রয় উপস্থাপনা ও জমির মালিকদের জন্য প্রস্তাবনা, যা আপনার প্রকল্প স্পষ্টভাবে তুলে ধরে এবং আস্থা অর্জন করে।',

    // Structural & electrical design
    'A safe building starts with a strong structure and a well-planned electrical system. Our structural and electrical engineers prepare complete designs and drawings for apartment buildings and housing projects, following the Bangladesh National Building Code (BNBC 2020), RAJUK requirements and DESCO/DPDC rules, so your building is safe, approved and ready to build.':
        'একটি নিরাপদ ভবনের শুরু মজবুত কাঠামো ও সুপরিকল্পিত বৈদ্যুতিক ব্যবস্থা থেকে। আমাদের স্ট্রাকচারাল ও ইলেকট্রিক্যাল প্রকৌশলীরা বাংলাদেশ জাতীয় ইমারত নির্মাণ বিধিমালা (BNBC 2020), রাজউকের শর্ত এবং ডেসকো/ডিপিডিসির নিয়ম মেনে অ্যাপার্টমেন্ট ভবন ও আবাসন প্রকল্পের সম্পূর্ণ ডিজাইন ও ড্রয়িং প্রস্তুত করেন, যাতে আপনার ভবন নিরাপদ, অনুমোদিত ও নির্মাণের জন্য প্রস্তুত থাকে।',
    'Structural Design': 'স্ট্রাকচারাল ডিজাইন',
    'Calculations and drawings that keep your building strong and safe for generations, including against earthquakes.':
        'হিসাব ও ড্রয়িং, যা ভূমিকম্পসহ সব পরিস্থিতিতে আপনার ভবনকে প্রজন্মের পর প্রজন্ম মজবুত ও নিরাপদ রাখে।',
    'Soil Test Review & Foundation Design': 'মাটি পরীক্ষা পর্যালোচনা ও ফাউন্ডেশন ডিজাইন',
    'We study the soil test report and choose the right foundation, whether shallow footing, mat or pile, for your land and building height.':
        'মাটি পরীক্ষার রিপোর্ট বিশ্লেষণ করে আপনার জমি ও ভবনের উচ্চতা অনুযায়ী সঠিক ফাউন্ডেশন বেছে নিই: শ্যালো ফুটিং, ম্যাট বা পাইল।',
    'Pile & Pile Cap Design': 'পাইল ও পাইল ক্যাপ ডিজাইন',
    'Pile type, length, diameter and number worked out from soil data and building load, with pile cap and grade beam details.':
        'মাটির তথ্য ও ভবনের লোড থেকে পাইলের ধরন, দৈর্ঘ্য, ব্যাস ও সংখ্যা নির্ধারণ, পাইল ক্যাপ ও গ্রেড বিমের বিবরণসহ।',
    'Column, Beam & Slab Design': 'কলাম, বিম ও স্ল্যাব ডিজাইন',
    'Sizes and reinforcement of every column, beam and slab, balanced for safety, usable floor space and construction cost.':
        'প্রতিটি কলাম, বিম ও স্ল্যাবের মাপ ও রড, নিরাপত্তা, ব্যবহারযোগ্য জায়গা ও নির্মাণ খরচের সমন্বয় রেখে।',
    'Earthquake-Resistant Design': 'ভূমিকম্প-সহনশীল ডিজাইন',
    'Seismic design to BNBC 2020 with shear walls and ductile detailing, essential for buildings in Dhaka.':
        'শিয়ার ওয়াল ও ডাক্টাইল ডিটেইলিংসহ BNBC 2020 অনুযায়ী ভূমিকম্প-সহনশীল ডিজাইন, যা ঢাকার ভবনের জন্য অপরিহার্য।',
    'Structural Analysis & Wind Load': 'স্ট্রাকচারাল বিশ্লেষণ ও বায়ুচাপ',
    'Full 3D computer analysis (ETABS, SAFE) of dead, live, wind and earthquake loads on the whole building.':
        'পুরো ভবনের ডেড, লাইভ, বায়ু ও ভূমিকম্প লোডের পূর্ণাঙ্গ 3D কম্পিউটার বিশ্লেষণ (ETABS, SAFE)।',
    'Basement & Retaining Wall Design': 'বেসমেন্ট ও রিটেইনিং ওয়াল ডিজাইন',
    'Basements, retaining walls and water-proofing details that hold back soil and water safely.':
        'বেসমেন্ট, রিটেইনিং ওয়াল ও ওয়াটারপ্রুফিংয়ের বিবরণ, যা মাটি ও পানি নিরাপদে আটকে রাখে।',
    'Staircase, Lift Core & Water Tank Design':
        'সিঁড়ি, লিফট কোর ও পানির ট্যাংক ডিজাইন',
    'Stairs, lift shafts, roof and underground water tanks and septic tanks designed as part of the structure.':
        'সিঁড়ি, লিফট শ্যাফট, ছাদ ও ভূগর্ভস্থ পানির ট্যাংক এবং সেপটিক ট্যাংক কাঠামোর অংশ হিসেবে ডিজাইন।',
    'Structural Drawings & Reinforcement Details': 'স্ট্রাকচারাল ড্রয়িং ও রডের বিবরণ',
    'Clear construction drawings with bar bending details that site engineers and contractors can follow easily.':
        'বার বেন্ডিং বিবরণসহ স্পষ্ট নির্মাণ ড্রয়িং, যা সাইট প্রকৌশলী ও ঠিকাদাররা সহজে অনুসরণ করতে পারেন।',
    'Structural Assessment & Retrofitting': 'স্ট্রাকচারাল মূল্যায়ন ও রেট্রোফিটিং',
    'Checking the strength of existing buildings and designing repairs or strengthening before adding floors.':
        'বিদ্যমান ভবনের শক্তি যাচাই এবং নতুন তলা যোগ করার আগে মেরামত বা শক্তিবৃদ্ধির ডিজাইন।',
    'Electrical Design': 'ইলেকট্রিক্যাল ডিজাইন',
    'Safe, efficient power for every flat and common area, planned from the main supply down to each switch and socket.':
        'প্রতিটি ফ্ল্যাট ও কমন এরিয়ার জন্য নিরাপদ ও সাশ্রয়ী বিদ্যুৎ, মূল সংযোগ থেকে প্রতিটি সুইচ ও সকেট পর্যন্ত পরিকল্পিত।',
    'Load Calculation & Power Planning': 'লোড হিসাব ও বিদ্যুৎ পরিকল্পনা',
    'We calculate the power each flat, lift, pump and common area needs and size the supply and cables to match.':
        'প্রতিটি ফ্ল্যাট, লিফট, পাম্প ও কমন এরিয়ার বিদ্যুৎ চাহিদা হিসাব করে সেই অনুযায়ী সংযোগ ও ক্যাবলের মাপ ঠিক করি।',
    'Electrical Layout Design': 'ইলেকট্রিক্যাল লেআউট ডিজাইন',
    'Positions of lights, fans, switches, sockets and AC points in every room, planned around the furniture layout.':
        'আসবাবপত্রের বিন্যাস মাথায় রেখে প্রতিটি রুমে লাইট, ফ্যান, সুইচ, সকেট ও এসি পয়েন্টের অবস্থান।',
    'Substation & Utility Connection': 'সাবস্টেশন ও বিদ্যুৎ সংযোগ',
    'Transformer, substation room and meter room design, and drawings for DESCO or DPDC connection approval.':
        'ট্রান্সফরমার, সাবস্টেশন রুম ও মিটার রুমের ডিজাইন এবং ডেসকো বা ডিপিডিসি সংযোগ অনুমোদনের ড্রয়িং।',
    'Generator & Changeover System': 'জেনারেটর ও চেঞ্জওভার ব্যবস্থা',
    'Generator size and automatic changeover so lifts, pumps, stairs and essential points keep running during power cuts.':
        'জেনারেটরের ক্ষমতা ও স্বয়ংক্রিয় চেঞ্জওভার, যাতে লোডশেডিংয়ের সময় লিফট, পাম্প, সিঁড়ি ও জরুরি পয়েন্ট চালু থাকে।',
    'Lift, Pump & Common Area Power': 'লিফট, পাম্প ও কমন এরিয়ার বিদ্যুৎ',
    'Power supply for lifts, water pumps, parking, lobby and stair lighting, with separate common meters.':
        'আলাদা কমন মিটারসহ লিফট, পানির পাম্প, পার্কিং, লবি ও সিঁড়ির আলোর বিদ্যুৎ সরবরাহ।',
    'Earthing & Lightning Protection': 'আর্থিং ও বজ্রপাত সুরক্ষা',
    'Earthing for the whole building and lightning arresters on the roof to protect people and equipment.':
        'মানুষ ও যন্ত্রপাতি সুরক্ষায় পুরো ভবনের আর্থিং এবং ছাদে বজ্রনিরোধক।',
    'Fire Alarm & Emergency Lighting': 'ফায়ার অ্যালার্ম ও জরুরি আলো',
    'Fire detection and alarm systems, exit signs and emergency lights designed to fire service requirements.':
        'ফায়ার সার্ভিসের শর্ত অনুযায়ী অগ্নি শনাক্তকরণ ও অ্যালার্ম ব্যবস্থা, এক্সিট সাইন ও জরুরি আলো।',
    'Intercom, CCTV, Internet & TV': 'ইন্টারকম, সিসিটিভি, ইন্টারনেট ও টিভি',
    'Low-voltage wiring for intercom, security cameras, internet and cable TV planned into every flat.':
        'প্রতিটি ফ্ল্যাটে ইন্টারকম, নিরাপত্তা ক্যামেরা, ইন্টারনেট ও ক্যাবল টিভির লো-ভোল্টেজ ওয়্যারিং পরিকল্পনা।',
    'Solar Power & Energy Saving': 'সোলার বিদ্যুৎ ও জ্বালানি সাশ্রয়',
    'Rooftop solar systems as required by RAJUK, and LED lighting and controls that lower electricity bills.':
        'রাজউকের শর্ত অনুযায়ী ছাদে সোলার ব্যবস্থা এবং বিদ্যুৎ বিল কমাতে এলইডি আলো ও নিয়ন্ত্রণ ব্যবস্থা।',
    'Single Line Diagrams & DB Schedules': 'সিঙ্গেল লাইন ডায়াগ্রাম ও ডিবি শিডিউল',
    'Single line diagrams, distribution board schedules and cable sizes for safe installation and easy maintenance.':
        'নিরাপদ স্থাপন ও সহজ রক্ষণাবেক্ষণের জন্য সিঙ্গেল লাইন ডায়াগ্রাম, ডিস্ট্রিবিউশন বোর্ড শিডিউল ও ক্যাবলের মাপ।',

    // ───────────── Business products ─────────────
    'Our Business Products': 'আমাদের ব্যবসায়িক সেবাসমূহ',
    'Land and flat solutions for owners, buyers and investors in and around Dhaka.':
        'ঢাকা ও আশেপাশে জমির মালিক, ক্রেতা ও বিনিয়োগকারীদের জন্য জমি ও ফ্ল্যাট সংক্রান্ত সমাধান।',
    'Hello, I would like to know more about {service}.':
        'হ্যালো, আমি {service} সম্পর্কে আরও জানতে চাই।',
    'Interested in {service}?': '{service}-এ আগ্রহী?',
    'Tell us what you need. Our team will get back to you with advice and the next steps.':
        'আপনার প্রয়োজন আমাদের জানান। আমাদের টিম পরামর্শ ও পরবর্তী ধাপসহ আপনার সাথে যোগাযোগ করবে।',
    'How we help you': 'আমরা যেভাবে সাহায্য করি',

    // Joint venture land development
    'Joint Venture Land Development': 'জয়েন্ট ভেঞ্চার ভূমি উন্নয়ন',
    'Partner with us to build on your land and receive a share of the finished apartments.':
        'আমাদের সাথে যৌথভাবে আপনার জমিতে ভবন নির্মাণ করুন এবং তৈরি অ্যাপার্টমেন্টের অংশ বুঝে নিন।',
    'Own land in Dhaka but not the time or budget to build? In a joint venture, you provide the land and we design, get approvals for and construct a modern building on it. When it is finished, you receive your agreed share of the apartments or commercial space, without spending on construction.':
        'ঢাকায় জমি আছে, কিন্তু ভবন নির্মাণের সময় বা বাজেট নেই? জয়েন্ট ভেঞ্চারে আপনি জমি দেন, আর আমরা সেখানে একটি আধুনিক ভবনের নকশা, অনুমোদন ও নির্মাণ করি। নির্মাণ শেষে নির্মাণ খরচ ছাড়াই আপনি চুক্তি অনুযায়ী অ্যাপার্টমেন্ট বা বাণিজ্যিক স্পেসের অংশ পান।',
    'Free land assessment': 'বিনামূল্যে জমি মূল্যায়ন',
    'We visit your land and check its size, road access, papers and building rules to see what can be built there.':
        'আমরা আপনার জমি সরেজমিনে দেখে এর আয়তন, রাস্তার সুবিধা, কাগজপত্র ও ইমারত বিধিমালা যাচাই করি, যাতে বোঝা যায় সেখানে কী নির্মাণ করা সম্ভব।',
    'Fair sharing agreement': 'ন্যায্য ভাগাভাগির চুক্তি',
    'A clear, written agreement on your share of the apartments or space, and any signing money, agreed with you in advance.':
        'অ্যাপার্টমেন্ট বা স্পেসে আপনার অংশ এবং সাইনিং মানি (যদি থাকে) নিয়ে আগে থেকেই আপনার সাথে স্পষ্ট লিখিত চুক্তি।',
    'Legal documentation': 'আইনি কাগজপত্র',
    'Registered joint venture agreement and power of attorney, prepared with experienced legal advisers.':
        'অভিজ্ঞ আইন উপদেষ্টাদের মাধ্যমে প্রস্তুতকৃত রেজিস্টার্ড জয়েন্ট ভেঞ্চার চুক্তি ও পাওয়ার অব অ্যাটর্নি।',
    'Design & approvals': 'নকশা ও অনুমোদন',
    'Our team prepares the architectural and structural design and handles RAJUK and other approvals.':
        'আমাদের টিম স্থাপত্য ও স্ট্রাকচারাল নকশা তৈরি করে এবং রাজউকসহ অন্যান্য অনুমোদনের কাজ সম্পন্ন করে।',
    'Quality construction': 'মানসম্মত নির্মাণ',
    'Construction with quality materials under engineer supervision, with regular progress updates for you.':
        'প্রকৌশলীর তত্ত্বাবধানে মানসম্মত সামগ্রী দিয়ে নির্মাণ, এবং নিয়মিত অগ্রগতির তথ্য আপনাকে জানানো।',
    'On-time handover': 'সময়মতো হস্তান্তর',
    'Your apartments are handed over as agreed, with utility connections ready to move in or rent out.':
        'চুক্তি অনুযায়ী আপনার অ্যাপার্টমেন্ট হস্তান্তর করা হয়, ইউটিলিটি সংযোগসহ বসবাস বা ভাড়া দেওয়ার উপযোগী অবস্থায়।',

    // Land buy & sell
    'Land Buy & Sell': 'জমি ক্রয়-বিক্রয়',
    'Buy or sell land safely, with verified papers and support until registration.':
        'যাচাইকৃত কাগজপত্র ও রেজিস্ট্রেশন পর্যন্ত সহায়তাসহ নিরাপদে জমি কিনুন বা বিক্রি করুন।',
    'Buying or selling land in Bangladesh needs care. We help buyers find the right plot and help owners sell at a fair price, with every document checked and the whole process handled transparently from first visit to registration.':
        'বাংলাদেশে জমি কেনা-বেচায় সতর্কতা প্রয়োজন। আমরা ক্রেতাদের সঠিক প্লট খুঁজে পেতে এবং মালিকদের ন্যায্য মূল্যে বিক্রি করতে সাহায্য করি, প্রতিটি কাগজ যাচাই করে এবং প্রথম পরিদর্শন থেকে রেজিস্ট্রেশন পর্যন্ত পুরো প্রক্রিয়া স্বচ্ছভাবে সম্পন্ন করে।',
    'Verified land listings': 'যাচাইকৃত জমির তালিকা',
    'Residential and commercial plots in and around Dhaka, visited and checked by our team.':
        'ঢাকা ও আশেপাশে আবাসিক ও বাণিজ্যিক প্লট, আমাদের টিম সরেজমিনে দেখে যাচাই করেছে।',
    'Document & ownership check': 'কাগজপত্র ও মালিকানা যাচাই',
    'We check the deed, khatian, porcha, mutation and land tax records so you know the land is clean.':
        'দলিল, খতিয়ান, পর্চা, নামজারি ও খাজনার রেকর্ড আমরা যাচাই করি, যাতে আপনি নিশ্চিত হন জমিটি নিষ্কণ্টক।',
    'Fair price guidance': 'ন্যায্য মূল্যের পরামর্শ',
    'Advice on the market value of the land based on location, size, road access and recent sales.':
        'অবস্থান, আয়তন, রাস্তার সুবিধা ও সাম্প্রতিক বিক্রয়ের ভিত্তিতে জমির বাজারমূল্য সম্পর্কে পরামর্শ।',
    'Marketing for sellers': 'বিক্রেতাদের জন্য মার্কেটিং',
    'We present your land to genuine buyers through our website, network and marketing.':
        'আমাদের ওয়েবসাইট, নেটওয়ার্ক ও মার্কেটিংয়ের মাধ্যমে আপনার জমি প্রকৃত ক্রেতাদের সামনে তুলে ধরি।',
    'Negotiation & deal support': 'দরদাম ও চুক্তিতে সহায়তা',
    'We help both sides agree on price, payment terms and timeline in a clear, written way.':
        'মূল্য, পরিশোধের শর্ত ও সময়সীমা নিয়ে উভয় পক্ষকে স্পষ্ট লিখিত সমঝোতায় পৌঁছাতে সাহায্য করি।',
    'Registration & mutation': 'রেজিস্ট্রেশন ও নামজারি',
    'Support with deed registration at the sub-registry office and mutation in the new owner’s name.':
        'সাব-রেজিস্ট্রি অফিসে দলিল রেজিস্ট্রেশন এবং নতুন মালিকের নামে নামজারিতে সহায়তা।',

    // Land share sell
    'Land Share Sell': 'জমির শেয়ার বিক্রয়',
    'Own a share of land in a good location with a smaller budget.':
        'কম বাজেটে ভালো লোকেশনে জমির একটি অংশের মালিক হোন।',
    'Buying a full plot in Dhaka is out of reach for many families. With a land share, you buy a defined portion of a larger plot together with other owners, so you can own land in a good location with a smaller budget and benefit as its value grows.':
        'ঢাকায় পুরো একটি প্লট কেনা অনেক পরিবারের সাধ্যের বাইরে। জমির শেয়ারে আপনি অন্য মালিকদের সাথে মিলে একটি বড় প্লটের নির্দিষ্ট অংশ কেনেন, ফলে কম বাজেটে ভালো লোকেশনে জমির মালিক হতে পারেন এবং জমির মূল্য বাড়ার সুফল পান।',
    'Smaller budget, real ownership': 'কম বাজেট, প্রকৃত মালিকানা',
    'Buy only the share you can afford, while owning a real part of land in a good area.':
        'সামর্থ্য অনুযায়ী শুধু আপনার অংশটুকু কিনুন, আর ভালো এলাকায় জমির প্রকৃত অংশের মালিক হোন।',
    'Registered share documents': 'রেজিস্টার্ড শেয়ারের কাগজপত্র',
    'Your share is clearly written in a registered deed, so your ownership is legally protected.':
        'রেজিস্টার্ড দলিলে আপনার অংশ স্পষ্টভাবে লেখা থাকে, তাই আপনার মালিকানা আইনগতভাবে সুরক্ষিত।',
    'Verified land': 'যাচাইকৃত জমি',
    'Every plot offered in shares is checked for clean ownership papers and access before sale.':
        'শেয়ারে বিক্রি হওয়া প্রতিটি প্লটের মালিকানার কাগজপত্র ও যাতায়াত সুবিধা বিক্রির আগে যাচাই করা হয়।',
    'Transparent information': 'স্বচ্ছ তথ্য',
    'Clear details on the plot size, number of shares, price per share and other owners.':
        'প্লটের আয়তন, শেয়ারের সংখ্যা, প্রতি শেয়ারের মূল্য ও অন্য মালিকদের সম্পর্কে স্পষ্ট তথ্য।',
    'Future development': 'ভবিষ্যৎ উন্নয়ন',
    'Share owners can later develop the land together, for example through a joint venture building.':
        'শেয়ার মালিকরা পরবর্তীতে একসাথে জমিটি উন্নয়ন করতে পারেন, যেমন জয়েন্ট ভেঞ্চারে ভবন নির্মাণের মাধ্যমে।',
    'Resale support': 'পুনঃবিক্রয়ে সহায়তা',
    'If you want to sell your share later, we help you find a buyer and complete the transfer.':
        'পরে আপনার শেয়ার বিক্রি করতে চাইলে আমরা ক্রেতা খুঁজে দিতে ও হস্তান্তর সম্পন্ন করতে সাহায্য করি।',

    // Secondary flat buy & sell
    'Secondary Flat Buy & Sell': 'সেকেন্ডারি ফ্ল্যাট ক্রয়-বিক্রয়',
    'Buy or sell a ready, used apartment with valuation and full paperwork support.':
        'মূল্যায়ন ও পূর্ণ কাগজপত্র সহায়তাসহ রেডি (পুরাতন) অ্যাপার্টমেন্ট কিনুন বা বিক্রি করুন।',
    'Looking for a ready flat you can move into now, or want to sell your existing apartment? We handle secondary (resale) flats from start to finish: valuation, finding the right buyer or flat, checking documents and completing the registration.':
        'এখনই ওঠার মতো রেডি ফ্ল্যাট খুঁজছেন, নাকি আপনার বর্তমান অ্যাপার্টমেন্ট বিক্রি করতে চান? সেকেন্ডারি (পুনঃবিক্রয়) ফ্ল্যাটের পুরো কাজ আমরা শুরু থেকে শেষ পর্যন্ত করি: মূল্যায়ন, সঠিক ক্রেতা বা ফ্ল্যাট খোঁজা, কাগজপত্র যাচাই এবং রেজিস্ট্রেশন সম্পন্ন করা।',
    'Flat valuation': 'ফ্ল্যাটের মূল্যায়ন',
    'A realistic price for the flat based on location, size, building age, condition and recent sales.':
        'অবস্থান, আয়তন, ভবনের বয়স, অবস্থা ও সাম্প্রতিক বিক্রয়ের ভিত্তিতে ফ্ল্যাটের বাস্তবসম্মত মূল্য।',
    'Verified flat listings': 'যাচাইকৃত ফ্ল্যাটের তালিকা',
    'Ready apartments across Dhaka, visited and checked by our team before we show them to you.':
        'ঢাকা জুড়ে রেডি অ্যাপার্টমেন্ট, আপনাকে দেখানোর আগে আমাদের টিম সরেজমিনে দেখে যাচাই করে।',
    'Legal & document check': 'আইনি ও কাগজপত্র যাচাই',
    'We check the deed, mutation, building approval, utility bills and service charge dues.':
        'দলিল, নামজারি, ভবনের অনুমোদন, ইউটিলিটি বিল এবং সার্ভিস চার্জের বকেয়া আমরা যাচাই করি।',
    'Buyer search & marketing': 'ক্রেতা খোঁজা ও মার্কেটিং',
    'For sellers: photos, listing on our website and promotion to genuine, interested buyers.':
        'বিক্রেতাদের জন্য: ছবি তোলা, আমাদের ওয়েবসাইটে তালিকাভুক্তি এবং প্রকৃত আগ্রহী ক্রেতাদের কাছে প্রচার।',
    'We help agree the price, payment schedule and handover date, and put it all in writing.':
        'মূল্য, পরিশোধের সময়সূচি ও হস্তান্তরের তারিখ নির্ধারণে সাহায্য করি এবং সবকিছু লিখিত আকারে রাখি।',
    'Registration & handover': 'রেজিস্ট্রেশন ও হস্তান্তর',
    'Support with deed registration, transfer of utilities and handing over the keys.':
        'দলিল রেজিস্ট্রেশন, ইউটিলিটি হস্তান্তর ও চাবি বুঝিয়ে দেওয়ায় সহায়তা।',

    // ───────────── Projects ─────────────
    'Our projects': 'আমাদের প্রকল্প',
    '{status} projects': '{status} প্রকল্প',
    '{status} project': '{status} প্রকল্প',
    'No projects to show here yet.': 'এখানে দেখানোর মতো কোনো প্রকল্প এখনও নেই।',
    'Interested in one of our projects?': 'আমাদের কোনো প্রকল্পে আগ্রহী?',
    'All projects': 'সকল প্রকল্প',
    'Hello, I am interested in the {project} project.':
        'হ্যালো, আমি {project} প্রকল্পটিতে আগ্রহী।',
    'Radient Housing project': 'Radient Housing-এর প্রকল্প',
    'Interested in {project}?': '{project}-এ আগ্রহী?',
    'Talk to our team about prices, floor plans and booking.':
        'মূল্য, ফ্লোর প্ল্যান ও বুকিং সম্পর্কে আমাদের টিমের সাথে কথা বলুন।',
    'About the project': 'প্রকল্প সম্পর্কে',
    'Land area': 'জমির পরিমাণ',
    Floors: 'তলা',
    'Apartment size': 'অ্যাপার্টমেন্টের আয়তন',
    'Project type': 'প্রকল্পের ধরন',
    'Project details': 'প্রকল্পের বিবরণ',
    Orientation: 'মুখ (দিক)',
    'Number of apartments': 'অ্যাপার্টমেন্টের সংখ্যা',
    'Room details': 'রুমের বিবরণ',
    Balconies: 'বারান্দা',
    Handover: 'হস্তান্তর',
    Gallery: 'গ্যালারি',
    'Project location': 'প্রকল্পের অবস্থান',
    'Map of {project}': '{project}-এর মানচিত্র',
    'Project video': 'প্রকল্পের ভিডিও',
    'Video of {project}': '{project}-এর ভিডিও',
    Residential: 'আবাসিক',
    'Plot no.': 'প্লট নং',
    Nearby: 'কাছাকাছি',
    Registration: 'রেজিস্ট্রেশন',
    'Construction start': 'নির্মাণ শুরু',
    'Share & payment details': 'শেয়ার ও পেমেন্টের বিবরণ',
    'Total shares': 'মোট শেয়ার',
    'Price per share': 'প্রতি শেয়ারের মূল্য',
    'Booking money per share': 'প্রতি শেয়ারের বুকিং মানি',
    'Final amount before registration': 'রেজিস্ট্রেশনের আগে চূড়ান্ত পরিশোধ',
    'Construction cost per share': 'প্রতি শেয়ারের নির্মাণ খরচ',
    'Land area per share': 'প্রতি শেয়ারের জমির পরিমাণ',
    'Car parking per share': 'প্রতি শেয়ারে কার পার্কিং',

    // Friend's Park details (values exactly as given by the client)
    'Block-N (Ext), Road 69, Bashundhara R/A, Dhaka':
        'ব্লক-এন (এক্সটেনশন), রোড ৬৯, বসুন্ধরা আ/এ, ঢাকা',
    '77, 78, 79, 108, 109, 110': '৭৭, ৭৮, ৭৯, ১০৮, ১০৯, ১১০',
    'Near Bashundhara Medical College & Stadium':
        'বসুন্ধরা মেডিকেল কলেজ ও স্টেডিয়ামের কাছে',
    '30 Katha': '৩০ কাঠা',
    'B+G+13 (15 storied)': 'বি+জি+১৩ (১৫ তলা)',
    '78': '৭৮',
    '2500 sft (approx.)': '২৫০০ বর্গফুট (প্রায়)',
    '4 Bedrooms, 1 Dining room, 1 Living room, 1 Kitchen, 4 Verandas, 4 Toilets':
        '৪টি বেডরুম, ১টি ডাইনিং রুম, ১টি লিভিং রুম, ১টি কিচেন, ৪টি বারান্দা, ৪টি টয়লেট',
    '10 January 2027 (tentative)': '১০ জানুয়ারি ২০২৭ (সম্ভাব্য)',
    'June 2027 (tentative)': 'জুন ২০২৭ (সম্ভাব্য)',
    'December 2031 (tentative)': 'ডিসেম্বর ২০৩১ (সম্ভাব্য)',
    'Tk 50,00,000 (50 Lac)': '৳ ৫০,০০,০০০ (৫০ লাখ)',
    'Tk 5,00,000 (5 Lac)': '৳ ৫,০০,০০০ (৫ লাখ)',
    'Tk 45,00,000 (45 Lac)': '৳ ৪৫,০০,০০০ (৪৫ লাখ)',
    'Tk 55–60 Lac (approx.)': '৳ ৫৫–৬০ লাখ (প্রায়)',
    '276.92 sft': '২৭৬.৯২ বর্গফুট',
    '1': '১',

    // Project page: features, materials and utilities (Friend's Park)
    'General features & amenities': 'সাধারণ বৈশিষ্ট্য ও সুবিধাসমূহ',
    '(Optional)': '(ঐচ্ছিক)',
    'Construction materials': 'নির্মাণ সামগ্রী',
    Utilities: 'ইউটিলিটি সুবিধা',
    'Strength: {value}': 'শক্তি: {value}',
    'Main door': 'প্রধান দরজা',
    'Wooden, imported best quality standard wood':
        'কাঠের, আমদানিকৃত সেরা মানের স্ট্যান্ডার্ড কাঠ',
    'Other doors': 'অন্যান্য দরজা',
    "Flush door / shareholder's choice": 'ফ্লাশ ডোর / শেয়ারহোল্ডারের পছন্দ',
    'Bathroom doors': 'বাথরুমের দরজা',
    "Plastic door / shareholder's choice": 'প্লাস্টিক ডোর / শেয়ারহোল্ডারের পছন্দ',
    Windows: 'জানালা',
    'Clear glass aluminium with mosquito net':
        'মশারির নেটসহ স্বচ্ছ কাচের অ্যালুমিনিয়াম',
    Grill: 'গ্রিল',
    "Square & flat MS bar combination / shareholder's choice":
        'স্কয়ার ও ফ্ল্যাট এমএস বারের সমন্বয় / শেয়ারহোল্ডারের পছন্দ',
    'Bathroom fittings': 'বাথরুম ফিটিংস',
    'Kitchen fittings': 'কিচেন ফিটিংস',
    "All Bangladeshi made, best quality / shareholder's choice":
        'সব বাংলাদেশে তৈরি, সেরা মানের / শেয়ারহোল্ডারের পছন্দ',
    'Floor tiles': 'ফ্লোর টাইলস',
    'Bangladeshi best quality / RAK or equivalent':
        'বাংলাদেশি সেরা মানের / RAK বা সমমানের',
    Stairs: 'সিঁড়ি',
    'Best quality Bangladeshi tiles with MS railing':
        'এমএস রেলিংসহ সেরা মানের বাংলাদেশি টাইলস',
    'Elevator & lobby': 'লিফট ও লবি',
    'Floor tiles, wall granite': 'ফ্লোরে টাইলস, দেয়ালে গ্রানাইট',
    'Painting & polishing': 'রং ও পলিশ',
    'Outside fair face; inside plastic paint or equivalent':
        'বাইরে ফেয়ার ফেস; ভেতরে প্লাস্টিক পেইন্ট বা সমমানের',
    Elevator: 'লিফট',
    'Mitsubishi or equivalent': 'Mitsubishi বা সমমানের',
    Generator: 'জেনারেটর',
    'Best quality, Germany made, required capacity (Perkins or equivalent)':
        'সেরা মানের, জার্মানিতে তৈরি, প্রয়োজনীয় ক্ষমতাসম্পন্ন (Perkins বা সমমানের)',
    Substation: 'সাবস্টেশন',
    'Standard quality, as per design requirements':
        'ডিজাইনের প্রয়োজন অনুযায়ী মানসম্মত',
    'Water pump': 'পানির পাম্প',
    'Best quality Bangladeshi pump': 'সেরা মানের বাংলাদেশি পাম্প',
    'Ground floor': 'নিচতলা',
    'Heavy duty parking tiles': 'হেভি ডিউটি পার্কিং টাইলস',
    'Roof top': 'ছাদ',
    'Modern facilities with a roof top garden': 'ছাদবাগানসহ আধুনিক সুবিধা',
    'Other facilities': 'অন্যান্য সুবিধা',
    'As per standards': 'মান অনুযায়ী',
    'Imported stone chips': 'আমদানিকৃত পাথরের কুচি',
    '1st class machine made bricks': 'প্রথম শ্রেণির মেশিনে তৈরি ইট',
    'Sylhet & white sand': 'সিলেট ও সাদা বালু',
    '500W rebar': '৫০০W রড',
    'Best quality cement (Scan / Holcim / Crown)':
        'সেরা মানের সিমেন্ট (Scan / Holcim / Crown)',
    'As per design requirements': 'ডিজাইনের প্রয়োজন অনুযায়ী',
    'Electricity supply': 'বিদ্যুৎ সরবরাহ',
    'Gas supply if possible / cylinder provision':
        'সম্ভব হলে গ্যাস সরবরাহ / সিলিন্ডারের ব্যবস্থা',
    'Water supply': 'পানি সরবরাহ',
    'Floor plans': 'ফ্লোর প্ল্যান',
    '(Click a plan to see it full size)': '(পূর্ণ আকারে দেখতে প্ল্যানে ক্লিক করুন)',
    '1st – 13th floor plan': '১ম – ১৩তম তলার ফ্লোর প্ল্যান',
    'Ground floor plan': 'নিচতলার ফ্লোর প্ল্যান',
    'Basement floor plan': 'বেসমেন্টের ফ্লোর প্ল্যান',

    'Project name to be added': 'প্রকল্পের নাম যোগ করা হবে',
    'Add a short description of this ongoing project here.':
        'এই চলমান প্রকল্পের একটি সংক্ষিপ্ত বিবরণ এখানে যোগ করুন।',
    'Add a short description of this completed project here.':
        'এই সম্পন্ন প্রকল্পের একটি সংক্ষিপ্ত বিবরণ এখানে যোগ করুন।',

    // ───────────── About ─────────────
    'Your trusted partner for property in Dhaka':
        'ঢাকায় প্রপার্টির জন্য আপনার বিশ্বস্ত সঙ্গী',
    'Radient Housing Limited is a RAJUK-enlisted real estate developer and REHAB member in Dhaka. We build quality apartments, sell flats and land shares, and develop land together with landowners, with clear documents and honest dealing from the first meeting to handover.':
        'Radient Housing Limited ঢাকার একটি রাজউক তালিকাভুক্ত রিয়েল এস্টেট ডেভেলপার ও রিহ্যাব সদস্য। আমরা মানসম্মত অ্যাপার্টমেন্ট নির্মাণ করি, ফ্ল্যাট ও জমির শেয়ার বিক্রি করি এবং জমির মালিকদের সাথে যৌথভাবে জমি উন্নয়ন করি; প্রথম সাক্ষাৎ থেকে হস্তান্তর পর্যন্ত স্বচ্ছ কাগজপত্র ও সৎ লেনদেনের সাথে।',
    'Browse properties': 'প্রপার্টি দেখুন',
    'What we stand for': 'আমাদের মূল্যবোধ',
    'Reception of the Radient Housing Limited office':
        'Radient Housing Limited অফিসের অভ্যর্থনা কক্ষ',
    'Work area in the Radient Housing Limited office':
        'Radient Housing Limited অফিসের কর্মস্থল',
    'Verified properties': 'যাচাইকৃত প্রপার্টি',
    'We visit and check every listing so what you see is what you get.':
        'আমরা প্রতিটি প্রপার্টি সরেজমিনে দেখে যাচাই করি, তাই আপনি যা দেখেন তা-ই পান।',
    'Honest advice': 'সৎ পরামর্শ',
    'Clear prices, fair agreements and no hidden charges, ever.':
        'স্পষ্ট মূল্য, ন্যায্য চুক্তি এবং কখনোই কোনো লুকানো খরচ নেই।',

    // Our Story
    'Building homes, and trust, in Dhaka': 'ঢাকায় বাড়ি গড়ি, আস্থাও গড়ি',
    'Radient Housing Limited is a property and construction company based in Shantinagar, Dhaka. We help people rent, buy, design and build, with one local team that stays with you at every step.':
        'Radient Housing Limited ঢাকার শান্তিনগরে অবস্থিত একটি প্রপার্টি ও নির্মাণ প্রতিষ্ঠান। ভাড়া, কেনা, ডিজাইন ও নির্মাণে আমরা মানুষকে সাহায্য করি, আর প্রতিটি ধাপে আপনার পাশে থাকে আমাদের একটি স্থানীয় টিম।',
    'Meet our management': 'আমাদের ব্যবস্থাপনা পরিষদ',
    'Radient Housing residential tower': 'Radient Housing আবাসিক টাওয়ার',
    'Our journey': 'আমাদের যাত্রা',
    'Where we come from': 'আমাদের পথচলা',
    'How it started': 'যেভাবে শুরু',
    'Radient Housing Limited began with a simple idea: finding or building a home in Dhaka should be honest, clear and stress-free.':
        'Radient Housing Limited-এর শুরু একটি সহজ ভাবনা থেকে: ঢাকায় বাড়ি খোঁজা বা নির্মাণ হওয়া উচিত সৎ, স্পষ্ট ও চাপমুক্ত।',
    'Growing our services': 'সেবার পরিধি বৃদ্ধি',
    'From rentals and sales we grew into architecture, engineering, interior design, construction consulting and material supply.':
        'ভাড়া ও বিক্রয় থেকে আমরা স্থাপত্য, প্রকৌশল, ইন্টেরিয়র ডিজাইন, নির্মাণ পরামর্শ ও নির্মাণ সামগ্রী সরবরাহে প্রসারিত হয়েছি।',
    'Built on trust': 'আস্থার ভিত্তিতে গড়া',
    'Families, expatriates, companies and property owners rely on our local team for verified properties and fair advice.':
        'যাচাইকৃত প্রপার্টি ও ন্যায্য পরামর্শের জন্য পরিবার, প্রবাসী, প্রতিষ্ঠান ও প্রপার্টির মালিকরা আমাদের স্থানীয় টিমের উপর নির্ভর করেন।',
    'Our mission': 'আমাদের লক্ষ্য',
    'To make every property journey in Bangladesh transparent, safe and simple, from the first design to handing over the keys.':
        'প্রথম নকশা থেকে চাবি হস্তান্তর পর্যন্ত, বাংলাদেশে প্রতিটি প্রপার্টি যাত্রাকে স্বচ্ছ, নিরাপদ ও সহজ করে তোলা।',
    'Our vision': 'আমাদের স্বপ্ন',
    'To be the most trusted housing and construction partner in Dhaka, known for quality, honesty and customer care.':
        'মান, সততা ও গ্রাহকসেবার জন্য পরিচিত ঢাকার সবচেয়ে বিশ্বস্ত আবাসন ও নির্মাণ সঙ্গী হওয়া।',

    // Management
    'Board of Directors': 'পরিচালনা পর্ষদ',
    'An experienced leadership team that brings together property, engineering and customer service.':
        'প্রপার্টি, প্রকৌশল ও গ্রাহকসেবার সমন্বয়ে গঠিত একটি অভিজ্ঞ নেতৃত্ব দল।',
    'Read our story': 'আমাদের গল্প পড়ুন',
    Chairman: 'চেয়ারম্যান',
    'Vice Chairman': 'ভাইস চেয়ারম্যান',
    'Managing Director': 'ব্যবস্থাপনা পরিচালক',
    'Deputy Managing Director': 'উপ-ব্যবস্থাপনা পরিচালক',
    // Chairman's message (client's text, 2026-12-09)
    'At Radient Housing Limited, our vision is to redefine the standards of real estate development in Bangladesh by delivering projects that combine modern design, quality construction, and lasting value. We believe that a home is more than just a structure—it is a place where dreams are built and futures are shaped.':
        'Radient Housing Limited-এ আমাদের লক্ষ্য হলো আধুনিক নকশা, মানসম্পন্ন নির্মাণ ও দীর্ঘস্থায়ী মূল্যের সমন্বয়ে প্রকল্প উপহার দিয়ে বাংলাদেশে আবাসন উন্নয়নের মান নতুনভাবে সংজ্ঞায়িত করা। আমরা বিশ্বাস করি, একটি বাড়ি কেবল একটি স্থাপনা নয়—এটি এমন একটি জায়গা যেখানে স্বপ্ন গড়ে ওঠে এবং ভবিষ্যৎ রূপ পায়।',
    'Our commitment to excellence, transparency, and customer satisfaction drives every aspect of our work. With a focus on innovation and sustainability, we aim to create developments that not only meet the needs of today but also stand strong for generations to come.':
        'শ্রেষ্ঠত্ব, স্বচ্ছতা ও গ্রাহক সন্তুষ্টির প্রতি আমাদের অঙ্গীকার আমাদের কাজের প্রতিটি ক্ষেত্রকে এগিয়ে নেয়। উদ্ভাবন ও টেকসই উন্নয়নের ওপর গুরুত্ব দিয়ে আমরা এমন প্রকল্প গড়তে চাই, যা শুধু আজকের প্রয়োজনই মেটাবে না, প্রজন্মের পর প্রজন্ম দৃঢ়ভাবে টিকে থাকবে।',
    'We sincerely thank our valued clients and partners for their trust and continued support as we move forward with confidence and ambition.':
        'আত্মবিশ্বাস ও উচ্চাকাঙ্ক্ষা নিয়ে এগিয়ে চলার পথে আস্থা ও অব্যাহত সহযোগিতার জন্য আমাদের সম্মানিত গ্রাহক ও অংশীদারদের আন্তরিক ধন্যবাদ জানাই।',
    'Show more': 'আরও দেখুন',
    'Show less': 'কম দেখুন',
    'Supports the Chairman in guiding the company and its growth.':
        'প্রতিষ্ঠান পরিচালনা ও এর প্রবৃদ্ধিতে চেয়ারম্যানকে সহায়তা করেন।',
    'Leads the company day to day and oversees every project.':
        'প্রতিদিনের কার্যক্রমে প্রতিষ্ঠানের নেতৃত্ব দেন এবং প্রতিটি প্রকল্প তত্ত্বাবধান করেন।',
    'Works with the Managing Director to run operations and projects.':
        'কার্যক্রম ও প্রকল্প পরিচালনায় ব্যবস্থাপনা পরিচালকের সাথে কাজ করেন।',
    Director: 'পরিচালক',
    'Serves on the board and helps guide the company and its projects.':
        'পরিচালনা পর্ষদের সদস্য হিসেবে প্রতিষ্ঠান ও এর প্রকল্পগুলো পরিচালনায় সহায়তা করেন।',
    // Our Team section (employees added in admin → Team)
    'Our Team': 'আমাদের টিম',
    'Meet the people who build your home':
        'যারা আপনার বাড়ি গড়েন, তাদের সাথে পরিচিত হোন',
    'Our engineers and staff are here to help. Call, WhatsApp or email them directly.':
        'আমাদের প্রকৌশলী ও কর্মীরা আপনাকে সাহায্য করতে প্রস্তুত। সরাসরি কল, হোয়াটসঅ্যাপ বা ইমেইল করুন।',
    Email: 'ইমেইল',
    Engineer: 'প্রকৌশলী',
    'Civil Engineer': 'সিভিল প্রকৌশলী',

    // ───────────── Contact ─────────────
    'Chat now': 'এখনই চ্যাট করুন',
    'E-mail': 'ইমেইল',
    Office: 'অফিস',
    "We'd love to hear from you": 'আপনার কথা শুনতে আমরা আগ্রহী',
    "Questions about a property, or want to list yours? Send us a message and we'll reply within a few hours.":
        'কোনো প্রপার্টি নিয়ে প্রশ্ন আছে, বা আপনার প্রপার্টি তালিকাভুক্ত করতে চান? আমাদের বার্তা পাঠান, কয়েক ঘণ্টার মধ্যেই উত্তর দেব।',
    'Full name': 'পূর্ণ নাম',
    'Phone (optional)': 'ফোন (ঐচ্ছিক)',
    Subject: 'বিষয়',
    Message: 'বার্তা',
    'Send message': 'বার্তা পাঠান',
    'Office location': 'অফিসের অবস্থান',

    // ───────────── For property owners ─────────────
    'List your property': 'আপনার প্রপার্টি তালিকাভুক্ত করুন',
    'For property owners': 'প্রপার্টির মালিকদের জন্য',
    'Have a property to rent or sell?': 'ভাড়া বা বিক্রির জন্য প্রপার্টি আছে?',
    'Post it on {site} and reach people looking for homes, offices and commercial space in Dhaka. Our team reviews every listing before it goes live.':
        '{site}-এ পোস্ট করুন এবং ঢাকায় বাড়ি, অফিস ও বাণিজ্যিক স্পেস খুঁজছেন এমন মানুষের কাছে পৌঁছান। প্রকাশের আগে আমাদের টিম প্রতিটি প্রপার্টি যাচাই করে।',
    'Go to my properties': 'আমার প্রপার্টিতে যান',
    'Create owner account': 'মালিক অ্যাকাউন্ট খুলুন',
    'I already have an account': 'আমার অ্যাকাউন্ট আছে',
    'How it works': 'যেভাবে কাজ করে',
    'Why list with us': 'কেন আমাদের সাথে তালিকাভুক্ত করবেন',
    'Prefer to talk to someone?': 'সরাসরি কথা বলতে চান?',
    'Call or message us and our team can add your property for you.':
        'আমাদের কল বা মেসেজ করুন, আমাদের টিম আপনার হয়ে প্রপার্টি যোগ করে দেবে।',
    'Create your owner account': 'আপনার মালিক অ্যাকাউন্ট খুলুন',
    'Sign up with your name, e-mail and phone number. It takes less than a minute.':
        'নাম, ইমেইল ও ফোন নম্বর দিয়ে সাইন আপ করুন। এক মিনিটও লাগবে না।',
    'Add your property': 'আপনার প্রপার্টি যোগ করুন',
    'Fill in the details: price, size, rooms, location and a few good photos.':
        'বিস্তারিত তথ্য দিন: মূল্য, আয়তন, রুম, অবস্থান এবং কয়েকটি ভালো ছবি।',
    'We review and publish': 'আমরা যাচাই করে প্রকাশ করি',
    'Our team checks every listing (we may call you), then puts it live on the website.':
        'আমাদের টিম প্রতিটি প্রপার্টি যাচাই করে (আপনাকে কল করা হতে পারে), তারপর ওয়েবসাইটে প্রকাশ করে।',
    'Reach serious tenants and buyers': 'আগ্রহী ভাড়াটিয়া ও ক্রেতাদের কাছে পৌঁছান',
    'Families, expats and companies search our site for homes and offices across Dhaka.':
        'ঢাকা জুড়ে বাড়ি ও অফিসের জন্য পরিবার, প্রবাসী ও প্রতিষ্ঠান আমাদের সাইটে খোঁজেন।',
    'Every listing is checked': 'প্রতিটি প্রপার্টি যাচাই করা হয়',
    'We review all properties before they go live, so visitors trust what they see.':
        'প্রকাশের আগে আমরা সব প্রপার্টি যাচাই করি, তাই দর্শকরা যা দেখেন তাতে আস্থা রাখতে পারেন।',
    'Track your listing': 'আপনার প্রপার্টির খোঁজ রাখুন',
    'See the review status and how many people viewed your property in your account.':
        'আপনার অ্যাকাউন্টে যাচাইয়ের অবস্থা এবং কতজন আপনার প্রপার্টি দেখেছেন তা দেখুন।',
    'Edit any time': 'যেকোনো সময় সম্পাদনা করুন',
    'Update the price or photos whenever you want. Changes are reviewed again before going live.':
        'যখন খুশি মূল্য বা ছবি হালনাগাদ করুন। প্রকাশের আগে পরিবর্তনগুলো আবার যাচাই করা হয়।',

    // ───────────── Saved homes ─────────────
    'Homes you saved on this device. Tap the ♡ on any listing to add it here.':
        'এই ডিভাইসে আপনার সংরক্ষিত বাড়ি। যেকোনো প্রপার্টির ♡ চাপলে এখানে যোগ হবে।',
    "You haven't saved any homes yet.": 'আপনি এখনও কোনো বাড়ি সংরক্ষণ করেননি।',
};
