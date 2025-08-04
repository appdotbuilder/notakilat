<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Profile;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Expense;
use App\Models\Subscription;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create a test user
        $user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        // Create profile for test user
        Profile::factory()->create([
            'user_id' => $user->id,
            'business_name' => 'PT Test Company',
        ]);

        // Create subscription for test user
        Subscription::factory()->create([
            'user_id' => $user->id,
            'plan' => 'pro',
            'is_active' => true,
            'starts_at' => now()->subMonth(),
            'ends_at' => now()->addMonth(),
            'monthly_invoice_count' => 3,
            'monthly_expense_count' => 8,
        ]);

        // Create clients for test user
        $clients = Client::factory(5)->create([
            'user_id' => $user->id,
        ]);

        // Create invoices for test user
        foreach ($clients as $client) {
            $invoices = Invoice::factory(random_int(1, 3))->create([
                'user_id' => $user->id,
                'client_id' => $client->id,
            ]);

            // Create invoice items for each invoice
            foreach ($invoices as $invoice) {
                InvoiceItem::factory(random_int(1, 4))->create([
                    'invoice_id' => $invoice->id,
                ]);
            }
        }

        // Create expenses for test user
        Expense::factory(20)->create([
            'user_id' => $user->id,
        ]);

        // Create additional users with data
        $additionalUsers = User::factory(3)->create();
        
        foreach ($additionalUsers as $additionalUser) {
            // Create profile
            Profile::factory()->create([
                'user_id' => $additionalUser->id,
            ]);

            // Create subscription
            Subscription::factory()->create([
                'user_id' => $additionalUser->id,
            ]);

            // Create clients
            $userClients = Client::factory(random_int(2, 5))->create([
                'user_id' => $additionalUser->id,
            ]);

            // Create invoices and items
            foreach ($userClients as $client) {
                $userInvoices = Invoice::factory(random_int(1, 3))->create([
                    'user_id' => $additionalUser->id,
                    'client_id' => $client->id,
                ]);

                foreach ($userInvoices as $invoice) {
                    InvoiceItem::factory(random_int(1, 3))->create([
                        'invoice_id' => $invoice->id,
                    ]);
                }
            }

            // Create expenses
            Expense::factory(random_int(5, 15))->create([
                'user_id' => $additionalUser->id,
            ]);
        }
    }
}