<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('fortune_history', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->unsignedBigInteger('fortune_id');
            $table->timestamp('shown_at')->useCurrent();
            
            // Relaciones
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('fortune_id')->references('id')->on('fortunes')->onDelete('cascade');
            
            // Índices para mejorar consultas
            $table->index('user_id');
            $table->index('fortune_id');
            $table->index('shown_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fortune_history');
    }
};