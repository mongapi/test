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
        Schema::create('games', function (Blueprint $table) {
            $table->id();
            
            // Foreign Keys
            $table->foreignId('teacher_id')
                  ->nullable()  
                  ->constrained('teachers')
                  ->onDelete('set null');  
                  
            $table->foreignId('game_type_id')
                  ->constrained('game_types')
                  ->onDelete('restrict');
            
            $table->string('name');
            $table->text('description')->nullable();
            $table->jsonb('game_content');
            
            $table->foreignId('projector_video_id')
                  ->nullable()
                  ->constrained('projector_media')
                  ->onDelete('set null');
                  
            $table->foreignId('projector_audio_id')
                  ->nullable()
                  ->constrained('projector_media')
                  ->onDelete('set null');
            
            // Estado
            $table->boolean('is_active')->default(true);
            $table->integer('times_played')->default(0);
            
            $table->timestamps();
            
            // Índices
            $table->index('teacher_id');
            $table->index('game_type_id');
            $table->index('is_active');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('games');
    }

};
