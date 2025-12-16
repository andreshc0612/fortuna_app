<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            FortuneSeeder::class,      // Primero los mensajes de fortuna
            AdminUserSeeder::class,    // Luego los usuarios (admin y usuario test)
        ]);
    }
}
