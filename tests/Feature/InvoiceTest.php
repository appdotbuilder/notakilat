<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Client;
use App\Models\Invoice;
use App\Models\Subscription;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class InvoiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_view_invoices_page(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->get('/invoices');

        $response->assertStatus(200);
    }

    public function test_authenticated_user_can_create_invoice(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create([
            'user_id' => $user->id,
            'plan' => 'pro',
            'is_active' => true,
        ]);
        
        $client = Client::factory()->create(['user_id' => $user->id]);

        $invoiceData = [
            'client_id' => $client->id,
            'issue_date' => now()->format('Y-m-d'),
            'due_date' => now()->addDays(30)->format('Y-m-d'),
            'items' => [
                [
                    'description' => 'Web Development',
                    'quantity' => 1,
                    'price' => 1000000,
                ]
            ],
            'discount_percentage' => 0,
            'tax_percentage' => 10,
            'notes' => 'Test invoice',
        ];

        $response = $this->actingAs($user)->post('/invoices', $invoiceData);

        $this->assertDatabaseHas('invoices', [
            'user_id' => $user->id,
            'client_id' => $client->id,
        ]);

        $response->assertRedirect();
    }

    public function test_user_cannot_create_invoice_beyond_free_limit(): void
    {
        $user = User::factory()->create();
        $subscription = Subscription::factory()->create([
            'user_id' => $user->id,
            'plan' => 'free',
            'monthly_invoice_count' => 5, // At the limit
            'is_active' => true,
        ]);
        
        $client = Client::factory()->create(['user_id' => $user->id]);

        $invoiceData = [
            'client_id' => $client->id,
            'issue_date' => now()->format('Y-m-d'),
            'due_date' => now()->addDays(30)->format('Y-m-d'),
            'items' => [
                [
                    'description' => 'Web Development',
                    'quantity' => 1,
                    'price' => 1000000,
                ]
            ],
        ];

        $response = $this->actingAs($user)->post('/invoices', $invoiceData);

        $response->assertSessionHasErrors(['limit']);
    }

    public function test_invoice_number_is_generated_correctly(): void
    {
        $invoiceNumber = Invoice::generateInvoiceNumber();
        
        $this->assertMatchesRegularExpression('/^INV-\d{4}-\d{3}$/', $invoiceNumber);
    }
}