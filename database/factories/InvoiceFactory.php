<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Client;
use App\Models\Invoice;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Invoice>
 */
class InvoiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $subtotal = $this->faker->randomFloat(2, 500000, 5000000);
        $discountPercentage = $this->faker->randomFloat(2, 0, 10);
        $discountAmount = $subtotal * $discountPercentage / 100;
        $taxableAmount = $subtotal - $discountAmount;
        $taxPercentage = $this->faker->randomElement([0, 10, 11]);
        $taxAmount = $taxableAmount * $taxPercentage / 100;
        $totalAmount = $taxableAmount + $taxAmount;

        $issueDate = $this->faker->dateTimeBetween('-3 months', 'now');
        $dueDate = $this->faker->dateTimeBetween($issueDate, '+1 month');

        return [
            'user_id' => User::factory(),
            'client_id' => Client::factory(),
            'invoice_number' => Invoice::generateInvoiceNumber(),
            'issue_date' => $issueDate,
            'due_date' => $dueDate,
            'subtotal' => $subtotal,
            'discount_percentage' => $discountPercentage,
            'discount_amount' => $discountAmount,
            'tax_percentage' => $taxPercentage,
            'tax_amount' => $taxAmount,
            'total_amount' => $totalAmount,
            'status' => $this->faker->randomElement(['draft', 'sent', 'paid', 'overdue']),
            'notes' => $this->faker->optional()->sentence(),
        ];
    }
}