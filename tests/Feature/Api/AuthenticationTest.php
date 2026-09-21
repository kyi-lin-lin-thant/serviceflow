<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;

uses(RefreshDatabase::class);

test('login with valid credentials', function () {
    $user = User::factory()->create([
        'email' => 'api.test@example.com',
        'password' => 'TestPassword123!',
    ]);

    $response = $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'TestPassword123!',
    ]);

    $response->assertSuccessful()
        ->assertJson(['message' => 'Login successful.'])
        ->assertJsonStructure(['message', 'token', 'user']);
});

test('rejects an invalid password', function () {
    $user = User::factory()->create([
        'email' => 'api.test@example.com',
        'password' => 'TestPassword123!',
    ]);

    $response = $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'WrongPassword123!',
    ]);

    $response
        ->assertUnprocessable()
        ->assertJson([
            'message' => 'The provided credentials are incorrect.',
        ]);
});

test('rejects an invalid email', function () {
    $response = $this->postJson('/api/login', [
        'email' => 'wrong@example.com',
        'password' => 'TestPassword123!',
    ]);

    $response
        ->assertUnprocessable()
        ->assertJson([
            'message' => 'The provided credentials are incorrect.',
        ]);
});

test('requires authentication to access bookings', function () {
    $response = $this->getJson('/api/bookings');

    $response
        ->assertUnauthorized()
        ->assertJson([
            'message' => 'Unauthenticated.',
        ]);
});

test('allows an authenticated user to access bookings', function () {
    $user = User::factory()->create();

    Sanctum::actingAs($user);

    $response = $this->getJson('/api/bookings');

    $response->assertSuccessful();
});

test('validates login credentials', function () {
    $response = $this->postJson('/api/login', [
        'email' => 'not-an-email',
        'password' => '',
    ]);

    $response
        ->assertUnprocessable()
        ->assertJsonValidationErrors([
            'email',
            'password',
        ]);
});
