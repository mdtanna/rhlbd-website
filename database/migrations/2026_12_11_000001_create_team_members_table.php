<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * People shown on the Management page (/about/management) who the admin can
 * add, edit and delete at /admin/team:
 *  - "director": extra Directors, shown in the board cards after the
 *    Vice Chairman, Managing Director and Deputy Managing Director
 *  - "employee": staff such as engineers, shown in the "Our Team" section
 *    below the board, with their phone, WhatsApp, email and social links
 *
 * The Chairman and the top 3 positions stay written in
 * resources/js/pages/public/management.tsx (they rarely change).
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->string('group')->default('employee')->comment('director or employee');
            $table->string('name');
            $table->string('role')->comment('Job title, e.g. Director, Civil Engineer');
            $table->string('photo')->nullable()->comment('Uploaded "team/x.jpg" or built-in "/images/team/x.jpg"');
            $table->text('bio')->nullable();

            // Contact details (all optional, shown only when filled in)
            $table->string('phone')->nullable();
            $table->string('whatsapp')->nullable();
            $table->string('email')->nullable();
            $table->string('facebook_url')->nullable();
            $table->string('linkedin_url')->nullable();
            $table->string('instagram_url')->nullable();

            // Lower numbers come first within their group
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('team_members');
    }
};
