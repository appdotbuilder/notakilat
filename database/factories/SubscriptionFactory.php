<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Subscription>
 */
class SubscriptionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $plan = $this->faker->randomElement(['free', 'pro']);
        $isActive = $this->faker->boolean(80);
        
        $startsAt = null;
        $endsAt = null;
        
        if ($plan === 'pro' && $isActive) {
            $startsAt = $this->faker->dateTimeBetween('-1 month', 'now');
            $endsAt = $this->faker->dateTimeBetween('now', '+1 month');
        }

        return [
            'user_id' => User::factory(),
            'plan' => $plan,
            'starts_at' => $startsAt,
            'ends_at' => $endsAt,
            'is_active' => $isActive,
            'monthly_invoice_count' => $this->faker->numberBetween(0, 15),
            'monthly_expense_count' => $this->faker->numberBetween(0, 25),
        ];
    }
}