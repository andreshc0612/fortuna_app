<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        // Crear usuario admin si no existe
        User::firstOrCreate(
            ['email' => 'admin@fortuna.com'],
            [
                'name' => 'Administrador',
                'password' => Hash::make('admin123'),
                'role' => 'admin'
            ]
        );

        // Crear usuario normal de prueba
        User::firstOrCreate(
            ['email' => 'usuario@fortuna.com'],
            [
                'name' => 'Usuario Test',
                'password' => Hash::make('user123'),
                'role' => 'usuario'
            ]
        );
    }
}