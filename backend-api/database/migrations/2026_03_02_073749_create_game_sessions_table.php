<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('game_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lesson_plan_id')
                  ->nullable()
                  ->constrained('lesson_plans')
                  ->onDelete('set null');
            $table->foreignId('teacher_id')
                  ->nullable()
                  ->constrained('teachers')
                  ->onDelete('set null');
            $table->foreignId('game_id')
                  ->nullable()
                  ->constrained('games')
                  ->onDelete('set null');

            $table->jsonb('game_content');

            $table->foreignId('projector_video_id')
                  ->nullable()
                  ->constrained('projector_media')
                  ->onDelete('set null');
            $table->foreignId('projector_audio_id')
                  ->nullable()
                  ->constrained('projector_media')
                  ->onDelete('set null');
            $table->string('game_mode', 30)->default('individual');
            $table->string('status', 20)->default('waiting'); // waiting, playing, finished
            $table->timestamp('started_at')->nullable();
            $table->timestamp('ended_at')->nullable();
            $table->timestamps();

            $table->index('lesson_plan_id');
            $table->index('teacher_id');
            $table->index('game_id');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('game_sessions');
    }
};
