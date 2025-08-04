<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreInvoiceRequest;
use App\Http\Requests\UpdateInvoiceRequest;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class InvoiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $invoices = $request->user()
            ->invoices()
            ->with('client')
            ->when($request->status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(10);
        
        return Inertia::render('invoices/index', [
            'invoices' => $invoices,
            'filters' => $request->only(['status'])
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $clients = $request->user()->clients()->orderBy('name')->get();
        
        return Inertia::render('invoices/create', [
            'clients' => $clients,
            'invoice_number' => Invoice::generateInvoiceNumber()
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreInvoiceRequest $request)
    {
        $user = $request->user();
        
        // Check subscription limits
        $subscription = $user->subscription;
        if ($subscription && !$subscription->can_create_invoice) {
            return redirect()->back()
                ->withErrors(['limit' => 'Anda telah mencapai batas maksimal invoice untuk bulan ini.']);
        }

        $data = $request->validated();
        
        return DB::transaction(function () use ($data, $user) {
            // Calculate totals
            $subtotal = 0;
            foreach ($data['items'] as $item) {
                $subtotal += $item['quantity'] * $item['price'];
            }
            
            $discountAmount = $subtotal * ($data['discount_percentage'] ?? 0) / 100;
            $taxableAmount = $subtotal - $discountAmount;
            $taxAmount = $taxableAmount * ($data['tax_percentage'] ?? 0) / 100;
            $totalAmount = $taxableAmount + $taxAmount;

            // Create invoice
            /** @var \App\Models\Invoice $invoice */
            $invoice = $user->invoices()->create([
                'client_id' => $data['client_id'],
                'invoice_number' => Invoice::generateInvoiceNumber(),
                'issue_date' => $data['issue_date'],
                'due_date' => $data['due_date'],
                'subtotal' => $subtotal,
                'discount_percentage' => $data['discount_percentage'] ?? 0,
                'discount_amount' => $discountAmount,
                'tax_percentage' => $data['tax_percentage'] ?? 0,
                'tax_amount' => $taxAmount,
                'total_amount' => $totalAmount,
                'notes' => $data['notes'] ?? null,
            ]);

            // Create invoice items
            foreach ($data['items'] as $item) {
                $invoice->items()->create([
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                    'total' => $item['quantity'] * $item['price'],
                ]);
            }

            // Update subscription count
            if ($user->subscription) {
                $user->subscription->increment('monthly_invoice_count');
            }

            return redirect()->route('invoices.show', $invoice)
                ->with('success', 'Invoice berhasil dibuat.');
        });
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, Invoice $invoice)
    {
        // Ensure user owns this invoice
        if ($invoice->user_id !== $request->user()->id) {
            abort(404);
        }

        $invoice->load(['client', 'items', 'user.profile']);
        
        return Inertia::render('invoices/show', [
            'invoice' => $invoice
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Invoice $invoice)
    {
        // Ensure user owns this invoice
        if ($invoice->user_id !== $request->user()->id) {
            abort(404);
        }

        $clients = $request->user()->clients()->orderBy('name')->get();
        $invoice->load(['client', 'items']);
        
        return Inertia::render('invoices/edit', [
            'invoice' => $invoice,
            'clients' => $clients
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateInvoiceRequest $request, Invoice $invoice)
    {
        // Ensure user owns this invoice
        if ($invoice->user_id !== $request->user()->id) {
            abort(404);
        }

        $data = $request->validated();
        
        return DB::transaction(function () use ($data, $invoice) {
            // Calculate totals
            $subtotal = 0;
            foreach ($data['items'] as $item) {
                $subtotal += $item['quantity'] * $item['price'];
            }
            
            $discountAmount = $subtotal * ($data['discount_percentage'] ?? 0) / 100;
            $taxableAmount = $subtotal - $discountAmount;
            $taxAmount = $taxableAmount * ($data['tax_percentage'] ?? 0) / 100;
            $totalAmount = $taxableAmount + $taxAmount;

            // Update invoice
            $invoice->update([
                'client_id' => $data['client_id'],
                'issue_date' => $data['issue_date'],
                'due_date' => $data['due_date'],
                'subtotal' => $subtotal,
                'discount_percentage' => $data['discount_percentage'] ?? 0,
                'discount_amount' => $discountAmount,
                'tax_percentage' => $data['tax_percentage'] ?? 0,
                'tax_amount' => $taxAmount,
                'total_amount' => $totalAmount,
                'notes' => $data['notes'] ?? null,
            ]);

            // Delete existing items and create new ones
            $invoice->items()->delete();
            foreach ($data['items'] as $item) {
                $invoice->items()->create([
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                    'total' => $item['quantity'] * $item['price'],
                ]);
            }

            return redirect()->route('invoices.show', $invoice)
                ->with('success', 'Invoice berhasil diperbarui.');
        });
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Invoice $invoice)
    {
        // Ensure user owns this invoice
        if ($invoice->user_id !== $request->user()->id) {
            abort(404);
        }

        $invoice->delete();

        return redirect()->route('invoices.index')
            ->with('success', 'Invoice berhasil dihapus.');
    }


}