<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Expense;
use App\Models\Subscription;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExpenseTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_view_expenses_page(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->get('/expenses');

        $response->assertStatus(200);
    }

    public function test_authenticated_user_can_create_expense(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create([
            'user_id' => $user->id,
            'plan' => 'pro',
            'is_active' => true,
        ]);

        $expenseData = [
            'expense_date' => now()->format('Y-m-d'),
            'category' => 'Marketing',
            'amount' => 500000,
            'description' => 'Facebook Ads Campaign',
        ];

        $response = $this->actingAs($user)->post('/expenses', $expenseData);

        $this->assertDatabaseHas('expenses', [
            'user_id' => $user->id,
            'category' => 'Marketing',
            'amount' => 500000,
        ]);

        $response->assertRedirect();
    }

    public function test_user_cannot_create_expense_beyond_free_limit(): void
    {
        $user = User::factory()->create();
        $subscription = Subscription::factory()->create([
            'user_id' => $user->id,
            'plan' => 'free',
            'monthly_expense_count' => 20, // At the limit
            'is_active' => true,
        ]);

        $expenseData = [
            'expense_date' => now()->format('Y-m-d'),
            'category' => 'Marketing',
            'amount' => 500000,
            'description' => 'Facebook Ads Campaign',
        ];

        $response = $this->actingAs($user)->post('/expenses', $expenseData);

        $response->assertSessionHasErrors(['limit']);
    }

    public function test_expense_requires_valid_data(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->post('/expenses', []);

        $response->assertSessionHasErrors([
            'expense_date',
            'category',
            'amount',
            'description',
        ]);
    }
}