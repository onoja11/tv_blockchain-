<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

      User::create([
            'name' => 'Main Factory Admin',
            'email' => 'factory@company.com',
            'password' => Hash::make('password123'),
            'role' => 'factory',
            'wallet_address' => '0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266',
        ]);

        // 2. Create a Truck Driver (Account #1)
        User::create([
            'name' => 'John the Driver',
            'email' => 'driver@truck.com',
            'password' => Hash::make('password123'),
            'role' => 'driver',
            'wallet_address' => '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
        ]);

        // 3. Create a Warehouse Manager (Account #2)
        User::create([
            'name' => 'Sarah Warehouse Mgr',
            'email' => 'warehouse@storage.com',
            'password' => Hash::make('password123'),
            'role' => 'manager',
            'wallet_address' => '0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc',
        ]);

        // 4. Create an Inspector (Account #3)
        User::create([
            'name' => 'Quality Inspector',
            'email' => 'inspector@check.com',
            'password' => Hash::make('password123'),
            'role' => 'manager',
            'wallet_address' => '0x90f79bf6eb2c4f870365e785982e1f101e93b906',
        ]);
    }
}
