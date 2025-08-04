<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreClientRequest;
use App\Http\Requests\UpdateClientRequest;
use App\Models\Client;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClientController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $clients = $request->user()
            ->clients()
            ->withCount('invoices')
            ->latest()
            ->paginate(10);
        
        return Inertia::render('clients/index', [
            'clients' => $clients
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('clients/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreClientRequest $request)
    {
        $client = $request->user()->clients()->create($request->validated());

        return redirect()->route('clients.show', $client)
            ->with('success', 'Klien berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, Client $client)
    {
        // Ensure user owns this client
        if ($client->user_id !== $request->user()->id) {
            abort(404);
        }

        $client->load(['invoices' => function ($query) {
            $query->latest()->take(10);
        }]);
        
        return Inertia::render('clients/show', [
            'client' => $client
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Client $client)
    {
        // Ensure user owns this client
        if ($client->user_id !== $request->user()->id) {
            abort(404);
        }
        
        return Inertia::render('clients/edit', [
            'client' => $client
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateClientRequest $request, Client $client)
    {
        // Ensure user owns this client
        if ($client->user_id !== $request->user()->id) {
            abort(404);
        }

        $client->update($request->validated());

        return redirect()->route('clients.show', $client)
            ->with('success', 'Klien berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Client $client)
    {
        // Ensure user owns this client
        if ($client->user_id !== $request->user()->id) {
            abort(404);
        }

        $client->delete();

        return redirect()->route('clients.index')
            ->with('success', 'Klien berhasil dihapus.');
    }
}