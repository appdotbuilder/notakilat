<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Subscription;
use Illuminate\Database\Seeder;

class SubscriptionSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Create subscriptions for all users who don't have one
        $usersWithoutSubscriptions = User::whereDoesntHave('subscription')->get();
        
        foreach ($usersWithoutSubscriptions as $user) {
            Subscription::create([
                'user_id' => $user->id,
                'plan' => 'free',
                'is_active' => true,
                'monthly_invoice_count' => 0,
                'monthly_expense_count' => 0,
            ]);
        }
    }
}