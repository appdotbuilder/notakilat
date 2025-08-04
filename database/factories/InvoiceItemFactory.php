<?php

namespace Database\Factories;

use App\Models\Invoice;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\InvoiceItem>
 */
class InvoiceItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $services = [
            'Website Development',
            'Logo Design',
            'SEO Optimization',
            'Content Writing',
            'Social Media Management',
            'Mobile App Development',
            'Graphic Design',
            'Consultation Services',
            'Maintenance & Support',
            'Digital Marketing'
        ];

        $quantity = $this->faker->numberBetween(1, 10);
        $price = $this->faker->randomFloat(2, 50000, 1000000);
        $total = $quantity * $price;

        return [
            'invoice_id' => Invoice::factory(),
            'description' => $this->faker->randomElement($services),
            'quantity' => $quantity,
            'price' => $price,
            'total' => $total,
        ];
    }
}