<?php

namespace Database\Seeders;


use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class TeacherSeeder extends Seeder
{
    
    public function run(): void
    {
        DB::table('teachers')->insert([
            [
                'name' => 'María Gómez',
                'email' => 'profe@mongame.com',
                'password' => Hash::make('password123'),
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'name' => 'Javi Salvador',
                'email' => 'javi@mongame.com',
                'password' => Hash::make('password123'),
                'created_at' => now(),
                'updated_at' => now()
            ]
        ]);
    }
}
