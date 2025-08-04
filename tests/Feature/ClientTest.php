<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Client;
use App\Models\Subscription;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ClientTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_view_clients_page(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->get('/clients');

        $response->assertStatus(200);
    }

    public function test_authenticated_user_can_create_client(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create(['user_id' => $user->id]);

        $clientData = [
            'name' => 'PT Test Company',
            'email' => 'contact@testcompany.com',
            'phone' => '0812345678',
            'address' => 'Jl. Test No. 123, Jakarta',
        ];

        $response = $this->actingAs($user)->post('/clients', $clientData);

        $this->assertDatabaseHas('clients', [
            'user_id' => $user->id,
            'name' => 'PT Test Company',
            'email' => 'contact@testcompany.com',
        ]);

        $response->assertRedirect();
    }

    public function test_client_name_is_required(): void
    {
        $user = User::factory()->create();
        Subscription::factory()->create(['user_id' => $user->id]);

        $response = $this->actingAs($user)->post('/clients', [
            'email' => 'test@example.com',
        ]);

        $response->assertSessionHasErrors(['name']);
    }

    public function test_user_can_only_access_their_own_clients(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        
        Subscription::factory()->create(['user_id' => $user1->id]);
        Subscription::factory()->create(['user_id' => $user2->id]);

        $client = Client::factory()->create(['user_id' => $user2->id]);

        $response = $this->actingAs($user1)->get("/clients/{$client->id}");

        $response->assertStatus(404);
    }
}