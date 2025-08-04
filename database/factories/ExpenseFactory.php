<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Expense>
 */
class ExpenseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = [
            'Marketing',
            'Supplies',
            'Rent',
            'Transport',
            'Utilities',
            'Food & Beverages',
            'Professional Services',
            'Equipment',
            'Software',
            'Other'
        ];

        $descriptions = [
            'Marketing' => ['Facebook Ads', 'Google Ads', 'Flyer Printing', 'Business Cards'],
            'Supplies' => ['Office Supplies', 'Stationery', 'Paper', 'Ink Cartridges'],
            'Rent' => ['Office Rent', 'Warehouse Rent', 'Co-working Space'],
            'Transport' => ['Fuel', 'Taxi', 'Public Transport', 'Delivery'],
            'Utilities' => ['Electricity', 'Internet', 'Phone Bill', 'Water'],
            'Food & Beverages' => ['Client Meeting', 'Team Lunch', 'Coffee'],
            'Professional Services' => ['Legal Consultation', 'Accounting', 'Banking Fees'],
            'Equipment' => ['Laptop', 'Monitor', 'Keyboard', 'Mouse'],
            'Software' => ['Subscription', 'License', 'Tools', 'Apps'],
            'Other' => ['Miscellaneous', 'Unexpected Cost', 'Emergency']
        ];

        $category = $this->faker->randomElement($categories);
        $description = $this->faker->randomElement($descriptions[$category]);

        return [
            'user_id' => User::factory(),
            'expense_date' => $this->faker->dateTimeBetween('-3 months', 'now'),
            'category' => $category,
            'amount' => $this->faker->randomFloat(2, 10000, 500000),
            'description' => $description,
        ];
    }
}