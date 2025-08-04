<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Profile>
 */
class ProfileFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'business_name' => $this->faker->company(),
            'logo' => null,
            'address' => $this->faker->address(),
            'phone' => $this->faker->phoneNumber(),
            'bank_name' => $this->faker->randomElement(['BCA', 'BNI', 'BRI', 'Mandiri', 'CIMB Niaga']),
            'bank_account_number' => $this->faker->numerify('##########'),
            'bank_account_name' => $this->faker->name(),
        ];
    }
}