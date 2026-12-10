<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Radient Housing's own projects (e.g. Friend's Park), shown on the
 * Projects pages and in the home page "Our Projects" section.
 * Managed by the admin at /admin/projects.
 *
 * Most detail fields are plain text written exactly as the client gives
 * them (e.g. "B+G+13 (15 storied)"), so they are strings, not numbers.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('status')->default('upcoming')->comment('upcoming, ongoing or completed');
            $table->string('type')->default('Residential');
            $table->string('location');
            $table->string('image')->comment('Web path of the cover photo, e.g. /storage/projects/x.jpg');
            $table->text('summary')->nullable();
            $table->text('description')->nullable()->comment('Paragraphs separated by a blank line');

            // Key facts (all optional, shown only when filled in)
            $table->string('land_area')->nullable();
            $table->string('floors')->nullable();
            $table->string('apartment_size')->nullable();
            $table->string('plot')->nullable();
            $table->string('nearby')->nullable();
            $table->string('orientation')->nullable();
            $table->string('apartments')->nullable();
            $table->string('rooms')->nullable();
            $table->string('balconies')->nullable();
            $table->string('registration')->nullable();
            $table->string('construction_start')->nullable();
            $table->string('handover')->nullable();

            // Lists (JSON): [{label, value}] rows, plain lists and photos
            $table->json('share_details')->nullable();
            $table->json('amenities')->nullable();
            $table->json('materials')->nullable();
            $table->string('strength')->nullable();
            $table->json('utilities')->nullable();
            $table->json('floor_plans')->nullable()->comment('[{title, image}]');
            $table->json('gallery')->nullable()->comment('List of photo web paths');

            $table->string('map_location')->nullable();
            $table->string('video_url')->nullable();
            // Lower numbers come first; the home page shows the first three
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
